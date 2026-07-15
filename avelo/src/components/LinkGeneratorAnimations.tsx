'use client';
import { useEffect } from 'react';
import gsap from 'gsap';

export default function LinkGeneratorAnimations() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    gsap.timeline({ delay: 0.1 })
      .from('#lg-hero-title', { y: 30, duration: 0.7, ease: 'power3.out' })
      .from('#lg-hero-subtitle', { y: 30, duration: 0.6, ease: 'power3.out' }, '-=0.4');

    document.querySelectorAll<HTMLElement>('.gsap-lg-btn').forEach((btn) => {
      const onEnter = () => gsap.to(btn, { scale: 1.03, duration: 0.2, ease: 'power2.out' });
      const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' });
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => { btn.removeEventListener('mouseenter', onEnter); btn.removeEventListener('mouseleave', onLeave); });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
