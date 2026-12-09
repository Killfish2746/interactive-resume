"use client";

import { useEffect, useRef, useState } from "react";

/** نوار مهارت — وقتی وارد صفحه شود، پر می‌شود */
export default function SkillBar({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="skillbar" ref={ref}>
      <div className="skillbar-label">
        <span>{label}</span>
        <span style={{ color: "var(--accent)" }}>{value}٪</span>
      </div>
      <div className="skillbar-track">
        <div
          className="skillbar-fill"
          style={{ width: shown ? `${value}%` : 0 }}
        />
      </div>
    </div>
  );
}
