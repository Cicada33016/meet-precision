'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Capabilities.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ============================================================
   CAPABILITIES — Pinned Scroll-Driven GSAP ScrollTrigger
   Refined and simplified for Desktop + Mobile parity:
   01 CNC MACHINING → 02 VMC MACHINING → 03 CUSTOM COMPONENTS
   - Pinned ScrollTrigger timeline (3.5x runway on desktop, 2.5x on mobile)
   - Normalized continuous scroll progress drives all 3 capability states
   - Overlapping transitions with comfortable holding intervals
   - 100% reversible forward & backward scrubbing
   - Mobile touch swipe gesture navigation
   - Bottom capability selector cards with smooth click-to-state scrolling
   ============================================================ */

const CAPABILITY_STATES = [
  {
    num: '01',
    title: 'CNC MACHINING',
    titleLines: ['CNC', 'MACHINING'],
    statement: 'Complex parts.\nConsistent precision.',
    description:
      'High-precision CNC turning and milling for intricate geometries, tight tolerances and demanding applications across industries.',
    icons: [
      { id: 'turning', label: 'TURNING' },
      { id: 'milling', label: 'MILLING' },
      { id: 'multi', label: 'MULTI-AXIS' },
    ],
    heroImg: '/images/generated/specimen-01-cnc-clean.png',
    thumbImg: '/images/generated/specimen-01-cnc-clean.png',
    telemetry: {
      tolerance: '±0.01 mm',
      material: 'AL 6061-T6',
      process: '5-AXIS CNC',
    },
  },
  {
    num: '02',
    title: 'VMC MACHINING',
    titleLines: ['VMC', 'MACHINING'],
    statement: 'Power. Precision.\nVersatility.',
    description:
      'Advanced vertical machining centres delivering extreme structural rigidity, tight tolerances and complex geometries.',
    icons: [
      { id: 'axis', label: '3 / 4 / 5 AXIS' },
      { id: 'tolerance', label: 'TIGHT TOLERANCES' },
      { id: 'geometry', label: 'COMPLEX GEOMETRIES' },
    ],
    heroImg: '/images/generated/specimen-02-vmc-clean.png',
    thumbImg: '/images/generated/specimen-02-vmc-clean.png',
    telemetry: {
      tolerance: '±0.005 mm',
      material: 'SS 316 / TITANIUM',
      process: 'HIGH-SPEED VMC',
    },
  },
  {
    num: '03',
    title: 'CUSTOM COMPONENTS',
    titleLines: ['CUSTOM', 'COMPONENTS'],
    statement: 'Engineered\nfor your need.',
    description:
      'Tailored tooling, custom jigs, fixtures and bespoke engineering components crafted to rigorous client specifications.',
    icons: [
      { id: 'fixture', label: 'JIGS & FIXTURES' },
      { id: 'tool', label: 'TOOLING' },
      { id: 'bespoke', label: 'BESPOKE COMPONENTS' },
    ],
    heroImg: '/images/generated/specimen-03-custom-clean.png',
    thumbImg: '/images/generated/specimen-03-custom-clean.png',
    telemetry: {
      tolerance: '±0.01 mm',
      material: 'TOOL STEEL / D2',
      process: 'CUSTOM TOOLING',
    },
  },
];

/* SVG Icons Helper */
function CapabilityIcon({ id }) {
  switch (id) {
    case 'turning':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <ellipse cx="10" cy="5" rx="7" ry="2.8" />
          <path d="M3 5v10c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5" />
        </svg>
      );
    case 'milling':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <path d="M10 2L17.5 6.2V13.8L10 18L2.5 13.8V6.2L10 2Z" />
          <path d="M10 2V18M2.5 6.2L10 10.5L17.5 6.2" />
        </svg>
      );
    case 'multi':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <path d="M10 2.5L2 6.5L10 10.5L18 6.5L10 2.5Z" />
          <path d="M2 10.5L10 14.5L18 10.5" />
          <path d="M2 14.5L10 18.5L18 14.5" />
        </svg>
      );
    case 'axis':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <path d="M3 17L3 3M3 17L17 17M3 17L12 9" />
          <path d="M1.5 5.5L3 3L4.5 5.5M14.5 15.5L17 17L14.5 18.5" />
        </svg>
      );
    case 'tolerance':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 2.5v15M2.5 10h15" strokeDasharray="1.5 1.5" />
          <circle cx="10" cy="10" r="2.5" />
        </svg>
      );
    case 'geometry':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <path d="M10 2L18 7.5V16L10 18L2 12.5V4L10 2Z" />
          <circle cx="10" cy="10" r="1.5" />
        </svg>
      );
    case 'fixture':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <rect x="2.5" y="12" width="15" height="6" rx="1" />
          <path d="M5 12V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v7" />
          <path d="M10 3v9" />
        </svg>
      );
    case 'tool':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <path d="M14 2L18 6L7 17L3 18L4 14L14 2Z" />
          <path d="M11 5L15 9" />
        </svg>
      );
    case 'bespoke':
      return (
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" className={styles.iconPillSvg} aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <circle cx="13" cy="13" r="4.5" />
          <path d="M10 10L14 6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Capabilities() {
  const runwayRef = useRef(null);
  const sectionRef = useRef(null);
  const [activeStateIndex, setActiveStateIndex] = useState(0);
  const activeStateIndexRef = useRef(0);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

  /* Element Refs for GSAP ScrollTrigger Sequence */
  const capContainerRef = useRef(null);
  const mainStageRef = useRef(null);
  const activePointerIdRef = useRef(null);
  const componentWrapperRef = useRef(null);
  const specimenStageRef = useRef(null);
  const specimen0Ref = useRef(null);
  const specimen1Ref = useRef(null);
  const specimen2Ref = useRef(null);
  const shadowGroupRef = useRef(null);

  /* Editorial State Refs */
  const editorialStatesRef = useRef([]);
  const selectorCardsRef = useRef([]);
  const scrollTriggerRef = useRef(null);

  /* Swipe & Gesture Interaction Refs */
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  /* Progression & ScrollTrigger Refs */
  const masterTimelineRef = useRef(null);

  /* Synchronize active index ref */
  useEffect(() => {
    activeStateIndexRef.current = activeStateIndex;
  }, [activeStateIndex]);

  /* Smooth scroll to capability state on card click / swipe */
  const scrollToState = (idx) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveStateIndex(idx);
      return;
    }
    const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.52 : 0.95;
    const targetScroll = Math.round(st.start + targetProgress * (st.end - st.start));

    if (window._capScrollTween) window._capScrollTween.kill();
    const scrollObj = { y: window.scrollY };
    window._capScrollTween = gsap.to(scrollObj, {
      y: targetScroll,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => {
        window.scrollTo(0, scrollObj.y);
      },
    });
  };

  /* Window resize handler for responsive detection */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Mobile Touch Swipe Gesture for Capability Navigation ── */
  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && (
      window.innerWidth <= 768 ||
      ('ontouchstart' in window) ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0)
    );
    if (!isTouch) return;

    const targetEl = capContainerRef.current || mainStageRef.current;
    const specimenStage = specimenStageRef.current;
    if (!targetEl) return;

    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let isDragging = false;
    let directionLocked = null; // 'horizontal' | 'vertical' | null
    let swipeHandled = false;

    const SWIPE_DIST_THRESHOLD = 45;
    const FLICK_VELOCITY_THRESHOLD = 0.35;
    const DIRECTION_BIAS = 15;
    const MAX_DRAG_FEEDBACK = 60;

    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse') return;
      if (activePointerIdRef.current !== null) return;
      activePointerIdRef.current = e.pointerId;

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (err) {
        // Fallback
      }

      startX = e.clientX;
      startY = e.clientY;
      startTime = performance.now();
      isDragging = true;
      directionLocked = null;
      swipeHandled = false;
    };

    const onPointerMove = (e) => {
      if (!isDragging || swipeHandled) return;
      if (e.pointerId !== activePointerIdRef.current) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (!directionLocked && (absDx > 8 || absDy > 8)) {
        if (absDx > absDy + DIRECTION_BIAS) {
          directionLocked = 'horizontal';
        } else if (absDy >= absDx + 8) {
          directionLocked = 'vertical';
        }
      }

      if (directionLocked === 'horizontal') {
        if (e.cancelable) e.preventDefault();

        if (specimenStage) {
          const currentIdx = activeStateIndexRef.current;
          let feedbackDx = dx;
          if ((currentIdx === 0 && dx > 0) || (currentIdx === 2 && dx < 0)) {
            feedbackDx = dx * 0.22;
          }
          const clampedDx = Math.max(-MAX_DRAG_FEEDBACK, Math.min(MAX_DRAG_FEEDBACK, feedbackDx * 0.38));
          specimenStage.style.transition = 'none';
          specimenStage.style.transform = `translate3d(${clampedDx.toFixed(2)}px, 0, 0)`;
        }
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging || e.pointerId !== activePointerIdRef.current) return;
      isDragging = false;
      activePointerIdRef.current = null;

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      const currentIdx = activeStateIndexRef.current;
      const dt = Math.max(1, performance.now() - startTime);
      const velocity = absDx / dt;
      const isFlick = velocity > FLICK_VELOCITY_THRESHOLD && absDx > 25;
      const isSwipe = (absDx >= SWIPE_DIST_THRESHOLD || isFlick) && absDx > absDy + 10;

      let targetIdx = currentIdx;
      if (directionLocked === 'horizontal' && isSwipe) {
        if (dx < 0 && currentIdx < 2) {
          targetIdx = currentIdx + 1;
        } else if (dx > 0 && currentIdx > 0) {
          targetIdx = currentIdx - 1;
        }
      }

      if (specimenStage) {
        specimenStage.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        specimenStage.style.transform = 'translate3d(0, 0, 0)';
        setTimeout(() => {
          if (specimenStage) {
            specimenStage.style.transition = '';
          }
        }, 420);
      }

      if (directionLocked !== 'horizontal' || !isSwipe) {
        directionLocked = null;
        return;
      }

      swipeHandled = true;
      directionLocked = null;

      if (targetIdx !== currentIdx) {
        scrollToState(targetIdx);
      }
    };

    const onPointerCancel = (e) => {
      if (e.pointerId !== activePointerIdRef.current) return;
      isDragging = false;
      activePointerIdRef.current = null;
      directionLocked = null;
      swipeHandled = false;

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}

      if (specimenStage) {
        specimenStage.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        specimenStage.style.transform = 'translate3d(0, 0, 0)';
        setTimeout(() => {
          if (specimenStage) specimenStage.style.transition = '';
        }, 420);
      }
    };

    targetEl.addEventListener('pointerdown', onPointerDown, { passive: true });
    targetEl.addEventListener('pointermove', onPointerMove, { passive: false });
    targetEl.addEventListener('pointerup', onPointerUp, { passive: true });
    targetEl.addEventListener('pointercancel', onPointerCancel, { passive: true });

    return () => {
      targetEl.removeEventListener('pointerdown', onPointerDown);
      targetEl.removeEventListener('pointermove', onPointerMove);
      targetEl.removeEventListener('pointerup', onPointerUp);
      targetEl.removeEventListener('pointercancel', onPointerCancel);
    };
  }, []);

  /* ── Master Pinned GSAP ScrollTrigger Sequence ── */
  useEffect(() => {
    const runway = runwayRef.current;
    const section = sectionRef.current;
    const capContainer = capContainerRef.current;
    const spec0 = specimen0Ref.current;
    const spec1 = specimen1Ref.current;
    const spec2 = specimen2Ref.current;
    const edit0 = editorialStatesRef.current[0];
    const edit1 = editorialStatesRef.current[1];
    const edit2 = editorialStatesRef.current[2];

    if (!runway || !section || !spec0 || !spec1 || !spec2 || !edit0 || !edit1 || !edit2) return;

    const ctx = gsap.context(() => {
      // Set initial visual states
      gsap.set(spec0, { opacity: 1, scale: 1, x: 0 });
      gsap.set(spec1, { opacity: 0, scale: 1.05, x: 60 });
      gsap.set(spec2, { opacity: 0, scale: 1.05, x: 60 });

      gsap.set(edit0, { opacity: 1, y: 0 });
      gsap.set(edit1, { opacity: 0, y: 30 });
      gsap.set(edit2, { opacity: 0, y: 30 });

      // Master Timeline scrubbed continuously by ScrollTrigger
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.inOut' },
      });
      masterTimelineRef.current = tl;

      // ── CHAPTER 01 HOLD (0 -> 24) ──
      tl.addLabel('state_01_hold', 0);

      // ── TRANSITION 01 -> 02 (24 -> 48) ──
      tl.addLabel('trans_01_02', 24);
      // Specimen 01 fades & moves left
      tl.to(spec0, { opacity: 0, x: -60, scale: 0.94, duration: 15 }, 24);
      // Editorial 01 fades & moves up
      tl.to(edit0, { opacity: 0, y: -25, duration: 14 }, 24);

      // Specimen 02 enters from right
      tl.to(spec1, { opacity: 1, x: 0, scale: 1, duration: 16 }, 31);
      // Editorial 02 enters from bottom
      tl.to(edit1, { opacity: 1, y: 0, duration: 15 }, 32);

      // ── CHAPTER 02 HOLD (48 -> 70) ──
      tl.addLabel('state_02_hold', 48);

      // ── TRANSITION 02 -> 03 (70 -> 92) ──
      tl.addLabel('trans_02_03', 70);
      // Specimen 02 fades & moves left
      tl.to(spec1, { opacity: 0, x: -60, scale: 0.94, duration: 15 }, 70);
      // Editorial 02 fades & moves up
      tl.to(edit1, { opacity: 0, y: -25, duration: 14 }, 70);

      // Specimen 03 enters from right
      tl.to(spec2, { opacity: 1, x: 0, scale: 1, duration: 16 }, 75);
      // Editorial 03 enters from bottom
      tl.to(edit2, { opacity: 1, y: 0, duration: 15 }, 76);

      // ── CHAPTER 03 HOLD (92 -> 100) ──
      tl.addLabel('state_03_hold', 92);
      tl.to({}, { duration: 0 }, 100);

      // ── ScrollTrigger Initialization ──
      const st = ScrollTrigger.create({
        id: 'capabilitiesScrollTrigger',
        trigger: runway,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        invalidateOnRefresh: true,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = p < 0.35 ? 0 : p < 0.70 ? 1 : 2;
          if (activeStateIndexRef.current !== idx) {
            activeStateIndexRef.current = idx;
            setActiveStateIndex(idx);
          }
        },
      });
      scrollTriggerRef.current = st;

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const activeState = CAPABILITY_STATES[activeStateIndex] || CAPABILITY_STATES[0];

  return (
    <div id="capabilities" ref={runwayRef} className={styles.runway}>
      <section
        className={styles.capabilities}
        ref={sectionRef}
        aria-labelledby="capabilities-title"
      >
      <div
        className={styles.capContainer}
        ref={capContainerRef}
      >
        {/* ── TOP UTILITY & IDENTITY HEADER ── */}
        <header className={styles.topHeader}>
          <div className={styles.topLeft}>
            <span className={styles.eyebrowNum}>02</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span className={styles.eyebrowText}>CAPABILITIES</span>
          </div>

          <div className={styles.topRight}>
            <span className={styles.topTagline}>PRECISION IN EVERY DIMENSION</span>
          </div>
        </header>

        {/* ── MAIN STAGE (Left Editorial + Center Featured Specimen) ── */}
        <div className={styles.mainStage} ref={mainStageRef}>
          {/* Column 1: Left Editorial Block (3 Layered States) */}
          <div className={styles.editorialCol}>
            <div className={styles.editorialStateWrapper}>
              {CAPABILITY_STATES.map((state, stateIdx) => (
                <div
                  key={state.num}
                  ref={(el) => (editorialStatesRef.current[stateIdx] = el)}
                  className={`${styles.editorialState} ${
                    activeStateIndex === stateIdx ? styles.editorialStateActive : ''
                  }`}
                  aria-hidden={activeStateIndex !== stateIdx}
                >
                  {/* Eyebrow */}
                  <div className={styles.maskEnvelope}>
                    <span className={styles.subEyebrow}>WHAT WE MAKE</span>
                  </div>

                  {/* Colossal Title */}
                  <h2
                    id={stateIdx === 0 ? 'capabilities-title' : undefined}
                    className={styles.headline}
                  >
                    {state.titleLines.map((line, lineIdx) => (
                      <div key={`${line}-${lineIdx}`} className={styles.maskEnvelope}>
                        <span className={styles.headlineLine}>{line}</span>
                      </div>
                    ))}
                  </h2>

                  {/* Editorial Italic Statement */}
                  <div className={styles.maskEnvelope}>
                    <p className={styles.statement}>{state.statement}</p>
                  </div>

                  {/* Technical Body Paragraph */}
                  <div className={styles.maskEnvelope}>
                    <p className={styles.description}>{state.description}</p>
                  </div>

                  {/* Feature Icons Row */}
                  <div className={styles.maskEnvelope}>
                    <div className={styles.iconPillsRow}>
                      {state.icons.map((item) => (
                        <span key={item.id} className={styles.iconPillItem}>
                          <CapabilityIcon id={item.id} />
                          <span>{item.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Central Hero Specimen Stage */}
          <div className={styles.centralStage}>
            <div className={styles.stagePerspectiveWrapper}>
              <div
                className={styles.componentWrapper}
                ref={componentWrapperRef}
              >
                {/* 3D Specimen Stage with studio shadow & subtle orbital arcs */}
                <div className={styles.specimenStage} ref={specimenStageRef}>
                  {/* Dedicated Physical Studio Shadow System */}
                  <div className={styles.studioShadowGroup} ref={shadowGroupRef} aria-hidden="true">
                    <div className={styles.studioGroundShadow} />
                    <div className={styles.studioContactShadow} />
                  </div>

                  {/* Subtle Orbital CAD Arcs behind Component */}
                  <svg className={styles.orbitalArcsSvg} viewBox="0 0 360 360" aria-hidden="true">
                    <circle cx="180" cy="180" r="160" stroke="rgba(26,26,26,0.13)" strokeWidth="0.8" strokeDasharray="3 4" fill="none" />
                    <circle cx="180" cy="180" r="118" stroke="rgba(26,26,26,0.08)" strokeWidth="0.8" strokeDasharray="2 3" fill="none" />
                    <circle cx="316" cy="98" r="2.5" fill="#8A8580" />
                    <circle cx="48" cy="244" r="2.5" fill="#8A8580" />
                  </svg>

                  {/* Clean Technical Annotations (Parity with Reference) */}
                  <div className={styles.specimenAnnotations} aria-hidden="true">
                    <div className={styles.annoComplex}>
                      <span className={styles.annoText}>COMPLEX<br />GEOMETRIES</span>
                      <div className={styles.annoLeaderLine} />
                      <div className={styles.annoReticleDot} />
                    </div>
                    <div className={styles.annoTolerance}>
                      <div className={styles.annoReticleDot} />
                      <div className={styles.annoToleranceText}>
                        <span className={styles.annoVal}>±0.01 mm</span>
                        <span className={styles.annoKey}>TOLERANCE</span>
                      </div>
                    </div>
                    <div className={styles.annoMaterials}>
                      <div className={styles.annoReticleDot} />
                      <div className={styles.annoLeaderLine} />
                      <span className={styles.annoText}>PREMIUM<br />MATERIALS</span>
                    </div>
                  </div>

                  {/* Specimen 0: CNC Machined Manifold Block */}
                  <Image
                    ref={specimen0Ref}
                    src="/images/generated/specimen-01-cnc-clean.png"
                    alt="CNC Machined Precision Manifold Block"
                    className={styles.heroComponentImg}
                    priority
                    width={600}
                    height={600}
                  />

                  {/* Specimen 1: VMC 5-Axis Structural Component */}
                  <Image
                    ref={specimen1Ref}
                    src="/images/generated/specimen-02-vmc-clean.png"
                    alt="VMC High-Speed Machined Component"
                    className={styles.heroComponentImg}
                    priority
                    width={600}
                    height={600}
                  />

                  {/* Specimen 2: Custom Tooling & Fixture Component */}
                  <Image
                    ref={specimen2Ref}
                    src="/images/generated/specimen-03-custom-clean.png"
                    alt="Custom Tooling and Fixture Assembly"
                    className={styles.heroComponentImg}
                    priority
                    width={600}
                    height={600}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM CONTROLS (Cards & Specifications) ── */}
        <div className={styles.bottomControlsArea}>
          {/* 3 Capability Selector Cards */}
          <div className={styles.bottomCardsStripWrapper}>
            <div className={styles.bottomCardsGrid}>
              {CAPABILITY_STATES.map((state, idx) => {
                const isActive = activeStateIndex === idx;
                return (
                  <div
                    key={state.num}
                    className={`${styles.bottomCard} ${isActive ? styles.bottomCardActive : ''}`}
                    onClick={() => scrollToState(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToState(idx);
                      }
                    }}
                    aria-label={`Select ${state.num} ${state.title}`}
                  >
                    <div className={styles.cardContentLeft}>
                      <span className={styles.cardNum}>{state.num}</span>
                      <span className={styles.cardTitle}>{state.title}</span>
                    </div>

                    <div className={styles.cardContentRight}>
                      <div className={styles.cardThumbWrapper}>
                        <Image
                          src={state.thumbImg}
                          alt={`${state.title} precision component thumbnail`}
                          className={styles.cardThumbImg}
                          loading="lazy"
                          width={96}
                          height={68}
                        />
                      </div>
                      <div className={styles.cardArrowCircle} aria-hidden="true">
                        →
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Technical Specifications Row (Horizontal on Desktop, Centered on Mobile) */}
          <div className={styles.specsRow} aria-label="Component Specifications">
            <div className={styles.specItem}>
              <span className={styles.specVal}>{activeState.telemetry.tolerance}</span>
              <span className={styles.specKey}>TOLERANCE</span>
            </div>

            <div className={styles.specDivider} aria-hidden="true" />

            <div className={styles.specItem}>
              <span className={styles.specVal}>{activeState.telemetry.material}</span>
              <span className={styles.specKey}>MATERIAL</span>
            </div>

            <div className={styles.specDivider} aria-hidden="true" />

            <div className={styles.specItem}>
              <span className={styles.specVal}>{activeState.telemetry.process}</span>
              <span className={styles.specKey}>PROCESS</span>
            </div>
          </div>
        </div>

        {/* ── LOWER BRAND SIGNATURE FOOTER ── */}
        <footer className={styles.bottomFooter}>
          <div className={styles.footerBrandLeft}>
            <span className={styles.footerLine} aria-hidden="true" />
            <span className={styles.footerLegalText}>
              BUILT FOR A HIGHER TOMORROW
            </span>
          </div>

          <div className={styles.footerMobileHint} aria-hidden="true">
            <span>SWIPE OR SCROLL</span>
          </div>
        </footer>
      </div>
    </section>
    </div>
  );
}
