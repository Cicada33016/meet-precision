'use client';
import { useRef, useEffect, useState, useSyncExternalStore } from 'react';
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

export default function Process() {
  const runwayRef = useRef(null);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const posterRef = useRef(null);
  const [isCanvasActive, setIsCanvasActive] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const runway = runwayRef.current;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!runway || !section || !canvas) return;

    const ctx2d = canvas.getContext('2d', { alpha: false });
    if (!ctx2d) return;

    /* ================================================================
     *  UTILITIES & CONFIGURATION
     * ================================================================ */
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const TOTAL_FRAMES = 90;
    const FRAMES_PER_PHASE = 30;
    const COLS = 6;
    const ROWS = 5;

    /* ================================================================
     *  RESPONSIVE MULTI-TIER SPRITE SHEET PIPELINE
     *  Low Tier:    480x270 frame (2880x1350 sheet), 501 KB total (Phase 1: 224KB, Phase 2: 130KB, Phase 3: 147KB)
     *  Med Tier:    640x360 frame (3840x1800 sheet), 1,017 KB total (Phase 1: 505KB, Phase 2: 238KB, Phase 3: 274KB)
     *  High Tier:   960x540 frame (5760x2700 sheet), 1,924 KB total (Phase 1: 1033KB, Phase 2: 418KB, Phase 3: 472KB)
     * ================================================================ */
    const isMobile =
      window.innerWidth <= 768 ||
      (typeof navigator !== 'undefined' &&
        navigator.maxTouchPoints > 1 &&
        window.innerWidth <= 1024);

    const isSlowConn =
      typeof navigator !== 'undefined' &&
      navigator.connection &&
      (navigator.connection.saveData ||
        ['slow-2g', '2g', '3g'].includes(navigator.connection.effectiveType));

    // Target tier selection: Mobile or Slow -> 'low'; Tablet -> 'med'; Desktop fast -> 'high'
    let targetTier = 'low';
    if (!isMobile && !isSlowConn) {
      targetTier = window.innerWidth <= 1200 ? 'med' : 'high';
    }

    // Phase sheets storage: index 0 = Phase 1, index 1 = Phase 2, index 2 = Phase 3
    const phaseSheets = [null, null, null];
    let activeTier = 'low';
    let lastRenderedIndex = -1;
    let targetIndex = 0;
    let isDestroyed = false;

    /* ================================================================
     *  AUTHORITATIVE PHASE SYNCHRONIZATION
     *  Milestones:
     *  - 0.00 to 0.38: Wireframe Genesis (Phase 1, frames 0-29)
     *  - 0.38 to 0.72: Solid CAD Engineering (Phase 2, frames 30-59)
     *  - 0.72 to 1.00: Physical Machined Component (Phase 3, frames 60-89)
     * ================================================================ */
    const PHASE_WIRE_TO_ENG = 0.38;
    const PHASE_ENG_TO_MFG  = 0.72;

    const counterNumEl = section.querySelector('[data-counter-num]');
    const phaseActiveNumEl = section.querySelector('[data-phase-active-num]');
    const phaseTitleEl = section.querySelector('[data-phase-title]');
    const phaseWireframeEl = section.querySelector('[data-phase-wireframe]');
    const bodyCopyEl = section.querySelector('[data-body-copy]');
    const phaseSpecEl = section.querySelector('[data-phase-spec]');
    const progressSegEls = section.querySelectorAll('[data-seg]');
    const navStepEls = section.querySelectorAll('[data-nav-step]');

    let lastPhaseIdx = -1;

    const updatePhaseFromProgress = (p) => {
      const animProgress = clamp(p, 0, 1);

      let currentPhaseIdx = 0;
      if (animProgress < PHASE_WIRE_TO_ENG) currentPhaseIdx = 0;
      else if (animProgress < PHASE_ENG_TO_MFG) currentPhaseIdx = 1;
      else currentPhaseIdx = 2;

      if (currentPhaseIdx !== lastPhaseIdx) {
        lastPhaseIdx = currentPhaseIdx;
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
            const isActive =
              (currentPhaseIdx === 0 && idx === 0) ||
              (currentPhaseIdx === 1 && idx <= 1) ||
              (currentPhaseIdx === 2 && idx <= 3);
            if (isActive) {
              el.classList.add(styles.segmentActive);
            } else {
              el.classList.remove(styles.segmentActive);
            }
          });
        }

        // Synchronize 4-step process navigation
        if (navStepEls && navStepEls.length >= 4) {
          navStepEls.forEach((el, idx) => {
            const isActive =
              (currentPhaseIdx === 0 && idx === 0) ||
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
     *  HARDWARE-ACCELERATED CANVAS SPRITE-SHEET RENDERER
     *  Extracts the exact 16:9 frame from the active phase sprite sheet
     *  and renders with pixel-perfect object-fit: cover and 52% focal center
     * ================================================================ */
    const renderSpriteFrame = (sheet, frameInPhase) => {
      if (!sheet || !canvas || isDestroyed) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = canvas.clientWidth || 1280;
      const displayH = canvas.clientHeight || 720;
      const targetW = Math.round(displayW * dpr);
      const targetH = Math.round(displayH * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const cw = canvas.width;
      const ch = canvas.height;

      // Extract frame grid cell (6 cols x 5 rows)
      const col = frameInPhase % COLS;
      const row = Math.floor(frameInPhase / COLS);
      const fw = sheet.naturalWidth / COLS;
      const fh = sheet.naturalHeight / ROWS;

      const sx = col * fw;
      const sy = row * fh;
      const sw = fw;
      const sh = fh;

      const canvasRatio = cw / ch;
      const frameRatio = fw / fh; // 16:9

      let cropX = sx;
      let cropY = sy;
      let cropW = sw;
      let cropH = sh;

      if (canvasRatio > frameRatio) {
        // Wider: crop top & bottom symmetrically
        cropH = sw / canvasRatio;
        cropY = sy + (sh - cropH) / 2;
      } else {
        // Taller: crop left & right with 52% horizontal focal bias
        cropW = sh * canvasRatio;
        cropX = sx + Math.max(0, Math.min((sw - cropW) * 0.52, sw - cropW));
      }

      ctx2d.drawImage(sheet, cropX, cropY, cropW, cropH, 0, 0, cw, ch);
    };

    /* Draw global frame (0..89) with nearest-loaded fallback */
    const drawFrame = (requestedIdx) => {
      if (isDestroyed) return;
      targetIndex = clamp(requestedIdx, 0, TOTAL_FRAMES - 1);

      // Map global frame index (0..89) to phaseIndex (0..2) and frameInPhase (0..29)
      const phaseIdx = Math.floor(targetIndex / FRAMES_PER_PHASE);
      const frameInPhase = targetIndex % FRAMES_PER_PHASE;

      let sheetToDraw = phaseSheets[phaseIdx];
      let drawFrameInPhase = frameInPhase;

      // Nearest-frame fallback rule: if requested phase is still loading,
      // fallback to the most recent loaded phase's boundary frame
      if (!sheetToDraw) {
        if (phaseIdx === 1 && phaseSheets[0]) {
          sheetToDraw = phaseSheets[0];
          drawFrameInPhase = FRAMES_PER_PHASE - 1; // End of Phase 1
        } else if (phaseIdx === 2) {
          if (phaseSheets[1]) {
            sheetToDraw = phaseSheets[1];
            drawFrameInPhase = FRAMES_PER_PHASE - 1; // End of Phase 2
          } else if (phaseSheets[0]) {
            sheetToDraw = phaseSheets[0];
            drawFrameInPhase = FRAMES_PER_PHASE - 1; // End of Phase 1
          }
        }
      }

      if (sheetToDraw) {
        renderSpriteFrame(sheetToDraw, drawFrameInPhase);
        lastRenderedIndex = targetIndex;
        setIsCanvasActive(true);
      }
    };

    /* ================================================================
     *  PROGRESSIVE ASSET PIPELINE
     *  1. Immediately fetch Phase 1 Low Sheet (224 KB) -> Frame 0 renders instant.
     *  2. Seamlessly stream Phase 2 (130 KB) & Phase 3 (147 KB) -> 501 KB total.
     *  3. For desktop, background upgrade to High Tier sheets.
     * ================================================================ */
    const loadPhaseSheet = (tier, phaseNum, callback) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `/images/process/sheets-${tier}/phase${phaseNum}.webp`;
      img.onload = () => {
        if (isDestroyed) return;
        callback(img);
      };
      return img;
    };

    // Phase 1 is critical: load immediately
    loadPhaseSheet('low', 1, (p1Img) => {
      phaseSheets[0] = p1Img;
      drawFrame(targetIndex);

      // Stream Phase 2 and Phase 3 sequentially to preserve connection bandwidth
      loadPhaseSheet('low', 2, (p2Img) => {
        phaseSheets[1] = p2Img;
        if (targetIndex >= 30 && targetIndex < 60) {
          drawFrame(targetIndex);
        }

        loadPhaseSheet('low', 3, (p3Img) => {
          phaseSheets[2] = p3Img;
          if (targetIndex >= 60) {
            drawFrame(targetIndex);
          }

          // Background progressive upgrade to target tier (med or high) if fast desktop
          if (targetTier !== 'low') {
            loadPhaseSheet(targetTier, 1, (hi1) => {
              phaseSheets[0] = hi1;
              activeTier = targetTier;
              if (targetIndex < 30) drawFrame(targetIndex);

              loadPhaseSheet(targetTier, 2, (hi2) => {
                phaseSheets[1] = hi2;
                if (targetIndex >= 30 && targetIndex < 60) drawFrame(targetIndex);

                loadPhaseSheet(targetTier, 3, (hi3) => {
                  phaseSheets[2] = hi3;
                  if (targetIndex >= 60) drawFrame(targetIndex);
                });
              });
            });
          }
        });
      });
    });

    /* ================================================================
     *  GSAP SCROLLTRIGGER PROGRESS RECEIVER
     * ================================================================ */
    let ctx;

    const init = () => {
      if (ctx) ctx.revert();

      ctx = gsap.context(() => {
        const updateProcessState = (progressRaw) => {
          const p = clamp(progressRaw, 0, 1);
          // Precise phase progress mapping across milestones:
          let phaseIdx = 0;
          let pNorm = 0;
          if (p < PHASE_WIRE_TO_ENG) {
            phaseIdx = 0;
            pNorm = p / PHASE_WIRE_TO_ENG;
          } else if (p < PHASE_ENG_TO_MFG) {
            phaseIdx = 1;
            pNorm = (p - PHASE_WIRE_TO_ENG) / (PHASE_ENG_TO_MFG - PHASE_WIRE_TO_ENG);
          } else {
            phaseIdx = 2;
            pNorm = (p - PHASE_ENG_TO_MFG) / (1.0 - PHASE_ENG_TO_MFG);
          }
          const frameInPhase = Math.min(
            FRAMES_PER_PHASE - 1,
            Math.max(0, Math.floor(pNorm * FRAMES_PER_PHASE))
          );
          const reqIdx = phaseIdx * FRAMES_PER_PHASE + frameInPhase;

          drawFrame(reqIdx);
          updatePhaseFromProgress(p);
        };

        // Runway-driven scrubbing without artificial pin-spacers
        ScrollTrigger.create({
          id: 'process',
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3, // FROZEN FORWARD BASELINE
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            updateProcessState(self.progress);
          },
          onLeave: () => {
            updateProcessState(1.0);
          },
          onLeaveBack: () => {
            updateProcessState(0.0);
          },
          onEnterBack: (self) => {
            updateProcessState(self.progress);
          },
        });

        ScrollTrigger.sort();
        window.__setProcessProgress = (p) => updateProcessState(p);
        window.__processCanvasTelemetry = () => ({
          totalFrames: TOTAL_FRAMES,
          loadedFrames:
            (phaseSheets[0] ? 30 : 0) +
            (phaseSheets[1] ? 30 : 0) +
            (phaseSheets[2] ? 30 : 0),
          loadedPhases: [!!phaseSheets[0], !!phaseSheets[1], !!phaseSheets[2]],
          lastRenderedIndex,
          targetIndex,
          isMobile,
          tier: activeTier,
          architecture: 'phase-chunked-sprite-sheet',
        });

        updateProcessState(0);
      }, section);
    };

    init();

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        drawFrame(targetIndex);
        init();
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    /* ================================================================
     *  CLEANUP
     * ================================================================ */
    return () => {
      isDestroyed = true;
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);

      delete window.__setProcessProgress;
      delete window.__processCanvasTelemetry;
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
        {/* ── Layer 1: Right Visual Field containing Canvas Video Stage + Environmental Background ── */}
        <div
          className={styles.darkFieldWrapper}
          aria-hidden="true"
        >
          {/* Environmental Background Behind Canvas */}
          <div className={styles.darkSpotlight} />
          <div className={styles.darkGrid} />

          {/* Video / Canvas Stage: Crisp, Bright, Unobstructed Canvas */}
          <div className={styles.videoStage}>
            <canvas
              ref={canvasRef}
              className={styles.processVideo}
              aria-label="3-phase transformation: wireframe to engineered CAD to photorealistic machined component"
            />
            {/* Instant high-res poster fallback while initial frame prepares */}
            <img
              ref={posterRef}
              src="/images/process-poster.jpg"
              alt=""
              className={styles.processVideo}
              style={{
                opacity: isCanvasActive ? 0 : 1,
                transition: 'opacity 0.25s ease',
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />
          </div>

          {/* ── Restrained CAD Technical Overlays on Visual Field ── */}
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
