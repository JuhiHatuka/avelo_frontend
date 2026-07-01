'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturePageAnimations() {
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

    gsap.timeline({ delay: 0.1 })
      .from('#sp-hero-title > *', { y: 30, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
      .from(['#sp-subtitle', '#sp-right-body'], { y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.4');

    gsap.to('#sp-globe', { y: -8, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.to('#sp-feature-img', { y: -8, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.5 });
    gsap.to('#sp-feature-img-2', { y: -8, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.8 });

    document.querySelectorAll<HTMLElement>('.gsap-sp-card').forEach((card) => {
      const orig = card.style.boxShadow;
      const onEnter = () => gsap.to(card, { y: -12, scale: 1.02, boxShadow: '0px 16px 32px rgba(0,0,0,0.20)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(card, { y: 0, scale: 1, boxShadow: orig, duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    document.querySelectorAll<HTMLElement>('.gsap-stat-card').forEach((card) => {
      const onEnter = () => gsap.to(card, { y: -10, scale: 1.02, boxShadow: '0px 16px 32px rgba(0,0,0,0.18)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(card, { y: 0, scale: 1, boxShadow: 'none', duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    document.querySelectorAll<HTMLElement>('.gsap-sp-icon').forEach((icon) => {
      const onEnter = () => gsap.to(icon, { scale: 1.15, rotation: 5, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(icon, { scale: 1, rotation: 0, duration: 0.2, ease: 'power2.out' });
      icon.addEventListener('mouseenter', onEnter);
      icon.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { icon.removeEventListener('mouseenter', onEnter); icon.removeEventListener('mouseleave', onLeave); });
    });

    document.querySelectorAll<HTMLElement>('.gsap-sp-btn').forEach((btn) => {
      const onEnter = () => gsap.to(btn, { scale: 1.05, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' });
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { btn.removeEventListener('mouseenter', onEnter); btn.removeEventListener('mouseleave', onLeave); });
    });

    gsap.to('#sp-btn-demo', { boxShadow: '0px 0px 32px 6px #32d851', duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true });

    document.querySelectorAll<HTMLElement>('.gsap-sp-dot').forEach((dot, i) => {
      gsap.to(dot, { y: -8, duration: 2 + i * 0.15, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.1 });
    });

    const logos = Array.from(document.querySelectorAll<HTMLElement>('.gsap-sp-logo'));
    if (logos.length) {
      gsap.from(logos, {
        scrollTrigger: { trigger: logos[0], start: 'top 85%', toggleActions: 'play none none none' },
        y: 20, duration: 0.5, stagger: 0.1, ease: 'power3.out',
      });
    }

    ['#sp-heading', '#sp-heading-2'].forEach((sel) => {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
          y: 30, duration: 0.7, ease: 'power3.out',
        });
      }
    });

    ['#sp-body', '#sp-body-2'].forEach((sel) => {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
          y: 30, duration: 0.7, ease: 'power3.out', delay: 0.15,
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
