"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The three pieces of the logo, put together once when they first scroll into view.
 * It never reacts to scroll position after that and never holds the page: the finished mark is what the
 * server renders, so it is also what people see without JavaScript or with reduced motion.
 */
export function AssembleMark({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [apart, setApart] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const wait = requestAnimationFrame(() => setApart(true));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setApart(false);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(wait);
      io.disconnect();
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 48 48" aria-hidden="true" data-apart={apart} className={`assemble ${className}`}>
      <path fill="var(--color-brand)" d="M0 48V16A16 16 0 0 1 16 0V48Z" />
      <path fill="var(--color-brand)" d="M20 0H48A16 16 0 0 1 32 16H20Z" />
      <path fill="var(--color-accent)" d="M20 20H40A14 14 0 0 1 26 34H20Z" />
    </svg>
  );
}
