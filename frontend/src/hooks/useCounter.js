// ============================================================
// CEYLON TOURS — useCounter Hook
// Animates a number from 0 to target when element is visible
// ============================================================

import { useEffect, useState } from 'react';

/**
 * @param {number} target - The number to count up to
 * @param {boolean} isVisible - Whether the counter is visible
 * @param {number} duration - Animation duration in ms
 * @returns {number} current value
 */
export function useCounter(target, isVisible, duration = 1800) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, isVisible, duration]);

  return count;
}