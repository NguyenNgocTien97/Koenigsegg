import { useEffect } from 'react';

/**
 * Custom Hook: useScrollReveal
 * Automatically observes elements with the class 'reveal-on-scroll'
 * Toggles 'is-visible' on intersect and removes it on exit so animations re-trigger on scroll.
 */
export function useScrollReveal(dependency) {
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.12,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.reveal-on-scroll');

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [dependency]);
}
