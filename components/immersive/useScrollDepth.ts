'use client';
import { useEffect, useRef } from 'react';

// Transform-only motion; no scroll interception or React state updates per frame.
export function useScrollDepth() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame = 0;
    function paint() {
      frame = 0;
      if (!element || !visible || motion.matches || document.hidden) return;
      const rect = element.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight / 2 + rect.height / 2)));
      element.style.setProperty('--scroll-turn', (progress * 9).toFixed(2) + 'deg');
      element.style.setProperty('--scroll-rise', (progress * 9).toFixed(2) + 'px');
    }
    function schedule() {
      if (!frame && visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function preference() {
      if (motion.matches) {
        element?.style.removeProperty('--scroll-turn');
        element?.style.removeProperty('--scroll-rise');
      } else schedule();
    }
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    observer.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', preference);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', preference);
      element.style.removeProperty('--scroll-turn');
      element.style.removeProperty('--scroll-rise');
    };
  }, []);
  return ref;
}
