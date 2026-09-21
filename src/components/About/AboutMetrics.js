'use client';
import React from 'react';
import styles from './About.module.css';

function MetricTrendIcon({ size = 26, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="3" width="20" height="18" rx="2" />
      <path d="M6 16l4-5 3 3 5-7" />
      <path d="M15 7h3v3" />
    </svg>
  );
}

function MetricBoxIcon({ size = 26, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function MetricUsersIcon({ size = 26, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default function AboutMetrics() {
  return (
    <div className={styles.metricsSection} data-about-metrics-section>
      {/* Full-width Horizontal Divider */}
      <div className={styles.metricsTopDivider} aria-hidden="true" />

      {/* Metrics Grid */}
      <div className={styles.metricsGrid}>
        {/* Metric 1 */}
        <div className={styles.metricItem} data-about-metric="1">
          <MetricTrendIcon size={26} className={styles.metricIcon} />
          <div className={styles.metricDetails}>
            <div className={styles.metricValueWrap}>
              <span className={styles.metricNumber}>10+</span>
            </div>
            <span className={styles.metricLabel}>YEARS OF EXPERTISE</span>
          </div>
        </div>

        {/* Separator 1 */}
        <div className={styles.metricSeparator} aria-hidden="true" />

        {/* Metric 2 */}
        <div className={styles.metricItem} data-about-metric="2">
          <MetricBoxIcon size={26} className={styles.metricIcon} />
          <div className={styles.metricDetails}>
            <div className={styles.metricValueWrap}>
              <span className={styles.metricNumber}>50+</span>
            </div>
            <span className={styles.metricLabel}>SKILLED PROFESSIONALS</span>
          </div>
        </div>

        {/* Separator 2 */}
        <div className={styles.metricSeparator} aria-hidden="true" />

        {/* Metric 3 */}
        <div className={styles.metricItem} data-about-metric="3">
          <MetricUsersIcon size={26} className={styles.metricIcon} />
          <div className={styles.metricDetails}>
            <div className={styles.metricValueWrap}>
              <span className={styles.metricNumber}>50+</span>
            </div>
            <span className={styles.metricLabel}>CLIENTS & PARTNERS</span>
          </div>
        </div>

        {/* Separator 3 (visible on desktop) */}
        <div className={`${styles.metricSeparator} ${styles.separatorDesktop}`} aria-hidden="true" />

        {/* Final Statement */}
        <div className={styles.metricStatement} data-about-statement>
          <div className={styles.statementText}>
            <span className={styles.statementLine}>ENGINEERED</span>
            <span className={styles.statementLine}>FOR A STRONGER</span>
            <span className={styles.statementLine}>TOMORROW</span>
          </div>
        </div>
      </div>
    </div>
  );
}
