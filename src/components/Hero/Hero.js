'use client';
import { useRef, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowDown,
  TolerancesCrosshairIcon,
  IsometricLayersIcon,
  GearIcon,
} from '@/components/ui/Icons';
import HeroMetrics from './HeroMetrics';
import styles from './Hero.module.css';

export default function Hero() {
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Attempt continuous video playback
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback handled silently
      });
    }

    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = (e, targetId) => {
    if (targetId && targetId.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="home"
      className={`${styles.hero} ${loaded ? styles.loaded : ''}`}
      aria-label="Hero"
    >
      {/* Background Cinematic Video Layer */}
      <div className={styles.bgLayer}>
        <video
          ref={videoRef}
          src="/videos/cnc-milling-machine-cuts-metal-clean.mp4"
          poster="/images/generated/hero-bg.jpg"
          className={styles.bgVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className={styles.bgOverlay} />
      </div>

      {/* Hero Content Container */}
      <div className={`container ${styles.content}`}>
        <div className={styles.mainGrid}>
          {/* Left Column: Editorial Content */}
          <div className={styles.leftColumn}>
            {/* Main Headline */}
            <h1 className={styles.headline}>
              <span className={`${styles.headlineLine} ${styles.reveal} ${styles.r2}`}>
                Precision
              </span>
              <span className={`${styles.headlineLine} ${styles.reveal} ${styles.r3}`}>
                Components
              </span>
              <span className={`${styles.headlineLine} ${styles.reveal} ${styles.r4}`}>
                for <span className={styles.whatsNext}>What&rsquo;s Next.</span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className={`${styles.subtext} ${styles.reveal} ${styles.r5}`}>
              CNC &amp; VMC machining for complex components, prototypes and production runs.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className={`${styles.actions} ${styles.reveal} ${styles.r5}`}>
              <a
                href="#capabilities"
                className={styles.primaryCta}
                onClick={(e) => handleScrollTo(e, '#capabilities')}
              >
                <span>Explore Capabilities</span>
                <ArrowRight size={15} className={styles.primaryCtaArrow} />
              </a>
              <a
                href="#process"
                className={styles.secondaryCta}
                onClick={(e) => handleScrollTo(e, '#process')}
              >
                <span>Our Process</span>
                <ArrowRight size={14} className={styles.secondaryCtaArrow} />
              </a>
            </div>

            {/* Mobile Brand Statement (anchored beneath CTAs on mobile) */}
            <div className={`${styles.brandStatementMobile} ${styles.reveal} ${styles.r5}`}>
              <div className={styles.statementText}>
                <span>BUILT FOR</span>
                <span>ACCURACY.</span>
                <span>BUILT FOR</span>
                <span>INDUSTRY.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Brand Statement (Desktop) */}
          <div className={styles.rightColumn}>
            {/* Brand Statement in Right Negative Space */}
            <div className={`${styles.brandStatement} ${styles.reveal} ${styles.r5}`}>
              <div className={styles.statementText}>
                <span>BUILT FOR</span>
                <span>ACCURACY.</span>
                <span>BUILT FOR</span>
                <span>INDUSTRY.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Proof Points Strip */}
        <div className={`${styles.proofPointsStrip} ${styles.reveal} ${styles.r5}`} aria-label="Key Proof Points">
          <div className={styles.proofCol}>
            <TolerancesCrosshairIcon size={22} className={styles.proofIcon} />
            <div className={styles.proofLabel}>
              <span>TIGHT</span>
              <span>TOLERANCES</span>
            </div>
          </div>
          <div className={styles.proofDivider} aria-hidden="true" />
          <div className={styles.proofCol}>
            <IsometricLayersIcon size={22} className={styles.proofIcon} />
            <div className={styles.proofLabel}>
              <span>COMPLEX</span>
              <span>GEOMETRIES</span>
            </div>
          </div>
          <div className={styles.proofDivider} aria-hidden="true" />
          <div className={styles.proofCol}>
            <GearIcon size={22} className={styles.proofIcon} />
            <div className={styles.proofLabel}>
              <span>SCALABLE</span>
              <span>PRODUCTION</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar with Integrated Metrics Rail */}
        <div className={`${styles.bottomBar} ${styles.reveal} ${styles.r6}`}>
          <div className={styles.bottomMetaRow}>
            {/* Scroll Cue pointing to #about */}
            <a
              href="#about"
              className={styles.scrollCue}
              aria-label="Scroll to explore About Us"
              onClick={(e) => handleScrollTo(e, '#about')}
            >
              <div className={styles.scrollIndicator}>
                <ArrowDown size={14} className={styles.scrollArrow} />
              </div>
              <span className={styles.scrollLabel}>SCROLL TO EXPLORE</span>
            </a>

            {/* Mobile Horizontal Center Divider */}
            <div className={styles.mobileBottomRule} aria-hidden="true" />

            {/* Mobile Closing Statement */}
            <div className={styles.mobileClosing} aria-hidden="true">
              <div className={styles.closingBar} />
              <div className={styles.closingText}>
                <span>ENGINEERED</span>
                <span>FOR A HIGHER</span>
                <span>TOMORROW</span>
              </div>
            </div>

            {/* Bottom Right Telemetry (Desktop) */}
            <div className={styles.bottomTelemetry} aria-hidden="true">
              <span className={styles.telemetryCurrent}>01</span>
              <span className={styles.telemetrySlash}>/</span>
              <span className={styles.telemetryTotal}>04</span>
              <div className={styles.telemetryRule} />
            </div>
          </div>

          {/* Integrated Engineering Specification Rail */}
          <HeroMetrics />
        </div>
      </div>
    </section>
  );
}
