"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

/** ظاهر شدن نرم محتوا هنگام اسکرول */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inview, setInview] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInview(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${inview ? "inview" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** سرتیتر بخش‌ها */
export function SectionHead({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc?: string;
}) {
  return (
    <Reveal>
      <div className="kicker">
        <span>[</span>
        {kicker}
        <span>]</span>
      </div>
      <h2 className="mt-3 text-3xl md:text-4xl font-black">{title}</h2>
      {desc && (
        <p className="mt-3 max-w-2xl leading-8" style={{ color: "var(--muted)" }}>
          {desc}
        </p>
      )}
    </Reveal>
  );
}
