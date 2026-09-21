'use client';
import React from 'react';
import { ArrowRight } from '@/components/ui/Icons';
import styles from './About.module.css';

export default function AboutIntro() {
  return (
    <div className={styles.introCol} data-about-intro>
      {/* Eyebrow */}
      <div className={styles.eyebrowWrapper} data-about-eyebrow>
        <span className={styles.eyebrowText}>MEET PRECISION ENGINEERING</span>
      </div>

      {/* 4-Line Dual-Tone Headline */}
      <h2 className={styles.headline} data-about-headline aria-label="Built on Precision. Driven by People.">
        <div className={styles.headlineLineWrap}>
          <span className={`${styles.headlineLine} ${styles.headlineDark}`}>Built on</span>
        </div>
        <div className={styles.headlineLineWrap}>
          <span className={`${styles.headlineLine} ${styles.headlineDark}`}>Precision.</span>
        </div>
        <div className={styles.headlineLineWrap}>
          <span className={`${styles.headlineLine} ${styles.headlineMuted}`}>Driven by</span>
        </div>
        <div className={styles.headlineLineWrap}>
          <span className={`${styles.headlineLine} ${styles.headlineMuted}`}>People.</span>
        </div>
      </h2>

      {/* Body Description */}
      <p className={styles.bodyDescription} data-about-body>
        We are a manufacturing company specialising in CNC and VMC machining, delivering high-quality components for filter parts, valve components, hydraulic manifold components and a wide range of engineering parts as per customer drawings and specifications.
      </p>

      {/* CTA Row */}
      <div className={styles.ctaRow} data-about-cta>
        <a href="#contact" className={styles.ctaButton} aria-label="Contact Us">
          <span className={styles.ctaButtonText}>Contact Us</span>
          <ArrowRight size={14} className={styles.ctaArrow} />
        </a>

        <div className={styles.ctaDivider} aria-hidden="true" />

        <div className={styles.ctaSecondary}>
          <span className={styles.ctaSecondaryLine}>LET’S BUILD</span>
          <span className={styles.ctaSecondaryLine}>WHAT’S NEXT</span>
        </div>
      </div>
    </div>
  );
}
