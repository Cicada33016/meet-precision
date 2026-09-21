'use client';
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutHeader from './AboutHeader';
import AboutIntro from './AboutIntro';
import CompanyImage from './CompanyImage';
import DirectorNote from './DirectorNote';
import AboutMetrics from './AboutMetrics';
import styles from './About.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        // Immediate static layout for reduced motion
        gsap.set('[data-about-header], [data-about-eyebrow], [data-about-body], [data-about-cta], [data-about-director], [data-about-director-marker], [data-about-metrics-section]', {
          opacity: 1,
          y: 0,
          clearProps: 'all',
        });
        gsap.set('[data-about-headline] span', {
          yPercent: 0,
          clearProps: 'all',
        });
        gsap.set('[data-about-image-inner] img', {
          scale: 1,
          y: 0,
          clearProps: 'all',
        });
        return;
      }

      // Initial element states
      const header = el.querySelector('[data-about-header]');
      const eyebrow = el.querySelector('[data-about-eyebrow]');
      const headlineLines = el.querySelectorAll('[data-about-headline] span');
      const bodyDesc = el.querySelector('[data-about-body]');
      const ctaRow = el.querySelector('[data-about-cta]');
      const imageInner = el.querySelector('[data-about-image-inner] img');
      const imageScrim = el.querySelector('[class*="imageScrim"]');
      const imageOverlay = el.querySelector('[class*="imageOverlay"]');

      const directorMarker = el.querySelector('[data-about-director-marker]');
      const quoteMark = el.querySelector('[data-about-quotemark]');
      const quoteBody = el.querySelector('[data-about-quote]');
      const directorDivider = el.querySelector('[data-about-director-divider]');
      const directorMeta = el.querySelector('[data-about-director-meta]');
      const directorEyebrow = el.querySelector('[data-about-director-eyebrow]');

      const metricsItems = el.querySelectorAll('[data-about-metric]');
      const metricStatementLines = el.querySelectorAll('[data-about-statement] span');

      // Set initial positions
      if (header) gsap.set(header, { opacity: 0, y: 14 });
      if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: 12 });
      if (headlineLines && headlineLines.length) {
        gsap.set(headlineLines, { yPercent: 105 });
      }
      if (bodyDesc) gsap.set(bodyDesc, { opacity: 0, y: 16 });
      if (ctaRow) gsap.set(ctaRow, { opacity: 0, y: 14 });
      if (imageInner) gsap.set(imageInner, { scale: 1.04 });
      if (imageOverlay) gsap.set(imageOverlay, { opacity: 0, y: 10 });

      if (directorMarker) gsap.set(directorMarker, { opacity: 0, y: 10 });
      if (directorEyebrow) gsap.set(directorEyebrow, { opacity: 0, y: 12 });
      if (quoteMark) gsap.set(quoteMark, { opacity: 0, y: 14 });
      if (quoteBody) gsap.set(quoteBody, { opacity: 0, y: 16 });
      if (directorDivider) gsap.set(directorDivider, { scaleX: 0, transformOrigin: 'left center' });
      if (directorMeta) gsap.set(directorMeta, { opacity: 0, y: 12 });

      if (metricsItems && metricsItems.length) {
        gsap.set(metricsItems, { opacity: 0, y: 22 });
      }
      if (metricStatementLines && metricStatementLines.length) {
        gsap.set(metricStatementLines, { opacity: 0, y: 10 });
      }

      // Master entrance timeline triggered on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
      });

      // 1. Header Row
      if (header) {
        tl.to(header, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        });
      }

      // 2. Eyebrows & Headline Line-by-Line Reveal
      if (eyebrow) {
        tl.to(eyebrow, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.4');
      }

      if (headlineLines && headlineLines.length) {
        tl.to(headlineLines, {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
        }, '-=0.35');
      }

      // 3. Body description & CTA
      if (bodyDesc) {
        tl.to(bodyDesc, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        }, '-=0.5');
      }

      if (ctaRow) {
        tl.to(ctaRow, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.4');
      }

      // 4. Center Image Entrance (Camera settling into architectural photo)
      if (imageInner) {
        tl.to(imageInner, {
          scale: 1.0,
          duration: 1.2,
          ease: 'power2.out',
        }, 0.2);
      }

      if (imageOverlay) {
        tl.to(imageOverlay, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
        }, '-=0.6');
      }

      // 5. Director Note Staggered Reveal
      if (directorMarker) {
        tl.to(directorMarker, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
        }, 0.25);
      }

      if (directorEyebrow) {
        tl.to(directorEyebrow, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, 0.3);
      }

      if (quoteMark) {
        tl.to(quoteMark, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.35');
      }

      if (quoteBody) {
        tl.to(quoteBody, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
        }, '-=0.35');
      }

      if (directorDivider) {
        tl.to(directorDivider, {
          scaleX: 1,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.3');
      }

      if (directorMeta) {
        tl.to(directorMeta, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.3');
      }

      // 6. Metrics Upward Motion & Statement
      if (metricsItems && metricsItems.length) {
        tl.to(metricsItems, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        }, '-=0.4');
      }

      if (metricStatementLines && metricStatementLines.length) {
        tl.to(metricStatementLines, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
        }, '-=0.4');
      }

      // Subtle vertical parallax scrub for architectural image
      if (imageInner) {
        gsap.fromTo(
          imageInner,
          { y: -12 },
          {
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      className={styles.about}
      ref={sectionRef}
      aria-labelledby="about-main-headline"
    >
      {/* Anchor alias so #company still scrolls cleanly if linked */}
      <span id="company" style={{ position: 'absolute', top: 0, pointerEvents: 'none', visibility: 'hidden' }} aria-hidden="true" />

      <div
        className={styles.container}
      >
        {/* Top Header Row */}
        <AboutHeader />

        {/* Main Editorial Grid */}
        <div className={styles.grid}>
          {/* Left Column: Intro, Dual-Tone Headline, Story, CTA */}
          <AboutIntro />

          {/* Center Column: Company Image with Locked Authentic Asset & Metadata */}
          <CompanyImage />

          {/* Right Column: Note from Director */}
          <DirectorNote />
        </div>

        {/* Bottom Metrics Row */}
        <AboutMetrics />
      </div>
    </section>
  );
}
