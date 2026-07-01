'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProductGSAPAnimations() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // 4 – STAGGER TEXT: hero title spans, subtitle, description
    const heroTl = gsap.timeline({ delay: 0.1 });
    heroTl
      .from('#prod-hero-title span', { y: 30, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
      .from('#prod-hero-subtitle', { y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .from('#prod-hero-desc', { y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .from('#prod-btn-book-demo', { y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.2');

    // 3 – FLOATING DASHBOARD: globe
    gsap.to('#prod-globe', { y: -8, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true });

    // 2 – BUTTON HOVER: CTA buttons
    document.querySelectorAll<HTMLElement>('.gsap-btn').forEach((btn) => {
      const onEnter = () => gsap.to(btn, { scale: 1.05, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' });
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { btn.removeEventListener('mouseenter', onEnter); btn.removeEventListener('mouseleave', onLeave); });
    });

    // 1 – CARD HOVER: stat cards
    document.querySelectorAll<HTMLElement>('.gsap-stat-card').forEach((card) => {
      const onEnter = () => gsap.to(card, { y: -10, scale: 1.02, boxShadow: '0px 16px 32px 0px rgba(0,0,0,0.18)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(card, { y: 0, scale: 1, boxShadow: 'none', duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    // 1 – CARD HOVER: ROI / Cost / Leads mini cards
    document.querySelectorAll<HTMLElement>('.gsap-prod-card').forEach((card) => {
      const onEnter = () => gsap.to(card, { y: -12, scale: 1.02, boxShadow: '0px 16px 32px rgba(0,0,0,0.20)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(card, { y: 0, scale: 1, boxShadow: '0 4px 4px rgba(0,0,0,.25)', duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    // 5 – ICON HOVER: small icon boxes
    document.querySelectorAll<HTMLElement>('.gsap-prod-icon').forEach((icon) => {
      const onEnter = () => gsap.to(icon, { scale: 1.15, rotation: 5, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(icon, { scale: 1, rotation: 0, duration: 0.2, ease: 'power2.out' });
      icon.addEventListener('mouseenter', onEnter);
      icon.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { icon.removeEventListener('mouseenter', onEnter); icon.removeEventListener('mouseleave', onLeave); });
    });

    // CTA glow pulse
    gsap.to('#prod-btn-book-demo', {
      boxShadow: '0px 0px 32px 6px #32d851',
      duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true,
    });

    // 3 – FLOATING DASHBOARD: section images (float + scroll entrance)
    document.querySelectorAll<HTMLElement>('.gsap-section-img').forEach((img, i) => {
      gsap.from(img, {
        scrollTrigger: { trigger: img, start: 'top 85%', toggleActions: 'play none none none' },
        y: 40, duration: 0.8, ease: 'power3.out', delay: i * 0.05,
      });
      gsap.to(img, {
        y: -12, duration: 3 + i * 0.3, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.4,
      });
    });

    // 4 – STAGGER TEXT: section headings scroll entrance
    document.querySelectorAll<HTMLElement>('.-translate-y-1\\/2').forEach((el) => {
      if (!el.closest('[class*="top-[2"]') && !el.closest('[class*="top-[3"]') &&
          !el.closest('[class*="top-[4"]') && !el.closest('[class*="top-[5"]') &&
          !el.closest('[class*="top-[6"]') && !el.closest('[class*="top-[7"]') &&
          !el.closest('[class*="top-[8"]') && !el.closest('[class*="top-[9"]')) return;
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
        y: 30, duration: 0.7, ease: 'power3.out',
      });
    });

    // 9 – DOT ANIMATION: decorative dots (targeted by Ellipse image src)
    document.querySelectorAll<HTMLImageElement>(
      'img[src*="3401b669"], img[src*="d2b2c894"]'
    ).forEach((img, i) => {
      const dot = img.closest('.absolute.flex') as HTMLElement | null;
      if (!dot) return;
      gsap.to(dot, { y: -8, duration: 2 + i * 0.15, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.1 });
    });

    // 11 – LOGO ENTRANCE: partner logos stagger on scroll
    const logos = Array.from(document.querySelectorAll<HTMLElement>('.gsap-prod-logo'));
    if (logos.length) {
      gsap.from(logos, {
        scrollTrigger: { trigger: logos[0], start: 'top 85%', toggleActions: 'play none none none' },
        y: 20, duration: 0.5, stagger: 0.1, ease: 'power3.out',
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
