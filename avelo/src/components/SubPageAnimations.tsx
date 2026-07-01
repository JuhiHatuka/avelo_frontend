'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SubPageAnimations() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // 4 – STAGGER TEXT: hero title children → subtitle → right body
    gsap.timeline({ delay: 0.1 })
      .from('#sp-hero-title > *', { y: 30, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
      .from(['#sp-subtitle', '#sp-right-body'], { y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.4');

    // 3 – FLOATING DASHBOARD: globe
    gsap.to('#sp-globe', { y: -8, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true });

    // 3 – FLOATING DASHBOARD: feature screenshot
    gsap.to('#sp-feature-img', { y: -8, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 0.5 });

    // 1 – CARD HOVER: ROI / Cost / Leads cards
    document.querySelectorAll<HTMLElement>('.gsap-sp-card').forEach((card) => {
      const orig = card.style.boxShadow;
      const onEnter = () => gsap.to(card, { y: -12, scale: 1.02, boxShadow: '0px 16px 32px rgba(0,0,0,0.20)', duration: 0.3, ease: 'power2.out' });
      const onLeave = () => gsap.to(card, { y: 0, scale: 1, boxShadow: orig, duration: 0.3, ease: 'power2.out' });
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { card.removeEventListener('mouseenter', onEnter); card.removeEventListener('mouseleave', onLeave); });
    });

    // 5 – ICON HOVER: icon boxes
    document.querySelectorAll<HTMLElement>('.gsap-sp-icon').forEach((icon) => {
      const onEnter = () => gsap.to(icon, { scale: 1.15, rotation: 5, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(icon, { scale: 1, rotation: 0, duration: 0.2, ease: 'power2.out' });
      icon.addEventListener('mouseenter', onEnter);
      icon.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { icon.removeEventListener('mouseenter', onEnter); icon.removeEventListener('mouseleave', onLeave); });
    });

    // 2 – BUTTON HOVER: CTA buttons
    document.querySelectorAll<HTMLElement>('.gsap-sp-btn').forEach((btn) => {
      const onEnter = () => gsap.to(btn, { scale: 1.05, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' });
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { btn.removeEventListener('mouseenter', onEnter); btn.removeEventListener('mouseleave', onLeave); });
    });

    // CTA glow pulse — Book a Demo
    gsap.to('#sp-btn-demo', { boxShadow: '0px 0px 32px 6px #32d851', duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true });

    // 9 – DOT ANIMATION: decorative dots float with stagger
    document.querySelectorAll<HTMLElement>('.gsap-sp-dot').forEach((dot, i) => {
      gsap.to(dot, { y: -8, duration: 2 + i * 0.15, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.1 });
    });

    // 11 – LOGO ENTRANCE: partner logos stagger on scroll
    const logos = Array.from(document.querySelectorAll<HTMLElement>('.gsap-sp-logo'));
    if (logos.length) {
      gsap.from(logos, {
        scrollTrigger: { trigger: logos[0], start: 'top 85%', toggleActions: 'play none none none' },
        y: 20, duration: 0.5, stagger: 0.1, ease: 'power3.out',
      });
    }

    // 4 – STAGGER TEXT: section heading + body on scroll
    const heading = document.getElementById('sp-heading');
    if (heading) {
      gsap.from(heading, {
        scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none none' },
        y: 30, duration: 0.7, ease: 'power3.out',
      });
    }
    const body = document.getElementById('sp-body');
    if (body) {
      gsap.from(body, {
        scrollTrigger: { trigger: body, start: 'top 85%', toggleActions: 'play none none none' },
        y: 30, duration: 0.7, ease: 'power3.out', delay: 0.15,
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
