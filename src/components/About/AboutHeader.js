'use client';
import React from 'react';
import styles from './About.module.css';

export default function AboutHeader() {
  return (
    <div className={styles.headerRow} data-about-header>
      <div className={styles.headerLeft}>
        <span className={styles.sectionIndex}>01</span>
        <span className={styles.headerRule} aria-hidden="true" />
        <span className={styles.sectionLabel}>ABOUT US</span>
      </div>
    </div>
  );
}
