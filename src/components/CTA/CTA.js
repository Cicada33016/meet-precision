'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { cta as ctaContent, company } from '@/lib/content';
import { useRevealAll } from '@/lib/motion';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './CTA.module.css';

export default function CTA() {
  const ref = useRef(null);
  useRevealAll(ref);

  return (
    <section
      id="contact"
      className={`section section--dark ${styles.cta}`}
      ref={ref}
      aria-labelledby="cta-title"
    >
      {/* Cinematic Photorealistic Machined Component Background */}
      <div className={styles.bgWrap} aria-hidden="true">
        <Image
          src="/images/generated/cta-bg-awwwards.jpg"
          alt="Precision CNC machined metal components background"
          className={styles.bgImg}
          loading="lazy"
          width={2048}
          height={748}
        />
        <div className={styles.overlay} />
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.inner}>
          {/* Left Column — Editorial Conversion Hierarchy */}
          <div className={styles.content}>
            <div className={styles.eyebrowWrap} data-motion-reveal>
              <span className={styles.eyebrowDash} />
              <span className={styles.eyebrowText}>LET’S BUILD TOGETHER</span>
            </div>

            <h2
              id="cta-title"
              className={styles.title}
              data-motion-reveal
              data-delay="1"
            >
              <span className={styles.titleWhite}>Have a Part</span>
              <br />
              <span className={styles.titleShine}>Worth Making?</span>
            </h2>

            <p className={styles.desc} data-motion-reveal data-delay="2">
              Share your requirements and our team will get back to you with the right solution.
            </p>

            <div className={styles.actions} data-motion-reveal data-delay="3">
              <a
                href={`mailto:${company.email}?subject=Part%20Manufacturing%20Inquiry%20-%20Meet%20Precision`}
                className={styles.primaryBtn}
                aria-label="Send an inquiry via email to get a quote"
              >
                <span>Get a Quote</span>
                <ArrowRight size={15} className={styles.btnArrow} />
              </a>
              <a
                href={`https://wa.me/${company.whatsapp}?text=Hello%2C%20I%20have%20a%20component%20drawing%20and%20would%20like%20a%20manufacturing%20quote.`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waBtn}
                aria-label="Chat with Meet Precision engineering team on WhatsApp"
              >
                <WhatsAppIcon size={17} className={styles.waIcon} />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Bottom-Left Brand Anchor */}
            <div className={styles.brandAnchor} data-motion-reveal data-delay="4">
              <div className={styles.anchorBar} />
              <div className={styles.anchorText}>
                <span>PRECISION COMPONENTS</span>
                <span>FOR A STRONGER TOMORROW</span>
              </div>
            </div>
          </div>

          {/* Right Column (Mobile-only framed component image; desktop shows unobstructed background component) */}
          <div className={styles.rightAnnotation} data-motion-reveal data-delay="3">
            <div className={styles.mobileMediaCard} aria-hidden="true">
              <Image
                src="/images/generated/cta-component-mobile.jpg"
                alt="Precision CNC Machined Component"
                className={styles.mobileMediaImg}
                loading="lazy"
                width={1148}
                height={748}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
