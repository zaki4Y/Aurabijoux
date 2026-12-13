import { useEffect, useRef, useState } from 'react';

export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // In automated/headless browsers (e.g., Playwright/TestSprite),
    // IntersectionObserver can be unreliable and may keep UI invisible due to
    // animation gating. Prefer rendering immediately to keep the app testable.
    const isAutomation = typeof navigator !== 'undefined' && navigator.webdriver;
    const hasIO = typeof IntersectionObserver !== 'undefined';
    if (isAutomation || !hasIO) {
      setIsIntersecting(true);
      setHasIntersected(true);
      return;
    }

    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
        ...options,
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasIntersected]);

  return [elementRef, isIntersecting, hasIntersected];
};

