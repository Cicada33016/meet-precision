'use client';
import { useState, useEffect } from 'react';
import { evaluateQualityTier } from '@/lib/networkDetection';
import styles from './Preloader.module.css';

export default function Preloader() {
  const [progress, setProgress] = useState(15);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // 1. Enforce manual scroll restoration & immediate top reset
    if (typeof window !== 'undefined') {
      try {
        if ('scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
      } catch (e) {}

      const onPageShow = () => {
        try {
          if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
          }
          window.scrollTo(0, 0);
        } catch (e) {}
      };
      window.addEventListener('pageshow', onPageShow);
    }

    // 2. Reduced motion check: dismiss immediately if requested
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rafId = requestAnimationFrame(() => {
        setIsLoaded(true);
        setShouldRender(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    let isCancelled = false;

    const handleComplete = () => {
      if (typeof window !== 'undefined') {
        try {
          if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
          }
          window.scrollTo(0, 0);
        } catch (e) {}
      }
      setProgress(100);
      setTimeout(() => {
        setIsLoaded(true);
        setTimeout(() => setShouldRender(false), 400);
      }, 150);
    };

    // 3. Network Detection & Critical Startup Chunk Preload
    async function initStartup() {
      setProgress(35);
      const evalResult = await evaluateQualityTier();
      if (isCancelled) return;

      const detectedTier = evalResult.tier || 'low';
      if (typeof window !== 'undefined') {
        window.__INITIAL_QUALITY_TIER = detectedTier;
        window.__qualityDetectionResult = evalResult;
      }
      setProgress(70);

      // Preload critical Chunk 00
      const img = new Image();
      img.decoding = 'async';
      img.src = `/images/process/chunks-${detectedTier}/chunk_00.webp`;
      img.onload = img.onerror = () => {
        if (isCancelled) return;
        setProgress(95);
        handleComplete();
      };
    }

    initStartup();

    // Strict failsafe ensuring loader never blocks user interaction
    const failsafe = setTimeout(handleComplete, 1200);

    return () => {
      isCancelled = true;
      clearTimeout(failsafe);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`${styles.preloader} ${isLoaded ? styles.preloaderHidden : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Meet Precision Systems"
    >
      <div className={styles.inner}>
        <div className={styles.reticleBox} aria-hidden="true">
          <svg
            className={styles.reticleSvg}
            viewBox="0 0 48 48"
            fill="none"
            stroke="#D5C7B3"
            strokeWidth="1.2"
          >
            <circle cx="24" cy="24" r="18" strokeDasharray="3 3" opacity="0.4" />
            <circle cx="24" cy="24" r="8" opacity="0.8" />
            <line x1="24" y1="2" x2="24" y2="12" />
            <line x1="24" y1="36" x2="24" y2="46" />
            <line x1="2" y1="24" x2="12" y2="24" />
            <line x1="36" y1="24" x2="46" y2="24" />
          </svg>
        </div>

        <span className={styles.brand}>MEET PRECISION</span>
        <span className={styles.statusText}>INITIALIZING PRECISION SYSTEMS</span>

        <div className={styles.meterContainer} aria-hidden="true">
          <div
            className={styles.meterBar}
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className={styles.telemetry} aria-hidden="true">
          TOLERANCE ±0.005mm · SUB-MICRON RESOLUTION
        </span>
      </div>
    </div>
  );
}
