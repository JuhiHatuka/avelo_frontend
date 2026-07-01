'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function IntegrationPageAnimations() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    requestAnimationFrame(() => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    });

    const cleanups: Array<() => void> = [];

    // ── HERO: staggered title + body reveal ────────────────────────
    gsap.timeline({ delay: 0.1 })
      .from('#int-title > *',   { y: 32, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
      .from('#int-right-body',  { y: 28, duration: 0.6, ease: 'power3.out' }, '-=0.4');

    // ── GLOBE: infinite float ──────────────────────────────────────
    gsap.to('#sp-globe', { y: -10, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true });

    // ── LOGO BOXES: staggered float (WA + brand) ──────────────────
    gsap.to('#int-wa-logo-box',    { y: -6, duration: 2.5, ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.to('#int-brand-logo-box', { y: -6, duration: 3,   ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.4 });

    // ── DEMO BUTTON: glow pulse ────────────────────────────────────
    gsap.to('#sp-btn-demo', {
      boxShadow: '0px 0px 36px 8px #32d851',
      duration: 1.4,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });

    // ── FEATURE CARDS: hover lift ──────────────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-int-feature-card').forEach((card) => {
      const onEnter = () =>
        gsap.to(card, { y: -12, scale: 1.025, duration: 0.3, ease: 'power2.out' });
      const onLeave = () =>
        gsap.to(card, { y: 0,  scale: 1,     duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    // ── FEATURE CARDS: scroll reveal ──────────────────────────────
    const featCards = Array.from(document.querySelectorAll<HTMLElement>('.gsap-int-feature-card'));
    if (featCards.length) {
      gsap.from(featCards, {
        scrollTrigger: { trigger: featCards[0], start: 'top 88%', toggleActions: 'play none none none' },
        y: 40, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      });
    }

    // ── DARK BENEFIT CARDS: scroll reveal + hover ─────────────────
    const darkCards = Array.from(document.querySelectorAll<HTMLElement>('.gsap-int-dark-card'));
    if (darkCards.length) {
      gsap.from(darkCards, {
        scrollTrigger: { trigger: darkCards[0], start: 'top 85%', toggleActions: 'play none none none' },
        y: 40, duration: 0.6, stagger: 0.15, ease: 'power3.out',
      });
    }
    darkCards.forEach((card) => {
      const onEnter = () =>
        gsap.to(card, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' });
      const onLeave = () =>
        gsap.to(card, { y: 0,  scale: 1,    duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    // ── STEP CARDS: scroll reveal + hover ─────────────────────────
    const stepCards = Array.from(document.querySelectorAll<HTMLElement>('.gsap-int-step'));
    if (stepCards.length) {
      gsap.from(stepCards, {
        scrollTrigger: { trigger: stepCards[0], start: 'top 85%', toggleActions: 'play none none none' },
        y: 40, duration: 0.6, stagger: 0.18, ease: 'power3.out',
      });
    }
    stepCards.forEach((card) => {
      const onEnter = () =>
        gsap.to(card, { y: -8, scale: 1.02, boxShadow: '0px 20px 40px rgba(0,0,0,0.25)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () =>
        gsap.to(card, { y: 0,  scale: 1,    boxShadow: 'none',                            duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    // ── BRAND LOGOS: staggered scroll reveal ──────────────────────
    const logos = Array.from(document.querySelectorAll<HTMLElement>('.gsap-sp-logo'));
    if (logos.length) {
      gsap.from(logos, {
        scrollTrigger: { trigger: logos[0], start: 'top 88%', toggleActions: 'play none none none' },
        y: 20, duration: 0.5, stagger: 0.1, ease: 'power3.out',
      });
    }

    // ── ICON BOXES: hover rotate + scale ──────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-int-icon-box').forEach((box) => {
      const onEnter = () =>
        gsap.to(box, { scale: 1.1, rotation: 4, duration: 0.25, ease: 'power2.out' });
      const onLeave = () =>
        gsap.to(box, { scale: 1,   rotation: 0, duration: 0.25, ease: 'power2.out' });
      box.addEventListener('mouseenter', onEnter);
      box.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        box.removeEventListener('mouseenter', onEnter);
        box.removeEventListener('mouseleave', onLeave);
      });
    });

    // ── SECTION HEADINGS: scroll reveal ───────────────────────────
    ['#int-why-heading', '#int-transform-heading', '#int-how-heading'].forEach((sel) => {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          y: 28, duration: 0.7, ease: 'power3.out',
        });
      }
    });

    // ── STEP ARROWS: pulse forward ─────────────────────────────────
    document.querySelectorAll<HTMLElement>('.gsap-int-arrow').forEach((arrow, i) => {
      gsap.to(arrow, {
        x: 5,
        duration: 0.75,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.25,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
