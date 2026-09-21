'use client';
import { useState, useEffect, useCallback } from 'react';
import { navigation, company } from '@/lib/content';
import { ArrowRight, WhatsAppIcon, MenuIcon, CloseIcon } from '@/components/ui/Icons';
import navigationTransition from '@/lib/navigationTransition';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const handleNavClick = useCallback((e, href) => {
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleMobileNavClick = useCallback((e, href) => {
    if (e && e.preventDefault) e.preventDefault();
    navigationTransition.startTransition({
      href,
      closeMenu,
    });
  }, [closeMenu]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      role="banner"
    >
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#home" className={styles.logo} aria-label={company.name} onClick={(e) => handleNavClick(e, '#home')}>
          <span className={styles.logoMark}>meet</span>
          <span className={styles.logoSub}>
            <span className={styles.logoPrecision}>Precision</span>
            <span className={styles.logoCompany}>Engineering Works (I) Pvt. Ltd.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.navLink}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className={styles.actions}>
          <a
            href={`https://wa.me/${company.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon size={16} />
            <span className={styles.whatsappLabel}>WhatsApp</span>
          </a>
          <a href="#contact" className={`btn btn--primary ${styles.quoteBtn}`}>
            Get a Quote <ArrowRight size={14} className="btn-arrow" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav aria-label="Mobile navigation">
          <ul className={styles.mobileNavList}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.mobileActions}>
          <a
            href="#contact"
            className="btn btn--primary"
            onClick={(e) => handleMobileNavClick(e, '#contact')}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Get a Quote <ArrowRight size={16} className="btn-arrow" />
          </a>
          <a
            href={`https://wa.me/${company.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--accent"
            onClick={closeMenu}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <WhatsAppIcon size={18} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
