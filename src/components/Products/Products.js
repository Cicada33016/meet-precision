'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '@/lib/content';
import { ArrowRight } from '@/components/ui/Icons';
import styles from './Products.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ITEMS = products.items;
const NUM_ITEMS = ITEMS.length; // 7

export default function Products() {
  const runwayRef = useRef(null);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const headerBlockRef = useRef(null);
  const stepperColRef = useRef(null);
  const heroPartsRef = useRef([]);
  const calloutsRef = useRef([]);
  const specToleranceRefs = useRef([]);
  const specMachiningRefs = useRef([]);
  const specMaterialRefs = useRef([]);
  const editorialRefs = useRef([]);
  const watermarkRefs = useRef([]);
  const orbitNodesRef = useRef([]);
  const specsColRef = useRef(null);
  const orbitRowRef = useRef(null);
  const lowerBandRef = useRef(null);
  const closingRef = useRef(null);
  const mobileHeroInfoRef = useRef(null);
  const mobileProgressRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const transitionThresholdsRef = useRef([]);
  const macroVideoRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  /* ── Ensure video plays reliably across all browsers ── */
  useEffect(() => {
    if (macroVideoRef.current) {
      macroVideoRef.current.defaultMuted = true;
      macroVideoRef.current.muted = true;
      macroVideoRef.current.play().catch(() => {});
    }
  }, []);

  /* ── Auto-scroll active product selector node into view on touch/mobile ── */
  useEffect(() => {
    const node = orbitNodesRef.current[activeIndex];
    if (node && typeof node.scrollIntoView === 'function') {
      node.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeIndex]);

  /* ── Master GSAP ScrollTrigger Scrub Timeline (Universal: Desktop + Mobile) ── */
  useEffect(() => {
    const runway = runwayRef.current;
    const section = sectionRef.current;
    if (!runway || !section) return;

    const heroParts = heroPartsRef.current.filter(Boolean);
    const callouts = calloutsRef.current.filter(Boolean);
    const tolSpecs = specToleranceRefs.current.filter(Boolean);
    const machSpecs = specMachiningRefs.current.filter(Boolean);
    const matSpecs = specMaterialRefs.current.filter(Boolean);
    const editorials = editorialRefs.current.filter(Boolean);
    const watermarks = watermarkRefs.current.filter(Boolean);
    const orbitNodes = orbitNodesRef.current.filter(Boolean);
    const headerBlock = headerBlockRef.current;
    const stepperCol = stepperColRef.current;
    const specsCol = specsColRef.current;
    const orbitRow = orbitRowRef.current;
    const lowerBand = lowerBandRef.current;
    const closing = closingRef.current;
    const mobileHeroInfo = mobileHeroInfoRef.current;
    const mobileProgress = mobileProgressRef.current;

    if (heroParts.length !== NUM_ITEMS) return;

    const ctx = gsap.context(() => {
      /* ── 1. Set Initial Visual States at Component 0 ── */
      heroParts.forEach((part, i) => {
        if (i === 0) {
          gsap.set(part, { opacity: 1, scale: 1, x: 0, rotation: 0, zIndex: 10 });
        } else {
          gsap.set(part, { opacity: 0, scale: 0.85, x: 60, rotation: 3, zIndex: 5 });
        }
      });

      callouts.forEach((callout, i) => {
        gsap.set(callout, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 8 });
      });

      tolSpecs.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 6 }));
      machSpecs.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 6 }));
      matSpecs.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 6 }));

      editorials.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 10 }));
      watermarks.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0 }));

      orbitNodes.forEach((node, i) => {
        if (i === 0) {
          gsap.set(node, { opacity: 1, scale: 1.06, y: -4 });
        } else {
          gsap.set(node, { opacity: 0.65, scale: 1, y: 0 });
        }
      });

      if (closing) gsap.set(closing, { opacity: 0, y: 20 });
      if (headerBlock) gsap.set(headerBlock, { opacity: 1, y: 0 });
      if (stepperCol) gsap.set(stepperCol, { opacity: 1, y: 0 });
      if (specsCol) gsap.set(specsCol, { opacity: 1, y: 0 });
      if (orbitRow) gsap.set(orbitRow, { opacity: 1, y: 0 });
      if (lowerBand) gsap.set(lowerBand, { opacity: 1, y: 0 });
      if (mobileHeroInfo) gsap.set(mobileHeroInfo, { opacity: 1, y: 0 });
      if (mobileProgress) gsap.set(mobileProgress, { opacity: 1, y: 0 });

      /* ── 2. Construct Master Scrub Timeline ── */
      const tl = gsap.timeline();
      const holdDur = 1.0;
      const transDur = 0.85;
      const closingTransDur = 0.9;
      const closingHoldDur = 1.4;

      // Stage 0 Hold
      tl.addLabel('comp_0_hold');
      tl.to({}, { duration: holdDur }, 'comp_0_hold');

      // Inter-component transitions (0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6)
      for (let step = 0; step < NUM_ITEMS - 1; step++) {
        const next = step + 1;
        const transLbl = `trans_${step}_to_${next}`;
        tl.addLabel(transLbl);

        // Outgoing component: rotates slightly, shrinks, drifts left and fades
        tl.to(heroParts[step], {
          opacity: 0,
          scale: 0.84,
          x: -60,
          rotation: -3,
          duration: transDur,
          ease: 'power2.inOut',
        }, transLbl);

        // Incoming component: enters from right orbit, scales up, settles to center
        tl.to(heroParts[next], {
          opacity: 1,
          scale: 1,
          x: 0,
          rotation: 0,
          duration: transDur,
          ease: 'power2.inOut',
        }, transLbl);

        // Leader callouts crossfade
        tl.to(callouts[step], { opacity: 0, y: -6, duration: transDur * 0.45 }, transLbl);
        tl.to(callouts[next], { opacity: 1, y: 0, duration: transDur * 0.55, ease: 'power2.out' }, `${transLbl}+=0.25`);

        // Specs column crossfade
        tl.to([tolSpecs[step], machSpecs[step], matSpecs[step]], {
          opacity: 0,
          y: -4,
          duration: transDur * 0.4,
        }, transLbl);
        tl.to([tolSpecs[next], machSpecs[next], matSpecs[next]], {
          opacity: 1,
          y: 0,
          duration: transDur * 0.5,
          ease: 'power2.out',
        }, `${transLbl}+=0.25`);

        // Lower editorial & watermark crossfade
        tl.to([editorials[step], watermarks[step]], { opacity: 0, y: -6, duration: transDur * 0.45 }, transLbl);
        tl.to([editorials[next], watermarks[next]], { opacity: 1, y: 0, duration: transDur * 0.55, ease: 'power2.out' }, `${transLbl}+=0.25`);

        // Orbit nodes state transition
        tl.to(orbitNodes[step], { opacity: 0.65, scale: 1, y: 0, duration: transDur * 0.5 }, transLbl);
        tl.to(orbitNodes[next], { opacity: 1, scale: 1.06, y: -4, duration: transDur * 0.55 }, `${transLbl}+=0.15`);

        // Dwell hold on the new active component
        const holdLbl = `comp_${next}_hold`;
        tl.addLabel(holdLbl);
        tl.to({}, { duration: holdDur }, holdLbl);
      }

      // STAGE F: Final Closing Moment (past component 6)
      const closingLbl = 'trans_to_closing';
      tl.addLabel(closingLbl);

      // Hero part 6 recedes upward
      tl.to(heroParts[NUM_ITEMS - 1], {
        opacity: 0,
        scale: 0.78,
        y: -40,
        duration: closingTransDur,
        ease: 'power2.inOut',
      }, closingLbl);

      // Callout fades
      tl.to(callouts[NUM_ITEMS - 1], { opacity: 0, duration: closingTransDur * 0.4 }, closingLbl);

      // Specs, orbit, header, stepper, lower band, and mobile info all fade out to leave a clean canvas
      tl.to([headerBlock, stepperCol, specsCol, orbitRow, lowerBand, mobileHeroInfo, mobileProgress].filter(Boolean), {
        opacity: 0,
        y: 16,
        duration: closingTransDur * 0.7,
        ease: 'power2.inOut',
      }, closingLbl);

      // Closing statement reveals prominently in center
      if (closing) {
        tl.to(closing, {
          opacity: 1,
          y: 0,
          duration: closingTransDur * 0.85,
          ease: 'power2.out',
        }, `${closingLbl}+=0.2`);
      }

      // Hold on the closing statement
      tl.addLabel('closing_hold');
      tl.to({}, { duration: closingHoldDur }, 'closing_hold');

      // Gentle final release before unpinning
      tl.addLabel('final_release');
      if (closing) {
        tl.to(closing, { opacity: 0.9, duration: 0.3 }, 'final_release');
      }

      // Pre-calculate exact normalized transition midpoint thresholds for 100% deterministic activeIndex mapping
      const totalDur = tl.duration();
      const thresholds = [];
      for (let step = 0; step < NUM_ITEMS - 1; step++) {
        const tStart = tl.labels[`trans_${step}_to_${step + 1}`];
        const tMid = tStart + transDur / 2;
        thresholds.push(tMid / totalDur);
      }
      transitionThresholdsRef.current = thresholds;

      /* ── 3. ScrollTrigger Initialization ── */
      const st = ScrollTrigger.create({
        id: 'components',
        trigger: runway,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
        invalidateOnRefresh: true,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          const ths = transitionThresholdsRef.current;
          let idx = 0;
          for (let i = 0; i < ths.length; i++) {
            if (p >= ths[i]) {
              idx = i + 1;
            }
          }
          if (idx > NUM_ITEMS - 1) idx = NUM_ITEMS - 1;

          if (activeIndexRef.current !== idx) {
            activeIndexRef.current = idx;
            setActiveIndex(idx);
          }
        },
      });

      scrollTriggerRef.current = st;

      /* Refresh triggers when images or fonts finish loading */
      const handleRefresh = () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      const imgs = section.querySelectorAll('img');
      let loaded = 0;
      const total = imgs.length;
      const onLoad = () => {
        loaded++;
        if (loaded >= total) handleRefresh();
      };
      imgs.forEach((img) => {
        if (img.complete) loaded++;
        else img.addEventListener('load', onLoad, { once: true });
      });
      if (loaded >= total) handleRefresh();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(handleRefresh);
      }

      let resizeTimer;
      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleRefresh, 120);
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(resizeTimer);
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  /* ── Interactive Direct Navigation Handler ── */
  const navigateToComponent = useCallback((targetIndex) => {
    const st = scrollTriggerRef.current;
    if (!st || !st.animation) {
      setActiveIndex(targetIndex);
      activeIndexRef.current = targetIndex;
      return;
    }

    const tl = st.animation;
    const totalDur = tl.duration();
    const label = `comp_${targetIndex}_hold`;
    const labelTime = tl.labels[label] != null ? tl.labels[label] + 0.5 : (targetIndex / NUM_ITEMS) * totalDur;
    const targetProgress = labelTime / totalDur;
    const targetScrollY = st.start + targetProgress * (st.end - st.start);

    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth',
    });
  }, []);

  const handlePrev = useCallback(() => {
    const nextIdx = Math.max(0, activeIndex - 1);
    navigateToComponent(nextIdx);
  }, [activeIndex, navigateToComponent]);

  const handleNext = useCallback(() => {
    const nextIdx = Math.min(NUM_ITEMS - 1, activeIndex + 1);
    navigateToComponent(nextIdx);
  }, [activeIndex, navigateToComponent]);

  const activeItem = ITEMS[activeIndex];

  return (
    <div id="components" ref={runwayRef} className={styles.runway}>
      <section
        className={styles.productsSection}
        ref={sectionRef}
        aria-labelledby="products-headline"
      >
      {/* Background Technical Grid */}
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div
        className={styles.pinnedStage}
        ref={stageRef}
      >
        {/* ── TOP BAND: Editorial Header + Hero Stage + Specs + Stepper ── */}
        <div className={styles.topBand}>
          {/* Header Block (Top-Left) */}
          <div className={styles.headerBlock} ref={headerBlockRef}>
            <div className={styles.eyebrow}>
              <span>03 / COMPONENTS</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
            <h2 id="products-headline" className={styles.mainHeadline}>
              Components<br />
              <span className={styles.headlineItalic}>That Perform.</span>
            </h2>
            <p className={styles.headerDesc}>{products.description}</p>
            <a href="#contact" className={styles.headerCta}>
              <span className={styles.headerCtaLabel}>{products.cta}</span>
              <span className={styles.headerCtaIcon}>
                <ArrowRight size={13} />
              </span>
            </a>
          </div>

          {/* Central Hero Component Stage */}
          <div className={styles.heroStage}>
            {/* Stack of 7 Hero Machined Components */}
            <div className={styles.componentCanvas}>
              {ITEMS.map((item, i) => (
                <div
                  key={item.id}
                  className={styles.heroPartItem}
                  ref={(el) => (heroPartsRef.current[i] = el)}
                >
                  <Image
                    src={item.heroImage}
                    alt={`${item.title} precision machined component`}
                    className={styles.heroPartImage}
                    loading={i <= 1 ? 'eager' : 'lazy'}
                    width={360}
                    height={360}
                  />
                </div>
              ))}

              {/* Dynamic Leader Line Callouts anchored to componentCanvas */}
              {ITEMS.map((item, i) => (
                <div
                  key={`callout-${item.id}`}
                  className={styles.calloutAnnotation}
                  ref={(el) => (calloutsRef.current[i] = el)}
                  aria-hidden={i !== activeIndex}
                >
                  <div className={styles.calloutContent}>
                    <span className={styles.calloutLabel}>{item.callout.label}</span>
                    <span className={styles.calloutDesc}>{item.callout.desc}</span>
                  </div>
                  <svg className={styles.calloutSvgLeader} viewBox="0 0 85 45" fill="none">
                    <path d="M 0 10 L 40 10 L 76 34" className={styles.calloutLeaderLine} />
                    <circle cx="76" cy="34" r="3" className={styles.calloutLeaderDot} />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Dedicated Component Hero Info */}
          <div className={styles.mobileComponentHeroInfo} ref={mobileHeroInfoRef}>
            <span className={styles.mobileCompTitle}>{activeItem.title}</span>
            <span className={styles.mobileCompTagline}>{activeItem.tagline}</span>
          </div>

          {/* Technical Specs Column (Right of Hero on Desktop, Grid on Mobile) */}
          <div className={styles.specsColumn} ref={specsColRef}>
            <div className={styles.specItem}>
              <div className={styles.specNodeMarker} aria-hidden="true" />
              <div className={styles.specValueWrap}>
                {ITEMS.map((item, i) => (
                  <span
                    key={`tol-${item.id}`}
                    ref={(el) => (specToleranceRefs.current[i] = el)}
                    className={styles.specValue}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                    }}
                  >
                    {item.specs.tolerance}
                  </span>
                ))}
              </div>
              <span className={styles.specLabel}>TOLERANCE</span>
            </div>

            <div className={styles.specItem}>
              <div className={styles.specNodeMarker} aria-hidden="true" />
              <div className={styles.specValueWrap}>
                {ITEMS.map((item, i) => (
                  <span
                    key={`mach-${item.id}`}
                    ref={(el) => (specMachiningRefs.current[i] = el)}
                    className={styles.specValue}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                    }}
                  >
                    {item.specs.machining}
                  </span>
                ))}
              </div>
              <span className={styles.specLabel}>MACHINING</span>
            </div>

            <div className={styles.specItem}>
              <div className={styles.specNodeMarker} aria-hidden="true" />
              <div className={styles.specMaterialWrap}>
                {ITEMS.map((item, i) => (
                  <span
                    key={`mat-${item.id}`}
                    ref={(el) => (specMaterialRefs.current[i] = el)}
                    className={`${styles.specValue} ${styles.specMaterialValue}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                    }}
                  >
                    {item.specs.materials}
                  </span>
                ))}
              </div>
              <span className={styles.specLabel}>MATERIALS</span>
            </div>
          </div>

          {/* Far Right Vertical Stepper Indicator */}
          <div className={styles.stepperColumn} ref={stepperColRef} aria-hidden="true">
            <div className={styles.stepperList}>
              {ITEMS.map((item, i) => (
                <button
                  key={`stepper-${item.id}`}
                  type="button"
                  className={`${styles.stepperItem} ${i === activeIndex ? styles.stepperItemActive : ''}`}
                  onClick={() => navigateToComponent(i)}
                  aria-label={`Scroll to component ${item.index}`}
                >
                  <span>{item.index}</span>
                  {i === activeIndex && <span className={styles.stepperDash} />}
                </button>
              ))}
            </div>
            <div className={styles.stepperScrollHint}>SCROLL THROUGH COMPONENTS</div>
          </div>
        </div>

        {/* ── BAND 2: Component Navigation Rail & Mobile Scrubber ── */}
        <div className={styles.selectorGroup}>
          {/* Mobile Dedicated Progress Scrubber */}
          <div className={styles.mobileProgressRow} ref={mobileProgressRef}>
            <div className={styles.mobileCounter}>
              <span>{activeItem.index}</span>
              <span className={styles.mobileCounterSlash}>/</span>
              <span className={styles.mobileCounterTotal}>{String(NUM_ITEMS).padStart(2, '0')}</span>
            </div>
            <div className={styles.mobileTrackBar}>
              <div
                className={styles.mobileTrackFill}
                style={{ width: `${((activeIndex + 1) / NUM_ITEMS) * 100}%` }}
              />
            </div>
            <div className={styles.mobileNavButtons}>
              <button
                type="button"
                className={styles.mobileNavBtn}
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Previous component"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className={styles.mobileNavBtn}
                onClick={handleNext}
                disabled={activeIndex === NUM_ITEMS - 1}
                aria-label="Next component"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Component Navigation Rail (Orbit Nodes) */}
          <div className={styles.orbitNavRow} ref={orbitRowRef}>
            {/* Deliberate Horizontal Navigation Rail Guide */}
            <svg
              className={styles.orbitNavSvgArc}
              viewBox="0 0 840 2"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="20"
                y1="1"
                x2="820"
                y2="1"
                className={styles.orbitNavCurve}
              />
            </svg>

            {/* Left Arrow Button */}
            <button
              type="button"
              className={styles.orbitArrowBtn}
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous component"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* 7 Interactive Orbit Nodes */}
            <div className={styles.orbitNavTrack} role="tablist">
              {ITEMS.map((item, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={`node-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.orbitNode} ${isActive ? styles.orbitNodeActive : ''}`}
                    ref={(el) => (orbitNodesRef.current[i] = el)}
                    onClick={() => navigateToComponent(i)}
                  >
                    <div className={styles.orbitThumbnailWrap}>
                      {isActive && <span className={styles.orbitActiveDot} />}
                      <Image
                        src={item.heroImage}
                        alt={`${item.title} thumbnail`}
                        className={styles.orbitThumbnail}
                        width={40}
                        height={40}
                      />
                    </div>
                    <span className={styles.orbitNodeIndex}>{item.index}</span>
                    <span className={styles.orbitNodeLabel}>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow Button */}
            <button
              type="button"
              className={styles.orbitArrowBtn}
              onClick={handleNext}
              disabled={activeIndex === NUM_ITEMS - 1}
              aria-label="Next component"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── BAND 3: Lower Information Band (Macro Photograph & Editorial Details) ── */}
        <div className={styles.lowerBand} ref={lowerBandRef}>
          {/* Left: Industrial Component Float Video */}
          <div className={styles.macroVisualBlock}>
            <video
              ref={macroVideoRef}
              src="/videos/industrial-component-float.mp4"
              className={styles.macroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Precision industrial component floating detail"
            />
            <div className={styles.macroBadge}>
              <span className={styles.macroBadgeText}>PRECISION IN EVERY FORM</span>
              <span className={styles.macroBadgeLine} aria-hidden="true" />
            </div>
          </div>

          {/* Right: Editorial Information Reveal — Structured 2-Column Grid */}
          <div className={styles.editorialRevealBlock}>
            <div className={styles.editorialTextStack}>
              {ITEMS.map((item, i) => (
                <div
                  key={`editorial-${item.id}`}
                  ref={(el) => (editorialRefs.current[i] = el)}
                  className={styles.editorialSlide}
                  aria-hidden={i !== activeIndex}
                >
                  <span className={styles.editorialEyebrow}>FEATURED COMPONENT</span>
                  <span className={styles.editorialCounter}>
                    {item.index} / {String(NUM_ITEMS).padStart(2, '0')}
                  </span>
                  <h3 className={styles.editorialHeadline}>{item.cardTitle || item.title}</h3>
                  <div className={styles.editorialTagline}>{item.tagline}</div>
                  <p className={styles.editorialDesc}>{item.description}</p>
                  {item.features && (
                    <div className={styles.editorialBadges}>
                      {item.features.map((feat, fi) => (
                        <div key={fi} className={styles.editorialBadge}>
                          {fi === 0 && (
                            <svg className={styles.badgeSvgIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="7" />
                              <line x1="12" y1="2" x2="12" y2="5" />
                              <line x1="12" y1="19" x2="12" y2="22" />
                              <line x1="2" y1="12" x2="5" y2="12" />
                              <line x1="19" y1="12" x2="22" y2="12" />
                            </svg>
                          )}
                          {fi === 1 && (
                            <svg className={styles.badgeSvgIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="8" strokeDasharray="2 3" />
                              <circle cx="12" cy="12" r="3" />
                              <line x1="12" y1="7" x2="12" y2="9" />
                            </svg>
                          )}
                          {fi === 2 && (
                            <svg className={styles.badgeSvgIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="5" y="5" width="14" height="14" rx="2" />
                              <line x1="9" y1="15" x2="15" y2="9" />
                              <circle cx="9" cy="15" r="1.5" fill="currentColor" />
                              <circle cx="15" cy="9" r="1.5" fill="currentColor" />
                            </svg>
                          )}
                          <span className={styles.badgeLabel}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <a href="#contact" className={styles.editorialLink}>
                    <span className={styles.editorialLinkLabel}>View Details</span>
                    <span className={styles.editorialLinkIcon}>
                      <ArrowRight size={12} />
                    </span>
                  </a>
                </div>
              ))}
            </div>

            {/* Wireframe Outline Watermark Number */}
            <div className={styles.watermarkContainer} aria-hidden="true">
              <div className={styles.watermarkNumberWrap}>
                {ITEMS.map((item, i) => (
                  <span
                    key={`watermark-${item.id}`}
                    ref={(el) => (watermarkRefs.current[i] = el)}
                    className={styles.watermarkNumber}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                    }}
                  >
                    {item.watermark}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── STAGE F: Final Closing Moment Panel ── */}
        <div className={styles.closingOverlay} ref={closingRef} aria-hidden={activeIndex !== NUM_ITEMS - 1}>
          <div className={styles.closingContent}>
            <div className={styles.closingLine}>{products.closing.line1}</div>
            <div className={styles.closingLine}>{products.closing.line2}</div>
            <div className={styles.closingHighlight}>{products.closing.highlight}</div>
            <div className={styles.closingDivider} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
