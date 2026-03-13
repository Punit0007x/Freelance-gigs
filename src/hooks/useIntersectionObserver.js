import { useEffect, useRef } from "react";

/**
 * Custom hook for triggering animations when elements enter viewport
 * Usage: const ref = useIntersectionObserver(); <div ref={ref} className="animate-on-scroll">...</div>
 */
export function useIntersectionObserver(options = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
      ...options,
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-scroll-in");
        observer.unobserve(entry.target);
      }
    }, observerOptions);

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [options]);

  return elementRef;
}
