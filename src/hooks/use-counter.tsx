import { useEffect, useRef, useState, useCallback } from 'react';

interface UseCounterOptions {
  target: string;
  duration?: number;
}

export const useCounter = ({ target, duration = 2000 }: UseCounterOptions) => {
  const [count, setCount] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const animateCount = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const match = target.match(/^([\d,]+)(.*)/);
    if (!match) {
      setCount(target);
      return;
    }

    const numericValue = parseInt(match[1].replace(/,/g, ''), 10);
    const suffix = match[2];

    if (isNaN(numericValue)) {
      setCount(target);
      return;
    }

    const startTime = Date.now();
    const endTime = startTime + duration;

    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(easeOutQuart * numericValue);

      const formattedValue = match[1].includes(',')
        ? currentValue.toLocaleString()
        : currentValue.toString();

      setCount(formattedValue + suffix);

      if (now < endTime) {
        rafRef.current = requestAnimationFrame(updateCount);
      } else {
        setCount(target);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(updateCount);
  }, [target, duration]);

  useEffect(() => {
    if (hasAnimated) {
      setCount(target);
    }
  }, [target, hasAnimated]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCount();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [hasAnimated, animateCount]);

  return { count, ref: elementRef };
};
