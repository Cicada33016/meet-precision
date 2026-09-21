'use client';
import gsap from 'gsap';

/**
 * Reusable Mobile Page Transition Controller
 * Implements the physical vertical page-handoff motion behavior from reference1.mp4.
 * Outgoing layer moves y: 0 -> -100% while incoming layer moves y: +100% -> 0.
 */
class NavigationTransitionController {
  constructor() {
    this.isTransitioning = false;
    this.transitionState = 'idle'; // 'idle' | 'preparing' | 'animating' | 'completed'
    this.activeTimeline = null;
  }

  startTransition({ href, closeMenu, onComplete }) {
    // 1. Guard against re-entrancy / double taps
    if (this.isTransitioning) {
      return false;
    }

    // 2. Desktop guard: Only execute on mobile viewport (<= 1024px)
    if (typeof window !== 'undefined' && window.innerWidth > 1024) {
      if (closeMenu) closeMenu();
      const target = document.querySelector(href === '#company' ? '#about' : href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return false;
    }

    // 3. Reduced-motion guard: If reduced motion is preferred, jump instantly without animation
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (closeMenu) closeMenu();
      const target = document.querySelector(href === '#company' ? '#about' : href);
      if (target) {
        const targetTop = href === '#home' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY);
        window.scrollTo(0, targetTop);
      }
      return false;
    }

    // 4. Resolve destination section element
    const selector = href === '#company' ? '#about' : href;
    const target = href === '#home' ? document.querySelector('#home') || document.body : document.querySelector(selector);
    if (!target) {
      if (closeMenu) closeMenu();
      return false;
    }

    // 5. Lock navigation & update state
    this.isTransitioning = true;
    this.transitionState = 'preparing';
    document.body.style.pointerEvents = 'none';

    // 6. Build the Transition Container & Layers
    const container = document.createElement('div');
    container.id = 'mobile-transition-container';
    container.style.cssText = `
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
      z-index: 99999;
      pointer-events: none;
      background: #08090B;
    `;

    // A. Outgoing Layer (captures current screen: header + mobile menu)
    const outgoing = document.createElement('div');
    outgoing.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      will-change: transform;
      background: #0E1013;
      overflow: hidden;
      isolation: isolate;
      z-index: 2;
    `;

    const header = document.querySelector('header');
    if (header) {
      const headerClone1 = header.cloneNode(true);
      headerClone1.style.position = 'absolute';
      headerClone1.style.top = '0';
      headerClone1.style.left = '0';
      headerClone1.style.width = '100%';
      headerClone1.style.height = '100%';
      headerClone1.style.zIndex = '10';
      headerClone1.style.pointerEvents = 'none';

      // Ensure mobile menu inside outgoing layer is cleanly positioned and solid
      const innerMenu = headerClone1.querySelector('#mobile-menu');
      if (innerMenu) {
        innerMenu.style.cssText = `
          position: absolute !important;
          top: var(--header-height, 70px) !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          background: #0E1013 !important;
          opacity: 1 !important;
          visibility: visible !important;
          transform: none !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          pointer-events: none !important;
          padding: var(--space-3xl) var(--container-padding) !important;
        `;
      }
      outgoing.appendChild(headerClone1);
    }

    // B. Incoming Layer (destination section + clean closed header)
    const isLightSection = href === '#company' || href === '#about';
    const incoming = document.createElement('div');
    incoming.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      will-change: transform;
      overflow: hidden;
      isolation: isolate;
      z-index: 1;
      background: ${isLightSection ? '#F6F5F2' : '#08090B'};
    `;

    if (header) {
      const headerClone2 = header.cloneNode(true);
      headerClone2.classList.remove('scrolled');
      // Remove mobile-menu from incoming header
      const innerMenu2 = headerClone2.querySelector('#mobile-menu');
      if (innerMenu2) innerMenu2.remove();

      // Configure hamburger menu button on incoming header
      const toggleBtn = headerClone2.querySelector('button[aria-controls="mobile-menu"]');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        `;
        if (isLightSection) {
          toggleBtn.style.color = '#111111';
        } else {
          toggleBtn.style.color = '#FFFFFF';
        }
      }

      if (isLightSection) {
        headerClone2.style.background = '#F6F5F2';
        const logoSubs = headerClone2.querySelectorAll('[class*="logoCompany"], [class*="logoPrecision"]');
        logoSubs.forEach(el => el.style.color = '#111111');
        const logoImgs = headerClone2.querySelectorAll('[class*="logoImg"]');
        logoImgs.forEach(el => el.style.filter = 'brightness(0)');
        const logoDividers = headerClone2.querySelectorAll('[class*="logoDivider"]');
        logoDividers.forEach(el => el.style.backgroundColor = 'rgba(0, 0, 0, 0.18)');
      } else {
        headerClone2.style.background = 'transparent';
        const logoImgs = headerClone2.querySelectorAll('[class*="logoImg"]');
        logoImgs.forEach(el => el.style.filter = 'brightness(0) invert(1)');
      }

      headerClone2.style.position = 'absolute';
      headerClone2.style.top = '0';
      headerClone2.style.left = '0';
      headerClone2.style.width = '100%';
      headerClone2.style.zIndex = '10';
      headerClone2.style.pointerEvents = 'none';
      incoming.appendChild(headerClone2);
    }

    const sectionClone = target.cloneNode(true);
    sectionClone.style.position = 'relative';
    sectionClone.style.width = '100%';
    sectionClone.style.minHeight = '100vh';
    sectionClone.style.paddingTop = 'calc(var(--header-height, 70px) + 0.5rem)';
    sectionClone.style.pointerEvents = 'none';
    // Strip duplicate IDs to avoid DOM conflicts
    sectionClone.removeAttribute('id');
    sectionClone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

    // Ensure all elements in sectionClone are rendered fully visible and settled
    sectionClone.querySelectorAll('*').forEach(el => {
      if (el.style.opacity === '0') el.style.opacity = '1';
      if (el.style.visibility === 'hidden') el.style.visibility = 'visible';
      if (el.style.transform && (el.style.transform.includes('translate') || el.style.transform.includes('matrix'))) {
        el.style.transform = 'none';
      }
    });

    // If section has videos, ensure they play
    sectionClone.querySelectorAll('video').forEach(v => {
      v.muted = true;
      v.play().catch(() => {});
    });

    incoming.appendChild(sectionClone);

    container.appendChild(incoming);
    container.appendChild(outgoing);
    document.body.appendChild(container);

    // Close real background menu immediately so it does not stay open or transition behind the container
    if (closeMenu) closeMenu();

    // 7. Calculate real target scroll position
    let targetTop = 0;
    if (href !== '#home') {
      const rect = target.getBoundingClientRect();
      const style = window.getComputedStyle(target);
      const smt = parseFloat(style.scrollMarginTop);
      const offset = (!isNaN(smt) && smt > 0) ? smt : 0;
      targetTop = Math.max(0, rect.top + window.scrollY - offset);
    }

    // 8. Execute Two-Layer Physical Handoff Animation
    this.transitionState = 'animating';
    gsap.set(outgoing, { yPercent: 0, force3D: true });
    gsap.set(incoming, { yPercent: 100, force3D: true });

    const tl = gsap.timeline({
      onComplete: () => {
        // 1. Instant jump real scroll position
        window.scrollTo(0, targetTop);
        // 2. Remove transition DOM
        if (container.parentNode) {
          container.parentNode.removeChild(container);
        }
        // 3. Restore pointer events & state
        document.body.style.pointerEvents = '';
        this.isTransitioning = false;
        this.transitionState = 'idle';
        this.activeTimeline = null;
        if (typeof window !== 'undefined') {
          window.__navTransitionTimeline = null;
        }
        if (onComplete) onComplete();
      }
    });

    this.activeTimeline = tl;
    if (typeof window !== 'undefined') {
      window.__navTransitionTimeline = tl;
    }

    // Fast, physical, smooth power4.inOut handoff: 0.62s
    tl.fromTo(outgoing, {
      yPercent: 0
    }, {
      yPercent: -100,
      duration: 0.62,
      ease: 'power4.inOut'
    }, 0);

    tl.fromTo(incoming, {
      yPercent: 100
    }, {
      yPercent: 0,
      duration: 0.62,
      ease: 'power4.inOut'
    }, 0);

    return true;
  }
}

export const navigationTransition = new NavigationTransitionController();
export default navigationTransition;
