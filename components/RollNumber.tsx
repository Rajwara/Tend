"use client";

import { useEffect, useRef, useState } from "react";

/** Digits that roll up to their value when scrolled into view. */
export function RollNumber({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !("IntersectionObserver" in window) || reduce) {
      setGo(true);
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    const o = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) {
        t = setTimeout(() => setGo(true), 200);
        o.disconnect();
      }
    });
    o.observe(el);
    return () => {
      o.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <b ref={ref} aria-label={value}>
      {value.split("").map((c, i) =>
        /\d/.test(c) ? (
          <span className="roll" data-v={c} key={i}>
            <span style={go ? { transform: `translateY(-${+c * 10}%)` } : undefined}>
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i}>{c}</span>
        )
      )}
    </b>
  );
}
