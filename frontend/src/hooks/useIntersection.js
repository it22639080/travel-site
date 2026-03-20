// ============================================================
// CEYLON TOURS — useIntersectionObserver Hook
// Triggers reveal animations when elements enter the viewport
// ============================================================

import { useEffect, useRef, useState } from 'react';

/**
 * @param {Object} options - IntersectionObserver options
 * @returns {{ ref, isVisible }}
 */
export function useIntersection(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(el); // fire once
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px', ...options });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

/**
 * Observe multiple children and stagger their reveals
 * @returns { containerRef }
 */
export function useStaggerReveal(selector = '.stagger-item') {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(selector);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [selector]);

  return { containerRef };
}