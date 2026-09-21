'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { company, footer } from '@/lib/content';
import { PhoneIcon, MailIcon, PinIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Footer.module.css';

export default function Footer() {
  const router = useRouter();
  const year = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        e.preventDefault();
        router.push(`/${href}`);
      }
    }
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        {/* Top Grid: 5 Columns */}
        <div className={styles.top}>
          {/* Col 1: Brand & Tagline */}
          <div className={styles.brandCol}>
            <a
              href="#home"
              className={styles.logo}
              aria-label={company.name}
              onClick={(e) => handleNavClick(e, '#home')}
            >
              <Image
                src="/images/logo/mp-logo.svg"
                alt="Meet Precision"
                className={styles.logoImg}
                width={135}
                height={50}
              />
              <span className={styles.logoDivider} aria-hidden="true" />
              <span className={styles.logoCompany}>Engineering Works (I) Pvt. Ltd.</span>
            </a>
            <p className={styles.taglineDesc}>
              Precision Components for a Better Tomorrow.
            </p>
            <p className={styles.legalName}>
              {company.name}
            </p>
            <p className={styles.gstin}>
              GSTIN: {company.gst}
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {footer.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.footerLink}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className={styles.contactCol}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <a href={`tel:${company.phone}`} className={styles.contactLink} aria-label={`Call ${company.phoneDisplay}`}>
                  <PhoneIcon size={16} />
                  <span>{company.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className={styles.contactLink} aria-label={`Email ${company.email}`}>
                  <MailIcon size={16} />
                  <span>{company.email}</span>
                </a>
              </li>
              <li className={styles.addressItem}>
                <PinIcon size={16} />
                <span>
                  {company.factory.name}, {company.factory.city}, {company.factory.state} - {company.factory.pin}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Follow Us / Connect */}
          <div className={styles.socialCol}>
            <h4 className={styles.colTitle}>Connect</h4>
            <div className={styles.socialIcons}>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waIconBtn}
                aria-label="Connect on WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
            <p className={styles.directorInfo}>
              Director: <strong>{company.director}</strong>
            </p>
          </div>

          {/* Col 5: Capabilities */}
          <div className={styles.capCol}>
            <h4 className={styles.colTitle}>Capabilities</h4>
            <ul className={styles.capList}>
              {footer.capabilities.map((cap) => (
                <li key={cap}>
                  <a
                    href="#capabilities"
                    className={styles.capLink}
                    onClick={(e) => handleNavClick(e, '#capabilities')}
                  >
                    {cap}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {year} {company.name}. All rights reserved.
          </p>
          {footer.legal && footer.legal.length > 0 && (
            <nav className={styles.legalNav} aria-label="Legal and privacy navigation">
              {footer.legal.map((item, idx) => (
                <span key={item.href} className={styles.legalItem}>
                  {idx > 0 && <span className={styles.legalDivider} aria-hidden="true">&middot;</span>}
                  <a href={item.href} className={styles.legalLink}>
                    {item.label}
                  </a>
                </span>
              ))}
            </nav>
          )}
          <p className={styles.motto}>
            Built for Accuracy &middot; Built for Industry &middot; Built for What&rsquo;s Next.
          </p>
        </div>
      </div>
    </footer>
  );
}
