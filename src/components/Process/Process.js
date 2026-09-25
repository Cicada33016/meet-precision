'use client';
import { useRef, useEffect, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Process.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* Narrative Phase Data */
const PHASES = [
  {
    number: '01',
    counter: '01 / 04',
    phaseNumber: 'Phase 1',
    phaseName: 'Wireframe',
    body: 'Every precision outcome begins as an idea. We translate real-world needs into intelligent design — visualized, refined, and ready to take shape.',
    spec: '±0.005mm TOLERANCE · CAD / CAM RESOLUTION',
  },
  {
    number: '02',
    counter: '02 / 04',
    phaseNumber: 'Phase 2',
    phaseName: 'Engineer',
    body: 'Engineered for function. Refined for multi-axis manufacture with critical tolerance resolution.',
    spec: 'MULTI-AXIS MACHINING · 3D GEOMETRIC OPTIMIZATION',
  },
  {
    number: '03',
    counter: '03 / 04',
    phaseNumber: 'Phase 3',
    phaseName: 'Manufacture',
    body: 'Precision becomes reality. Made. Measured. Ready.',
    spec: 'CMM VERIFIED · AEROSPACE GRADE FINISH',
  },
];

/* Reduced motion store */
function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/* ================================================================
 *  DETERMINISTIC ASSET CACHE & FULL BLOB DOWNLOAD PIPELINE
 *  Guarantees Section 1 video is 100% locally downloaded & converted to
 *  a local Blob URL before ScrollTrigger scrubbing depends on it.
 * ================================================================ */
const CACHE_NAME = 'mp-transformation-v1';
const FWD_ASSET_URL = '/videos/transformation.mp4';
const REV_ASSET_URL = '/videos/transformation-reverse.mp4';

let forwardAssetPromise = null;
let reverseAssetPromise = null;
let forwardBlobUrl = null;
let reverseBlobUrl = null;

async function loadAssetAsBlobUrl(url) {
  // 1. Check browser Cache API first
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(url);
      if (cachedResponse && cachedResponse.ok) {
        const blob = await cachedResponse.blob();
        if (blob && blob.size > 0) {
          return URL.createObjectURL(blob);
        }
      }
    } catch (e) {
      console.warn(`[Process] Cache API read error for ${url}:`, e);
    }
  }

  // 2. Fetch complete asset over HTTP
  const response = await fetch(url, {
    method: 'GET',
    credentials: 'same-origin',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${response.status}`);
  }

  // 3. Store clone in Cache API if supported
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(url, response.clone());
    } catch (e) {
      console.warn(`[Process] Cache API write error for ${url}:`, e);
    }
  }

  // 4. Consume complete response body as Blob
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

function getForwardAsset() {
  if (forwardBlobUrl) {
    return Promise.resolve(forwardBlobUrl);
  }
  if (!forwardAssetPromise) {
    forwardAssetPromise = loadAssetAsBlobUrl(FWD_ASSET_URL)
      .then((blobUrl) => {
        forwardBlobUrl = blobUrl;
        return blobUrl;
      })
      .catch((err) => {
        console.warn('[Process] Forward asset full download error:', err);
        forwardAssetPromise = null; // Allow retry on failure
        throw err;
      });
  }
  return forwardAssetPromise;
}

function getReverseAsset() {
  if (reverseBlobUrl) {
    return Promise.resolve(reverseBlobUrl);
  }
  if (!reverseAssetPromise) {
    reverseAssetPromise = loadAssetAsBlobUrl(REV_ASSET_URL)
      .then((blobUrl) => {
        reverseBlobUrl = blobUrl;
        return blobUrl;
      })
      .catch((err) => {
        console.warn('[Process] Reverse asset full download error:', err);
        reverseAssetPromise = null;
        throw err;
      });
  }
  return reverseAssetPromise;
}

export default function Process() {
  const runwayRef = useRef(null);
  const sectionRef = useRef(null);
  const fwdVideoRef = useRef(null);
  const revVideoRef = useRef(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const runway = runwayRef.current;
    const section = sectionRef.current;
    const fwdVideo = fwdVideoRef.current;
    const revVideo = revVideoRef.current;
    if (!runway || !section || !fwdVideo || !revVideo) return;

    /* ================================================================
     *  UTILITIES
     * ================================================================ */
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const finiteOr = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);

    /* ================================================================
     *  CONTROLLER CONSTANTS — FROZEN KNOWN-GOOD FORWARD BASELINE
     * ================================================================ */
    const SYNC_THRESHOLD = 0.04;    // 40ms threshold for "settled"
    const RATE_SMOOTHING = 0.14;    // Lerp factor for rate transitions
    const MIN_RATE       = 1.0;
    const MAX_RATE       = 3.5;
    const SCROLL_IDLE_MS = 160;     // Time without scroll to consider idle
    const RATE_EPSILON   = 0.02;

    /* ================================================================
     *  CONTROLLER STATE (Zero React state updates during scroll)
     * ================================================================ */
    const S = {
      scrollProgress: 0,
      scrollVelocity: 0,
      scrollDirection: 'STATIONARY', // 'FORWARD' | 'BACKWARD' | 'STATIONARY'
      lastScrollTimestamp: 0,

      targetTime: 0,
      actualTime: 0,
      timeError: 0,

      desiredPlaybackRate: 1.0,
      actualPlaybackRate: 1.0,

      videoReady: false,
      state: 'IDLE', // IDLE | SYNCHRONIZED | CATCHING_UP | REVERSING | SEEKING | ERROR | DESTROYED
      lastPhaseIdx: -1,
    };

    let activeLayer = 'fwd'; // 'fwd' | 'rev'
    let switchToken = 0;
    let renderedFramesFwd = 0;
    let renderedFramesRev = 0;
    let fwdSeekCount = 0;
    let revSeekCount = 0;

    /* ================================================================
     *  AUTHORITATIVE PHASE SYNCHRONIZATION
     *  Architecture: canonical visual timeline -> active phase state.
     *  Ground truth visual milestones in transformation.mp4 (10s duration):
     *  - 0.00 to 0.38 (0.0s - 3.8s): Wireframe CAD representation (Phase 1)
     *  - 0.38 to 0.72 (3.8s - 7.2s): Solid CAD multi-axis engineering model (Phase 2)
     *  - 0.72 to 1.00 (7.2s - 10.0s): CNC machining chips & precision metallic finish (Phase 3)
     *  Deriving phase strictly from actual rendered visual progress guarantees
     *  that text and visual part are ALWAYS 100% in sync during all scroll speeds.
     * ================================================================ */
    const PHASE_WIRE_TO_ENG = 0.38; // 3.8s: Wireframe morphs into solid CAD geometry
    const PHASE_ENG_TO_MFG  = 0.72; // 7.2s: Chips fly & machined metallic finish sweeps in

    const counterNumEl = section.querySelector('[data-counter-num]');
    const phaseActiveNumEl = section.querySelector('[data-phase-active-num]');
    const phaseTitleEl = section.querySelector('[data-phase-title]');
    const phaseWireframeEl = section.querySelector('[data-phase-wireframe]');
    const bodyCopyEl = section.querySelector('[data-body-copy]');
    const phaseSpecEl = section.querySelector('[data-phase-spec]');
    const progressSegEls = section.querySelectorAll('[data-seg]');
    const navStepEls = section.querySelectorAll('[data-nav-step]');

    const updatePhaseFromActualTime = () => {
      const dur = finiteOr(fwdVideo.duration, 10);
      if (dur <= 0) return;
      const animProgress = clamp(finiteOr(S.actualTime) / dur, 0, 1);

      let currentPhaseIdx = 0;
      if (animProgress < PHASE_WIRE_TO_ENG) currentPhaseIdx = 0;
      else if (animProgress < PHASE_ENG_TO_MFG) currentPhaseIdx = 1;
      else currentPhaseIdx = 2;

      if (currentPhaseIdx !== S.lastPhaseIdx) {
        S.lastPhaseIdx = currentPhaseIdx;
        const phaseData = PHASES[currentPhaseIdx];

        if (counterNumEl) counterNumEl.textContent = phaseData.counter;
        if (phaseActiveNumEl) phaseActiveNumEl.textContent = phaseData.number;
        if (phaseTitleEl) phaseTitleEl.textContent = phaseData.phaseNumber;
        if (phaseWireframeEl) phaseWireframeEl.textContent = phaseData.phaseName;
        if (bodyCopyEl) bodyCopyEl.textContent = phaseData.body;
        if (phaseSpecEl) phaseSpecEl.textContent = phaseData.spec;

        // Synchronize 4-segment progress bar
        if (progressSegEls && progressSegEls.length >= 4) {
          progressSegEls.forEach((el, idx) => {
            const isActive = (currentPhaseIdx === 0 && idx === 0) ||
                             (currentPhaseIdx === 1 && idx <= 1) ||
                             (currentPhaseIdx === 2 && idx <= 3);
            if (isActive) {
              el.classList.add(styles.segmentActive);
            } else {
              el.classList.remove(styles.segmentActive);
            }
          });
        }

        // Synchronize 4-step process navigation (01 IDEA, 02 DESIGN, 03 VALIDATE, 04 MANUFACTURE)
        if (navStepEls && navStepEls.length >= 4) {
          navStepEls.forEach((el, idx) => {
            const isActive = (currentPhaseIdx === 0 && idx === 0) ||
                             (currentPhaseIdx === 1 && idx === 1) ||
                             (currentPhaseIdx === 2 && (idx === 2 || idx === 3));
            if (isActive) {
              el.classList.add(styles.navStepActive);
            } else {
              el.classList.remove(styles.navStepActive);
            }
          });
        }
      }
    };

    /* ================================================================
     *  ADAPTIVE ASSET PRELOAD & DUAL VIDEO READINESS
     * ================================================================ */
    let fwdReady = false;
    let revReady = false;
    let pipelineStarted = false;

    let proximityObserver = null;
    let initTimeoutId = null;

    const checkFwdReady = () => {
      return Boolean(fwdVideo && fwdVideo.src) && fwdVideo.readyState >= 1 && Number.isFinite(fwdVideo.duration) && fwdVideo.duration > 0;
    };

    const checkRevReady = () => {
      return Boolean(revVideo && revVideo.src) && revVideo.readyState >= 1 && Number.isFinite(revVideo.duration) && revVideo.duration > 0;
    };

    const markReady = () => {
      if (S.state === 'ERROR' || S.state === 'DESTROYED') return;
      if (checkFwdReady()) fwdReady = true;
      if (checkRevReady()) revReady = true;

      // Forward playback strictly requires fwdReady; decoupled from reverse video download
      const isReadyForActive = activeLayer === 'rev' ? revReady : fwdReady;
      if (isReadyForActive) {
        S.videoReady = true;
        if (S.state === 'IDLE') {
          S.state = 'SYNCHRONIZED';
        }
        const dur = finiteOr(fwdVideo.duration, 10);
        S.targetTime = clamp(S.scrollProgress * dur, 0, dur);
        if (activeLayer === 'fwd') {
          try {
            fwdVideo.currentTime = S.targetTime;
          } catch {}
          S.actualTime = S.targetTime;
        } else {
          const revDur = finiteOr(revVideo.duration, dur);
          try {
            revVideo.currentTime = clamp(revDur - S.targetTime, 0, revDur);
          } catch {}
          S.actualTime = S.targetTime;
        }
        updatePhaseFromActualTime();
      }
    };

    const onFwdMetadata = () => markReady();
    const onRevMetadata = () => markReady();
    const onFwdCanPlay = () => markReady();
    const onRevCanPlay = () => markReady();

    const onVideoError = (e) => {
      S.state = 'ERROR';
      S.videoReady = false;
      console.warn('Process video error:', e);
    };

    const onFwdSeeked = () => {
      fwdSeekCount++;
      if (activeLayer === 'fwd') {
        S.actualTime = finiteOr(fwdVideo.currentTime);
        updatePhaseFromActualTime();
      }
    };

    const onRevSeeked = () => {
      revSeekCount++;
      if (activeLayer === 'rev') {
        const dur = finiteOr(revVideo.duration, 10);
        S.actualTime = clamp(dur - finiteOr(revVideo.currentTime), 0, dur);
        updatePhaseFromActualTime();
      }
    };

    fwdVideo.pause();
    revVideo.pause();
    fwdVideo.muted = true;
    revVideo.muted = true;

    // Initial layer state: forward video is visible, reverse video is hidden
    fwdVideo.style.opacity = '1';
    fwdVideo.style.zIndex = '2';
    revVideo.style.opacity = '0';
    revVideo.style.zIndex = '1';

    if (checkFwdReady() || checkRevReady()) {
      markReady();
    }

    fwdVideo.addEventListener('loadedmetadata', onFwdMetadata);
    fwdVideo.addEventListener('canplay', onFwdCanPlay);
    fwdVideo.addEventListener('error', onVideoError);
    fwdVideo.addEventListener('seeked', onFwdSeeked);

    revVideo.addEventListener('loadedmetadata', onRevMetadata);
    revVideo.addEventListener('canplay', onRevCanPlay);
    revVideo.addEventListener('error', onVideoError);
    revVideo.addEventListener('seeked', onRevSeeked);

    /* ── Deterministic Full Asset Loading Pipeline ── */
    const startAssetPipeline = () => {
      if (pipelineStarted || S.state === 'DESTROYED') return;
      pipelineStarted = true;

      // 1. Download primary forward asset completely first
      getForwardAsset()
        .then((blobUrl) => {
          if (S.state === 'DESTROYED') return;
          if (fwdVideo && fwdVideo.src !== blobUrl) {
            fwdVideo.src = blobUrl;
            if (checkFwdReady()) {
              markReady();
            }
          }
          // 2. Once forward asset is ready and local, download reverse asset sequentially
          getReverseAsset()
            .then((revBlobUrl) => {
              if (S.state === 'DESTROYED') return;
              if (revVideo && revVideo.src !== revBlobUrl) {
                revVideo.src = revBlobUrl;
                if (checkRevReady()) {
                  markReady();
                }
              }
            })
            .catch((err) => {
              console.warn('[Process] Reverse asset load error:', err);
            });
        })
        .catch((err) => {
          console.warn('[Process] Forward asset load error:', err);
          // Allow re-trying on next scroll if it failed
          pipelineStarted = false;
        });
    };

    // Protect Hero LCP: begin downloading forward asset right after initial mount/paint
    if (typeof document !== 'undefined') {
      if (document.readyState === 'complete') {
        startAssetPipeline();
      } else {
        window.addEventListener('load', startAssetPipeline, { once: true });
        initTimeoutId = setTimeout(startAssetPipeline, 150);
      }
    }

    // Proximity observer: start immediately if user scrolls toward Section 1 early
    if (typeof IntersectionObserver !== 'undefined' && runway) {
      proximityObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            startAssetPipeline();
            if (proximityObserver) {
              proximityObserver.disconnect();
              proximityObserver = null;
            }
          }
        },
        {
          rootMargin: '1000px 0px 400px 0px',
          threshold: 0,
        }
      );
      proximityObserver.observe(runway);
    }

    /* ================================================================
     *  PLAYBACK CONTROLLERS (SYMMETRICAL NATIVE PLAYBACK)
     * ================================================================ */
    let fwdPlayPromise = null;
    let revPlayPromise = null;

    const safePlayFwd = () => {
      if (!fwdVideo || !S.videoReady || !fwdReady || S.state === 'ERROR' || S.state === 'DESTROYED') return;
      if (S.scrollDirection === 'BACKWARD') return;
      const dur = finiteOr(fwdVideo.duration, 10);
      if (dur > 0 && fwdVideo.currentTime >= dur - 0.04) {
        safePauseFwd();
        if (Math.abs(fwdVideo.currentTime - dur) > 0.02) {
          try { fwdVideo.currentTime = dur; } catch {}
        }
        S.actualTime = dur;
        S.state = 'SYNCHRONIZED';
        updatePhaseFromActualTime();
        return;
      }
      try {
        fwdPlayPromise = fwdVideo.play();
        if (fwdPlayPromise && typeof fwdPlayPromise.catch === 'function') {
          fwdPlayPromise.catch(() => {});
        }
      } catch {}
    };

    const safePauseFwd = () => {
      if (!fwdVideo) return;
      try {
        fwdVideo.pause();
      } catch {}
      fwdPlayPromise = null;
    };

    const safeSetRateFwd = (rate) => {
      if (!fwdVideo) return;
      const clamped = clamp(finiteOr(rate, 1), MIN_RATE, MAX_RATE);
      if (Math.abs(fwdVideo.playbackRate - clamped) > RATE_EPSILON) {
        try { fwdVideo.playbackRate = clamped; } catch {}
      }
      S.actualPlaybackRate = clamped;
    };

    const safePlayRev = () => {
      if (!revVideo || !S.videoReady || !revReady || S.state === 'ERROR' || S.state === 'DESTROYED') return;
      if (S.scrollDirection === 'FORWARD') return;
      const dur = finiteOr(revVideo.duration, 10);
      if (dur > 0 && revVideo.currentTime >= dur - 0.04) {
        safePauseRev();
        if (Math.abs(revVideo.currentTime - dur) > 0.02) {
          try { revVideo.currentTime = dur; } catch {}
        }
        S.actualTime = 0;
        S.state = 'SYNCHRONIZED';
        updatePhaseFromActualTime();
        return;
      }
      try {
        revPlayPromise = revVideo.play();
        if (revPlayPromise && typeof revPlayPromise.catch === 'function') {
          revPlayPromise.catch(() => {});
        }
      } catch {}
    };

    const safePauseRev = () => {
      if (!revVideo) return;
      try {
        revVideo.pause();
      } catch {}
      revPlayPromise = null;
    };

    const safeSetRateRev = (rate) => {
      if (!revVideo) return;
      const clamped = clamp(finiteOr(rate, 1), MIN_RATE, MAX_RATE);
      if (Math.abs(revVideo.playbackRate - clamped) > RATE_EPSILON) {
        try { revVideo.playbackRate = clamped; } catch {}
      }
      S.actualPlaybackRate = clamped;
    };

    /* ================================================================
     *  SEAMLESS DIRECTION SWITCHING (SINGLE POSITIONING SEEK ONLY)
     * ================================================================ */
    const switchToReverse = () => {
      if (activeLayer === 'rev') return;
      safePauseFwd();

      if (!revReady || !revVideo || revVideo.readyState < 1) {
        // Maintain forward layer visible to preserve valid visual state until reverse is ready
        return;
      }

      const token = ++switchToken;
      const dur = finiteOr(fwdVideo.duration, 10);
      const fwdTime = finiteOr(fwdVideo.currentTime, S.actualTime);
      const revTarget = clamp(dur - fwdTime, 0, dur);

      const applySwitch = () => {
        if (token !== switchToken || S.state === 'DESTROYED') return;
        activeLayer = 'rev';
        if (revVideo && fwdVideo) {
          revVideo.style.opacity = '1';
          revVideo.style.zIndex = '2';
          fwdVideo.style.opacity = '0';
          fwdVideo.style.zIndex = '1';
        }
        if (S.scrollDirection === 'BACKWARD') {
          safePlayRev();
        }
      };

      if (!revVideo) return;

      if (Math.abs(revVideo.currentTime - revTarget) < 0.03) {
        applySwitch();
      } else {
        const onSeekedOnce = () => {
          revVideo.removeEventListener('seeked', onSeekedOnce);
          applySwitch();
        };
        revVideo.addEventListener('seeked', onSeekedOnce, { once: true });
        setTimeout(() => {
          revVideo.removeEventListener('seeked', onSeekedOnce);
          applySwitch();
        }, 50);
        try {
          revVideo.currentTime = revTarget;
        } catch {
          applySwitch();
        }
      }
    };

    const switchToForward = () => {
      if (activeLayer === 'fwd') return;
      safePauseRev();

      if (!fwdReady || !fwdVideo || fwdVideo.readyState < 1) {
        return;
      }

      const token = ++switchToken;
      const dur = finiteOr(revVideo.duration, 10);
      const revTime = finiteOr(revVideo.currentTime, dur - S.actualTime);
      const fwdTarget = clamp(dur - revTime, 0, dur);

      const applySwitch = () => {
        if (token !== switchToken || S.state === 'DESTROYED') return;
        activeLayer = 'fwd';
        if (fwdVideo && revVideo) {
          fwdVideo.style.opacity = '1';
          fwdVideo.style.zIndex = '2';
          revVideo.style.opacity = '0';
          revVideo.style.zIndex = '1';
        }
        if (S.scrollDirection === 'FORWARD') {
          safePlayFwd();
        }
      };

      if (!fwdVideo) return;

      if (Math.abs(fwdVideo.currentTime - fwdTarget) < 0.03) {
        applySwitch();
      } else {
        const onSeekedOnce = () => {
          fwdVideo.removeEventListener('seeked', onSeekedOnce);
          applySwitch();
        };
        fwdVideo.addEventListener('seeked', onSeekedOnce, { once: true });
        setTimeout(() => {
          fwdVideo.removeEventListener('seeked', onSeekedOnce);
          applySwitch();
        }, 50);
        try {
          fwdVideo.currentTime = fwdTarget;
        } catch {
          applySwitch();
        }
      }
    };

    /* ================================================================
     *  FORWARD RATE FORMULA (FROZEN BASELINE)
     * ================================================================ */
    const computeDesiredRate = (absError) => {
      if (absError < 0.10) return 1.0;
      if (absError < 0.30) return 1.0 + (absError - 0.10) / 0.20 * 0.35; // 1.0 - 1.35
      if (absError < 0.80) return 1.35 + (absError - 0.30) / 0.50 * 0.65; // 1.35 - 2.0
      if (absError < 1.80) return 2.0 + (absError - 0.80) / 1.00 * 0.9;  // 2.0 - 2.9
      return 2.9 + Math.min(absError - 1.80, 2.0) * 0.3;                // 2.9 - 3.5
    };

    /* ================================================================
     *  requestVideoFrameCallback (High precision media presentation tracker)
     * ================================================================ */
    let rvfcFwdId = null;
    let rvfcRevId = null;

    const onFwdVideoFrame = (now, metadata) => {
      if (S.state === 'DESTROYED') return;
      renderedFramesFwd++;
      if (activeLayer === 'fwd') {
        S.actualTime = finiteOr(metadata.mediaTime, finiteOr(fwdVideo.currentTime));
        updatePhaseFromActualTime();
      }
      if ('requestVideoFrameCallback' in fwdVideo) {
        rvfcFwdId = fwdVideo.requestVideoFrameCallback(onFwdVideoFrame);
      }
    };

    const onRevVideoFrame = (now, metadata) => {
      if (S.state === 'DESTROYED') return;
      renderedFramesRev++;
      if (activeLayer === 'rev') {
        const dur = finiteOr(revVideo.duration, 10);
        const mediaTime = finiteOr(metadata.mediaTime, finiteOr(revVideo.currentTime));
        S.actualTime = clamp(dur - mediaTime, 0, dur);
        updatePhaseFromActualTime();
      }
      if ('requestVideoFrameCallback' in revVideo) {
        rvfcRevId = revVideo.requestVideoFrameCallback(onRevVideoFrame);
      }
    };

    if ('requestVideoFrameCallback' in fwdVideo) {
      rvfcFwdId = fwdVideo.requestVideoFrameCallback(onFwdVideoFrame);
    }
    if ('requestVideoFrameCallback' in revVideo) {
      rvfcRevId = revVideo.requestVideoFrameCallback(onRevVideoFrame);
    }

    /* ================================================================
     *  MASTER ANIMATION LOOP
     *  FORWARD: fwdVideo.play() -> sequential hardware decoding
     *  REVERSE: revVideo.play() -> SAME sequential hardware decoding
     * ================================================================ */
    let loopId = null;

    const controllerLoop = (timestamp) => {
      if (S.state === 'DESTROYED') return;
      loopId = requestAnimationFrame(controllerLoop);

      // Telemetry HUD for precision monitoring (available continuously)
      if (typeof window !== 'undefined') {
        window.__processDualVideoTelemetry = {
          activeLayer,
          scrollDirection: S.scrollDirection,
          scrollProgress: parseFloat(S.scrollProgress.toFixed(4)),
          canonicalTime: parseFloat(S.actualTime.toFixed(3)),
          fwdTime: fwdVideo ? parseFloat(finiteOr(fwdVideo.currentTime).toFixed(3)) : 0,
          revTime: revVideo ? parseFloat(finiteOr(revVideo.currentTime).toFixed(3)) : 0,
          fwdPaused: fwdVideo ? fwdVideo.paused : true,
          revPaused: revVideo ? revVideo.paused : true,
          fwdRate: fwdVideo ? parseFloat(fwdVideo.playbackRate.toFixed(2)) : 1,
          revRate: revVideo ? parseFloat(revVideo.playbackRate.toFixed(2)) : 1,
          fwdSeekCount,
          revSeekCount,
          renderedFramesFwd,
          renderedFramesRev,
          fwdReady,
          revReady,
          videoReady: S.videoReady,
        };
        // Backwards compatibility for reverse profile tests
        const dur = finiteOr(fwdVideo?.duration, 10);
        window.__processReverseTelemetry = {
          latestReverseTarget: activeLayer === 'rev' ? (1 - S.scrollProgress) * dur : -1,
          actualTime: S.actualTime,
          diff: 0,
          scrollDirection: S.scrollDirection,
          reverseSeekInFlight: false,
          state: S.state,
        };
      }

      if (!S.videoReady || S.state === 'ERROR') return;

      const now = timestamp || performance.now();
      const dur = finiteOr(fwdVideo.duration, 10);
      if (dur <= 0) return;

      // Maintain authoritative actualTime from the rendered layer
      if (activeLayer === 'fwd') {
        const curFwd = finiteOr(fwdVideo.currentTime);
        // Synchronize directly if paused, if rvfc is unsupported, or during fast scrub if rvfc presentation drops behind
        if (!fwdVideo.seeking && (fwdVideo.paused || !('requestVideoFrameCallback' in fwdVideo) || Math.abs(curFwd - S.actualTime) > 0.15)) {
          S.actualTime = curFwd;
        }
      } else {
        const curRev = clamp(dur - finiteOr(revVideo.currentTime), 0, dur);
        if (!revVideo.seeking && (revVideo.paused || !('requestVideoFrameCallback' in revVideo) || Math.abs(curRev - S.actualTime) > 0.15)) {
          S.actualTime = curRev;
        }
      }

      // Continuously synchronize active phase with current visual position
      updatePhaseFromActualTime();

      // ── Direction-Agnostic Target Calculation (Progress Clamped 0 to 1) ──
      const p = clamp(S.scrollProgress, 0, 1);
      S.targetTime = p * dur;

      // ── Hard Terminal Lock: Process End (p >= 1) ──
      if (p >= 1.0) {
        S.targetTime = dur;
        safePauseFwd();
        safePauseRev();
        if (Math.abs(fwdVideo.currentTime - dur) > 0.04 && !fwdVideo.seeking) {
          try { fwdVideo.currentTime = dur; } catch {}
        }
        if (revVideo.currentTime > 0.04 && !revVideo.seeking) {
          try { revVideo.currentTime = 0; } catch {}
        }
        if (fwdVideo.currentTime >= dur - 0.05 && !fwdVideo.seeking) {
          S.actualTime = dur;
          S.state = 'SYNCHRONIZED';
        } else {
          S.actualTime = finiteOr(fwdVideo.currentTime);
        }
        updatePhaseFromActualTime();
        return;
      }

      // ── Hard Terminal Lock: Process Start (p <= 0) ──
      if (p <= 0.0) {
        S.targetTime = 0;
        safePauseFwd();
        safePauseRev();
        if (activeLayer === 'fwd' && fwdVideo.currentTime > 0.04 && !fwdVideo.seeking) {
          try { fwdVideo.currentTime = 0; } catch {}
        }
        if (fwdVideo.currentTime <= 0.05 && !fwdVideo.seeking) {
          S.actualTime = 0;
          S.state = 'SYNCHRONIZED';
        } else {
          S.actualTime = finiteOr(fwdVideo.currentTime);
        }
        updatePhaseFromActualTime();
        return;
      }

      const scrollIdle = (now - S.lastScrollTimestamp) > SCROLL_IDLE_MS;

      // Idle / Stationary detection
      if (scrollIdle) {
        S.scrollDirection = 'STATIONARY';
      }

      // ── 1. FORWARD PATH (FROZEN KNOWN-GOOD BASELINE) ──
      if (activeLayer === 'fwd' && S.scrollDirection !== 'BACKWARD') {
        const fwdActual = finiteOr(fwdVideo.currentTime);
        const fwdError = S.targetTime - fwdActual;
        const absError = Math.abs(fwdError);

        if (absError <= SYNC_THRESHOLD) {
          if (S.state !== 'SYNCHRONIZED' && S.state !== 'IDLE') {
            safePauseFwd();
            S.state = 'SYNCHRONIZED';
            S.desiredPlaybackRate = 1.0;
            S.actualPlaybackRate = 1.0;
            safeSetRateFwd(1.0);
          }
          if (scrollIdle && !fwdVideo.paused) {
            safePauseFwd();
          }
          return;
        }

        if (fwdError > SYNC_THRESHOLD) {
          S.state = 'CATCHING_UP';
          S.desiredPlaybackRate = computeDesiredRate(absError);
          S.actualPlaybackRate += (S.desiredPlaybackRate - S.actualPlaybackRate) * RATE_SMOOTHING;
          S.actualPlaybackRate = clamp(S.actualPlaybackRate, MIN_RATE, MAX_RATE);

          safeSetRateFwd(S.actualPlaybackRate);
          if (fwdVideo.paused) {
            safePlayFwd();
          }
          return;
        }

        // Forward overshoot: pause until target catches up
        if (fwdError < -SYNC_THRESHOLD) {
          if (!fwdVideo.paused) {
            safePauseFwd();
          }
          S.state = 'SYNCHRONIZED';
          return;
        }
      }

      // ── 2. BACKWARD PATH (SYMMETRICAL NATIVE PLAYBACK) ──
      if (activeLayer === 'rev' && S.scrollDirection !== 'FORWARD') {
        const revTarget = clamp((1 - p) * dur, 0, dur);
        const revActual = finiteOr(revVideo.currentTime);
        const revError = revTarget - revActual;
        const absRevError = Math.abs(revError);

        if (absRevError <= SYNC_THRESHOLD) {
          if (S.state !== 'SYNCHRONIZED' && S.state !== 'IDLE') {
            safePauseRev();
            S.state = 'SYNCHRONIZED';
            S.desiredPlaybackRate = 1.0;
            S.actualPlaybackRate = 1.0;
            safeSetRateRev(1.0);
          }
          if (scrollIdle && !revVideo.paused) {
            safePauseRev();
          }
          return;
        }

        if (revError > SYNC_THRESHOLD) {
          S.state = 'REVERSING';
          S.desiredPlaybackRate = computeDesiredRate(absRevError);
          S.actualPlaybackRate += (S.desiredPlaybackRate - S.actualPlaybackRate) * RATE_SMOOTHING;
          S.actualPlaybackRate = clamp(S.actualPlaybackRate, MIN_RATE, MAX_RATE);

          safeSetRateRev(S.actualPlaybackRate);
          if (revVideo.paused) {
            safePlayRev();
          }
          return;
        }

        // Reverse overshoot: pause until target catches up
        if (revError < -SYNC_THRESHOLD) {
          if (!revVideo.paused) {
            safePauseRev();
          }
          S.state = 'SYNCHRONIZED';
          return;
        }
      }

      // ── 3. LAYER RECONCILIATION ──
      if (S.scrollDirection === 'FORWARD' && activeLayer !== 'fwd') {
        switchToForward();
      } else if (S.scrollDirection === 'BACKWARD' && activeLayer !== 'rev') {
        switchToReverse();
      }
    };

    loopId = requestAnimationFrame(controllerLoop);

    /* ================================================================
     *  SCROLL PROGRESS RECEIVER (ScrollTrigger)
     * ================================================================ */
    let ctx;

    const init = () => {
      if (ctx) ctx.revert();

      ctx = gsap.context(() => {
                const isMobile = window.innerWidth <= 768;

        const updateProcessState = (progressRaw) => {
          const p = clamp(progressRaw, 0, 1);
          const now = performance.now();

          const timeDelta = (now - S.lastScrollTimestamp) / 1000;
          if (timeDelta > 0.001) {
            S.scrollVelocity = finiteOr((p - S.scrollProgress) / timeDelta);
          }

          if (p < S.scrollProgress - 0.0001) {
            if (S.scrollDirection !== 'BACKWARD') {
              S.scrollDirection = 'BACKWARD';
              if (S.videoReady && revReady) {
                switchToReverse();
              }
            }
          } else if (p > S.scrollProgress + 0.0001) {
            if (S.scrollDirection !== 'FORWARD') {
              S.scrollDirection = 'FORWARD';
              if (S.videoReady) {
                switchToForward();
              }
            }
          }

          S.scrollProgress = p;
          S.lastScrollTimestamp = now;

          if (S.videoReady && fwdVideo) {
            const dur = finiteOr(fwdVideo.duration, 10);
            if (dur > 0) {
              S.targetTime = p * dur;
            }
          }
        };

        // Runway-driven scrubbing without artificial pin-spacers
        ScrollTrigger.create({
          id: 'process',
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3, // FROZEN FORWARD BASELINE
          invalidateOnRefresh: true,
          onEnter: () => {
            startAssetPipeline();
          },
          onUpdate: (self) => {
            if (!pipelineStarted) startAssetPipeline();
            updateProcessState(self.progress);
          },
          onLeave: (self) => {
            // Section exited towards bottom into next section
            updateProcessState(1.0);
            safePauseFwd();
            safePauseRev();
            if (S.videoReady && fwdVideo) {
              const dur = finiteOr(fwdVideo.duration, 10);
              try { fwdVideo.currentTime = dur; } catch {}
              try { revVideo.currentTime = 0; } catch {}
              S.targetTime = dur;
              if (fwdVideo.currentTime >= dur - 0.05 && !fwdVideo.seeking) {
                S.actualTime = dur;
                S.state = 'SYNCHRONIZED';
                updatePhaseFromActualTime();
              }
            }
          },
          onLeaveBack: (self) => {
            // Section exited towards top into Hero
            updateProcessState(0.0);
            safePauseFwd();
            safePauseRev();
            if (S.videoReady && fwdVideo) {
              try { fwdVideo.currentTime = 0; } catch {}
              const dur = finiteOr(fwdVideo.duration, 10);
              try { revVideo.currentTime = dur; } catch {}
              S.targetTime = 0;
              if (fwdVideo.currentTime <= 0.05 && !fwdVideo.seeking) {
                S.actualTime = 0;
                S.state = 'SYNCHRONIZED';
                updatePhaseFromActualTime();
              }
            }
          },
          onEnterBack: (self) => {
            // Re-entering from bottom: switch to reverse layer if ready
            startAssetPipeline();
            updateProcessState(self.progress);
            if (self.progress < 0.999 && revReady) {
              switchToReverse();
            }
          },
        });

        ScrollTrigger.sort();
        window.__setProcessProgress = (p) => updateProcessState(p);
        updateProcessState(0);
      }, section);
    };

    init();

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        init();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    /* ================================================================
     *  CLEANUP
     * ================================================================ */
    return () => {
      S.state = 'DESTROYED';

      if (loopId) cancelAnimationFrame(loopId);

      if (rvfcFwdId && 'cancelVideoFrameCallback' in fwdVideo) {
        try { fwdVideo.cancelVideoFrameCallback(rvfcFwdId); } catch {}
      }
      if (rvfcRevId && 'cancelVideoFrameCallback' in revVideo) {
        try { revVideo.cancelVideoFrameCallback(rvfcRevId); } catch {}
      }

      safePauseFwd();
      safePauseRev();
      fwdPlayPromise = null;
      revPlayPromise = null;

      if (proximityObserver) {
        proximityObserver.disconnect();
        proximityObserver = null;
      }
      if (initTimeoutId) {
        clearTimeout(initTimeoutId);
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('load', startAssetPipeline);
      }

      fwdVideo.removeEventListener('loadedmetadata', onFwdMetadata);
      fwdVideo.removeEventListener('canplay', onFwdCanPlay);
      fwdVideo.removeEventListener('error', onVideoError);
      fwdVideo.removeEventListener('seeked', onFwdSeeked);

      revVideo.removeEventListener('loadedmetadata', onRevMetadata);
      revVideo.removeEventListener('canplay', onRevCanPlay);
      revVideo.removeEventListener('error', onVideoError);
      revVideo.removeEventListener('seeked', onRevSeeked);

      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);

      delete window.__setProcessProgress;
      delete window.__processDualVideoTelemetry;
      delete window.__processReverseTelemetry;
      if (ctx) ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div id="process" ref={runwayRef} className={styles.runway}>
      <section
        className={styles.section}
        ref={sectionRef}
        aria-labelledby="process-main-title"
      >
      {/* ── Layer 1: Right Visual Field containing Dual Forward & Reverse Videos + Environmental Background ── */}
      <div
        className={styles.darkFieldWrapper}
        aria-hidden="true"
      >
        {/* Environmental Background Behind Video */}
        <div className={styles.darkSpotlight} />
        <div className={styles.darkGrid} />

        {/* Video Stage: Crisp, Bright, Unobstructed */}
        <div className={styles.videoStage}>
          <video
            ref={fwdVideoRef}
            poster="/images/process-poster.jpg"
            className={styles.processVideo}
            muted
            playsInline
            disablePictureInPicture
            aria-label="3-phase transformation: wireframe to engineered CAD to photorealistic machined component"
          />
          <video
            ref={revVideoRef}
            className={styles.processVideo}
            muted
            playsInline
            disablePictureInPicture
            aria-hidden="true"
          />
        </div>

        {/* ── Restrained CAD Technical Overlays on Video Field ── */}
        {/* 1. Precision in Every Dimension Callout */}
        <div className={styles.annotationTopRight}>
          <span className={styles.annoHeader}>PRECISION</span>
          <span className={styles.annoHeader}>IN EVERY</span>
          <span className={styles.annoHeader}>DIMENSION</span>
          <div className={styles.annoBracketTop} />
        </div>

        {/* 2. CAD Multi-Axis Engineering Callout */}
        <div className={styles.cadDimension}>
          <div className={styles.dimLineWrap}>
            <span className={styles.dimTickTop} />
            <span className={styles.dimLine} />
            <span className={styles.dimTickBottom} />
          </div>
          <div className={styles.dimTextGroup}>
            <span className={styles.dimValue}>MULTI-AXIS</span>
            <span className={styles.dimSub}>ENGINEERING</span>
          </div>
        </div>

        {/* 3. Bore Tolerance Pointer */}
        <div className={styles.boreToleranceCallout} aria-hidden="true">
          <span className={styles.boreLeaderLine} />
          <div className={styles.boreTextGroup}>
            <span className={styles.boreVal}>±0.01 mm</span>
            <span className={styles.boreKey}>TOLERANCE</span>
          </div>
        </div>

        {/* 4. Built for Real-World Performance */}
        <div className={styles.annotationBottomRight}>
          <span className={styles.amberAccentBar} />
          <div className={styles.annoTextGroup}>
            <span className={styles.annoHeader}>BUILT FOR</span>
            <span className={styles.annoHeader}>REAL-WORLD</span>
            <span className={styles.annoHeader}>PERFORMANCE</span>
          </div>
        </div>

        {/* 5. Process Indicator / Scroll Cue */}
        <div className={styles.scrollCue}>
          <span className={styles.scrollAccentBar} />
          <div className={styles.scrollCueText}>
            <span>SCROLL</span>
            <span>TO EXPLORE</span>
          </div>
        </div>

        {/* 6. Precision Coordinate Crosshair Marker */}
        <div className={styles.coordMarker}>
          <span className={styles.crosshair}>+</span>
          <span className={styles.coordText}>X: 482.10 &nbsp; Y: 104.55</span>
        </div>
      </div>

      {/* ── Layer 2: Architectural Sculptural Boundary Portal (Pure SVG Vector) ── */}
      <div
        className={styles.portalContainer}
        aria-hidden="true"
      >
        <svg
          className={styles.portalSvg}
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Warm architectural plaster base gradient */}
            <linearGradient id="concreteWallGrad" x1="0" y1="0" x2="1920" y2="1080" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F6F3ED" />
              <stop offset="35%" stopColor="#EDE8E0" />
              <stop offset="70%" stopColor="#E4DED4" />
              <stop offset="100%" stopColor="#D8D2C6" />
            </linearGradient>

            {/* Subtle architectural plaster & fine paper micro-texture pattern */}
            <pattern id="plasterTexturePattern" width="16" height="16" patternUnits="userSpaceOnUse">
              <rect width="16" height="16" fill="transparent" />
              <circle cx="4" cy="4" r="0.8" fill="#FFFFFF" opacity="0.38" />
              <circle cx="12" cy="12" r="0.75" fill="#DDD8CE" opacity="0.32" />
            </pattern>

            {/* Diagonal architectural sunbeam highlights and soft shadows */}
            <linearGradient id="sunbeamHighlight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.36" />
              <stop offset="50%" stopColor="#FFFDF9" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#F5EFE3" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="sunbeamShadow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A241C" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#1C1812" stopOpacity="0.13" />
            </linearGradient>

            {/* Dark metallic beveled frame */}
            <linearGradient id="metallicBevelGrad" x1="640" y1="0" x2="780" y2="1080" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A2E33" />
              <stop offset="25%" stopColor="#191C1F" />
              <stop offset="65%" stopColor="#101214" />
              <stop offset="100%" stopColor="#07080A" />
            </linearGradient>

            {/* Warm illuminated amber / gold rim light */}
            <linearGradient id="amberRimGrad" x1="670" y1="0" x2="760" y2="1080" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFC843" />
              <stop offset="28%" stopColor="#FFA012" />
              <stop offset="72%" stopColor="#FF7A00" />
              <stop offset="100%" stopColor="#FF5C00" />
            </linearGradient>

            {/* High-intensity neon rim glow filter */}
            <filter id="neonRimGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Left Architectural Panel: ONE SINGLE CONTINUOUS SMOOTH ARCHITECTURAL CURVE */}
          <path
            d="M 0 0 L 680 0 C 755 260, 775 560, 550 1080 L 0 1080 Z"
            fill="url(#concreteWallGrad)"
          />

          {/* Subtle Material Plaster & Fine Paper Texture Overlay */}
          <path
            d="M 0 0 L 680 0 C 755 260, 775 560, 550 1080 L 0 1080 Z"
            fill="url(#plasterTexturePattern)"
            opacity="0.75"
          />

          {/* Soft Diffused Architectural Sunbeam Lighting */}
          <g opacity="0.8">
            <polygon points="100,0 290,0 60,1080 -130,1080" fill="url(#sunbeamHighlight)" opacity="0.32" />
            <polygon points="290,0 410,0 180,1080 60,1080" fill="url(#sunbeamShadow)" opacity="0.10" />
            <polygon points="410,0 600,0 370,1080 180,1080" fill="url(#sunbeamHighlight)" opacity="0.25" />
            <polygon points="600,0 700,0 470,1080 370,1080" fill="url(#sunbeamShadow)" opacity="0.08" />
          </g>

          {/* 2. Metallic Beveled Crescent Frame: Tracing the Exact Same Continuous Curve */}
          <path
            d="M 650 0 C 725 260, 745 560, 520 1080 L 550 1080 C 775 560, 755 260, 680 0 Z"
            fill="url(#metallicBevelGrad)"
            stroke="#0A0C0E"
            strokeWidth="0.75"
          />

          {/* 3. Refined Orange Edge: Soft Outer Glow Attached to Boundary */}
          <path
            d="M 680 0 C 755 260, 775 560, 550 1080"
            stroke="#FF9000"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.22"
          />

          {/* 4. Refined Orange Edge: Luminous Amber/Gold Neon Rim (One Continuous Arc, Never Breaks) */}
          <path
            d="M 680 0 C 755 260, 775 560, 550 1080"
            stroke="url(#amberRimGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#neonRimGlow)"
          />

          {/* 5. Refined Orange Edge: Subtle Inner Highlight */}
          <path
            d="M 677 0 C 752 260, 772 560, 547 1080"
            stroke="#FFF4D4"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.65"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* ── Layer 3: Interactive Editorial Container ── */}
      <div
        className={styles.container}
      >
        <div className={styles.stageGrid}>
          <div className={styles.editorialLeft}>
            {/* 1. Header Meta Bar: Counter + Eyebrow */}
            <div className={styles.metaRow}>
              <div className={styles.sectionMarker} data-counter-num>
                01 / 04
              </div>
              <span className={styles.eyebrow}>THE PROCESS</span>
            </div>

            {/* 2. 4-Segment Progress Indicator */}
            <div className={styles.progressSegments} aria-label="Process Progress">
              <span className={`${styles.progressSegment} ${styles.segmentActive}`} data-seg="0" />
              <span className={styles.progressSegment} data-seg="1" />
              <span className={styles.progressSegment} data-seg="2" />
              <span className={styles.progressSegment} data-seg="3" />
            </div>

            {/* 3. Main Editorial Headline */}
            <div className={styles.phaseTitle}>
              <h2 id="process-main-title" className={styles.titlePhase} data-phase-title>
                Phase 1
              </h2>
              <span className={styles.titleWireframe} data-phase-wireframe>
                Wireframe
              </span>
            </div>

            <div className={styles.titleDash} aria-hidden="true" />

            {/* 4. Refined Editorial Copy */}
            <p className={styles.bodyCopy} data-body-copy>
              Every precision outcome begins as an idea. We translate real-world needs into intelligent design — visualized, refined, and ready to take shape.
            </p>

            {/* 5. Luxury Editorial Circular CTA Button */}
            <a href="#capabilities" className={styles.ctaButton}>
              <span className={styles.ctaDisc} aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className={styles.ctaText}>EXPLORE THE PROCESS</span>
              <span className={styles.ctaHairline} aria-hidden="true" />
            </a>

            {/* 6. Process Navigation Indicator (Section 4) */}
            <div className={styles.processNav} role="tablist" aria-label="Process Phases">
              <div className={`${styles.navStep} ${styles.navStepActive}`} data-nav-step="0">
                <span className={styles.navNum}>01</span>
                <span className={styles.navLabel}>IDEA</span>
              </div>
              <div className={styles.navStep} data-nav-step="1">
                <span className={styles.navNum}>02</span>
                <span className={styles.navLabel}>DESIGN</span>
              </div>
              <div className={styles.navStep} data-nav-step="2">
                <span className={styles.navNum}>03</span>
                <span className={styles.navLabel}>VALIDATE</span>
              </div>
              <div className={styles.navStep} data-nav-step="3">
                <span className={styles.navNum}>04</span>
                <span className={styles.navLabel}>MANUFACTURE</span>
              </div>
            </div>

            {/* 7. Bottom Corner Architectural Metadata */}
            <div className={styles.cornerMeta} aria-hidden="true">
              <span>ENGINEERING</span>
              <span>A BETTER TOMORROW</span>
            </div>

            {/* 8. Spec Detail (Preserved for text sync & accessibility) */}
            <div className={styles.supportingDetail} data-phase-spec>
              ±0.005mm TOLERANCE · CAD / CAM RESOLUTION
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
