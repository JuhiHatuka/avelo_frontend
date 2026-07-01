'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function animateCounter(
  el: HTMLElement,
  target: number,
  format: (v: number) => string,
  triggerEl: Element,
) {
  const obj = { val: 0 };
  gsap.to(obj, {
    scrollTrigger: { trigger: triggerEl, start: 'top 80%', toggleActions: 'play none none none' },
    val: target,
    duration: 1.4,
    ease: 'power3.out',
    onUpdate() { el.textContent = format(obj.val); },
  });
}

export default function GSAPAnimations() {
  useEffect(() => {
    // ─── Hero stagger ────────────────────────────────────────────────
    const heroTl = gsap.timeline({ delay: 0.1 });
    heroTl
      .from('#hero-title p', { y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out' })
      .from('#hero-body', { y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .from(['#btn-book-demo', '#btn-request-quote'], { y: 20, duration: 0.6, stagger: 0.15, ease: 'power3.out' }, '-=0.3')
      .from('#hero-divider', { scaleX: 0, duration: 0.6, ease: 'power2.out', transformOrigin: 'left center' }, '-=0.2')
      .from('#hero-trusted', { y: 16, duration: 0.5, ease: 'power2.out' }, '-=0.1')
      .from('.gsap-hero-logo', { y: 24, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '-=0.2');

    const cleanups: Array<() => void> = [];

    // ─── Button hover: scale 1.05 ────────────────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-btn').forEach((btn) => {
      const onEnter = () => gsap.to(btn, { scale: 1.05, duration: 0.25, ease: 'power2.out' });
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' });
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { btn.removeEventListener('mouseenter', onEnter); btn.removeEventListener('mouseleave', onLeave); });
    });

    // ─── AI card hover: y -10, scale 1.02 ───────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-ai-card').forEach((card) => {
      const inner = card.querySelector<HTMLElement>('[class*="rounded-[40px]"]');
      if (!inner) return;
      const origShadow = getComputedStyle(inner).boxShadow;
      const onEnter = () => gsap.to(inner, { y: -10, scale: 1.02, boxShadow: '0px 16px 32px 0px rgba(0,0,0,0.18)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(inner, { y: 0, scale: 1, boxShadow: origShadow, duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    // ─── Integration logo card hover: y -6, scale 1.04 ──────────────
    document.querySelectorAll<HTMLElement>('.gsap-int-card').forEach((card) => {
      const inner = card.querySelector<HTMLElement>('[class*="bg-white"]');
      if (!inner) return;
      const origShadow = getComputedStyle(inner).boxShadow;
      const onEnter = () => gsap.to(inner, { y: -6, scale: 1.04, boxShadow: '0px 10px 24px 0px rgba(0,0,0,0.18)', duration: 0.25, ease: 'power2.out' });
      const onLeave = () => gsap.to(inner, { y: 0, scale: 1, boxShadow: origShadow, duration: 0.25, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    // ─── Scroll-triggered section entrances ─────────────────────────
    const makeReveal = (trigger: string, targets: string | string[]) => {
      gsap.from(targets, {
        scrollTrigger: { trigger, start: 'top 82%', toggleActions: 'play none none none' },
        y: 20, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      });
    };
    makeReveal('#gsap-omnichannel', ['#gsap-omni-title', '#gsap-omni-body', '#btn-learn-integration']);
    makeReveal('.gsap-ai-section', '.gsap-ai-card');
    makeReveal('.gsap-marketing-heading', '.gsap-marketing-heading');
    makeReveal('.gsap-integrations', '.gsap-integrations > *');
    makeReveal('.gsap-features', '.gsap-feature-card');
    makeReveal('#gsap-footer', '#gsap-footer > *');

    // ─── Animated dots: continuous float ────────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-dot').forEach((dot, i) => {
      gsap.to(dot, { y: -10, duration: 2 + i * 0.15, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.2 });
    });

    // ─── Performance meter (FeaturesSection): 0 → 80% ───────────────
    const perfTrack = document.getElementById('gsap-perf-track');
    if (perfTrack) {
      const fill = document.createElement('div');
      fill.style.cssText = 'position:absolute;left:0;top:0;height:100%;width:0%;background:linear-gradient(to right,#1f784d,#32d851);border-radius:12px;pointer-events:none;';
      perfTrack.style.position = 'relative';
      perfTrack.appendChild(fill);
      gsap.to(fill, {
        scrollTrigger: { trigger: perfTrack, start: 'top 80%', toggleActions: 'play none none none' },
        width: '80%', duration: 1.2, ease: 'power3.out',
      });
    }

    // ─── CSAT progress fill (MarketingSection) ───────────────────────
    const csatFill = document.getElementById('gsap-csat-fill');
    if (csatFill) {
      gsap.to(csatFill, {
        scrollTrigger: { trigger: csatFill, start: 'top 85%', toggleActions: 'play none none none' },
        width: '172.497px', duration: 1.2, ease: 'power3.out',
      });
    }

    // ─── FeaturesSection stat counters ───────────────────────────────
    const f60 = document.getElementById('gsap-stat-60');
    if (f60) animateCounter(f60, 60, (v) => `${Math.round(v)}%`, f60);
    const f54 = document.getElementById('gsap-stat-54');
    if (f54) animateCounter(f54, 5.4, (v) => v.toFixed(1), f54);
    const f92 = document.getElementById('gsap-stat-92');
    if (f92) animateCounter(f92, 92, (v) => `${Math.round(v)}`, f92);
    const f4291 = document.getElementById('gsap-stat-4291');
    if (f4291) animateCounter(f4291, 4291, (v) => Math.round(v).toLocaleString(), f4291);
    const f128k = document.getElementById('gsap-stat-128k');
    if (f128k) animateCounter(f128k, 128, (v) => `${Math.round(v)}k`, f128k);
    const f96 = document.getElementById('gsap-stat-96');
    if (f96) animateCounter(f96, 96, (v) => `${Math.round(v)}`, f96);
    const f24 = document.getElementById('gsap-stat-24');
    if (f24) animateCounter(f24, 24, (v) => `+${Math.round(v)}%`, f24);

    // ─── MarketingSection stat counters ──────────────────────────────
    const mktCounters: Array<[string, number, (v: number) => string]> = [
      ['gsap-mkt-98a',   98,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-3xa',    3,  (v) => `${Math.round(v)}X`],
      ['gsap-mkt-45a',   45,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-98b',   98,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-3xb',    3,  (v) => `${Math.round(v)}X`],
      ['gsap-mkt-45b',   45,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-30',    30,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-3xc',    3,  (v) => `${Math.round(v)}X`],
      ['gsap-mkt-20',    20,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-csat', 4.9,  (v) => v.toFixed(1)],
      ['gsap-mkt-40a',   40,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-80',    80,  (v) => `${Math.round(v)}%`],
      ['gsap-mkt-40b',   40,  (v) => `${Math.round(v)}%`],
    ];
    mktCounters.forEach(([id, target, fmt]) => {
      const el = document.getElementById(id);
      if (el) animateCounter(el, target, fmt, el);
    });

    // ─── Continuous CTA glow pulse ───────────────────────────────────
    gsap.to('#btn-book-demo', {
      boxShadow: '0px 0px 32px 6px #32d851',
      duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true,
    });

    // ─── Logo conveyor belt ──────────────────────────────────────────
    const track = document.getElementById('logo-marquee-track');
    if (track) {
      const half = track.scrollWidth / 2;
      const marqueeTween = gsap.to(track, { x: -half, duration: 25, ease: 'none', repeat: -1 });
      const wrap = document.getElementById('logo-marquee-wrap');
      if (wrap) {
        const pause = () => marqueeTween.pause();
        const resume = () => marqueeTween.play();
        wrap.addEventListener('mouseenter', pause);
        wrap.addEventListener('mouseleave', resume);
        cleanups.push(() => {
          wrap.removeEventListener('mouseenter', pause);
          wrap.removeEventListener('mouseleave', resume);
        });
      }
    }

    // ─── Meta ecosystem orbit: icons + lines revolve, Avelo fixed ───
    const orbitDuration = 25;
    gsap.to('#meta-orbit-wrapper', {
      rotation: 360,
      duration: orbitDuration,
      ease: 'none',
      repeat: -1,
      transformOrigin: '961px 1598px',
    });
    gsap.to('.meta-orbit-icon-inner', {
      rotation: -360,
      duration: orbitDuration,
      ease: 'none',
      repeat: -1,
      transformOrigin: '50% 50%',
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
