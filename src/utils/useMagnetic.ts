import { useEffect, useRef } from 'react';

export function useMagnetic<T extends HTMLElement>(strength = 0.18) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      const clampedX = Math.max(-7, Math.min(7, dx));
      const clampedY = Math.max(-7, Math.min(7, dy));
      el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
    };

    const onMouseLeave = () => {
      el.style.transform = '';
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);

    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseleave', onMouseLeave);
      el.style.transform = '';
    };
  }, [strength]);

  return ref;
}
