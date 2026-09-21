'use client';
import React from 'react';
import Image from 'next/image';
import styles from './About.module.css';

export default function CompanyImage() {
  return (
    <div className={styles.imageCol} data-about-image-col>
      <div className={styles.imageContainer} data-about-image-container>
        <div className={styles.imageInner} data-about-image-inner>
          <Image
            src="/images/source/company/mp-company-with-owner.png"
            alt="Meet Precision manufacturing facility with Paresh Jani, Director"
            className={styles.facilityImage}
            loading="lazy"
            width={1453}
            height={1083}
          />
        </div>

        {/* Subtle architectural baseline scrim for metadata legibility */}
        <div className={styles.imageScrim} aria-hidden="true" />

        {/* Bottom Inset Metadata Overlay */}
        <div className={styles.imageOverlay}>
          <div className={styles.overlayLeft}>
            <span className={styles.metaFacilityTitle}>MANUFACTURING FACILITY</span>
            <span className={styles.metaFacilityLoc}>THANE, INDIA</span>
          </div>

          <div className={styles.overlayRight}>
            <span className={styles.estRule} aria-hidden="true" />
            <span className={styles.estText}>EST. 2011</span>
          </div>
        </div>
      </div>
    </div>
  );
}
