'use client';
import React from 'react';
import styles from './About.module.css';

export default function DirectorNote() {
  return (
    <div className={styles.directorCol} data-about-director>
      {/* Subtle Upper-Right Architectural Editorial Marker */}
      <div className={styles.directorMarker} data-about-director-marker>
        <span className={styles.markerNumber}>02</span>
        <span className={styles.markerRule} aria-hidden="true" />
        <div className={styles.markerMeta}>
          <span className={styles.markerText}>THE PEOPLE</span>
          <span className={styles.markerText}>BEHIND THE PRECISION</span>
        </div>
      </div>

      <div className={styles.directorBlock} data-about-director-block>
        {/* Eyebrow */}
        <div className={styles.directorEyebrowWrap} data-about-director-eyebrow>
          <span className={styles.directorEyebrow}>A NOTE FROM OUR DIRECTOR</span>
        </div>

        {/* Large Editorial Quotation Mark */}
        <div className={styles.quoteMarkWrap} data-about-quotemark aria-hidden="true">
          <span className={styles.quoteMark}>“</span>
        </div>

        {/* Quote Statement */}
        <blockquote className={styles.quoteBody} data-about-quote>
          “My focus has always been on manufacturing good quality products. With a dedicated team and a positive approach, we continue to work hard towards stronger partnerships and a more progressive tomorrow.”
        </blockquote>

        {/* Thin Horizontal Divider */}
        <div className={styles.directorDivider} data-about-director-divider aria-hidden="true" />

        {/* Director Identity */}
        <div className={styles.directorMeta} data-about-director-meta>
          <h3 className={styles.directorName}>Paresh Jani</h3>
          <p className={styles.directorTitle}>Director</p>
        </div>
      </div>
    </div>
  );
}
