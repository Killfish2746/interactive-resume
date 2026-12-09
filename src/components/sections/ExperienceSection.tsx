"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, X, ZoomIn } from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { experience, certificates } from "@/data/site";

export default function ExperienceSection() {
  const [active, setActive] = useState<number | null>(null);
  const activeCert = active !== null ? certificates[active] : null;

  // قفل اسکرول هنگام باز بودن لایت‌باکس + بستن با Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeCert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeCert]);

  return (
    <section id="work" data-theme-section="work" className="section">
      <div className="watermark">CAREER</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="06 / WORK HISTORY"
          title="سوابق کاری"
          desc="مسیر من از برنامه‌نویسی دلفی تا زیرساخت و شبکه‌ی مقیاس کشوری."
        />

        <div className="mt-12 max-w-3xl">
          <div className="timeline">
            {experience.map((job, idx) => (
              <Reveal key={job.role} delay={idx * 120}>
                <div className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="card card-hover p-6">
                    <div
                      className="text-xs font-bold tracking-wide"
                      style={{ color: "var(--accent)" }}
                    >
                      {job.period}
                    </div>
                    <h3 className="mt-2 font-bold text-lg">{job.role}</h3>
                    <div
                      className="mt-1 text-sm font-medium"
                      style={{ color: "var(--accent-2)" }}
                    >
                      {job.company}
                    </div>
                    <p
                      className="mt-3 text-sm leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {job.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* مدارک */}
        <Reveal delay={150}>
          <div className="mt-14">
            <h3 className="font-bold mb-5 flex items-center gap-2">
              <BadgeCheck size={20} style={{ color: "var(--accent)" }} />
              مدارک کسب‌شده
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {certificates.map((c, i) => (
                <Reveal key={c.title} delay={(i % 4) * 80}>
                  {c.image ? (
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="card card-hover overflow-hidden w-full text-start"
                      aria-label={`نمایش ${c.title}`}
                    >
                      <span
                        className="relative block"
                        style={{ aspectRatio: "4 / 3" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={c.image}
                          alt={c.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <span
                          className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold"
                          style={{
                            background: "rgba(0,0,0,.55)",
                            color: "#fff",
                          }}
                        >
                          <ZoomIn size={11} />
                          بزرگ‌نمایی
                        </span>
                      </span>
                      <span className="block p-3">
                        <span className="block text-xs font-bold leading-5">
                          {c.title}
                        </span>
                        <span
                          className="block mt-1 text-[10px]"
                          style={{ color: "var(--muted)" }}
                        >
                          ({c.year})
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div
                      className="p-5 rounded-2xl text-center text-sm h-full flex items-center justify-center"
                      style={{
                        border: "2px dashed var(--card-border)",
                        color: "var(--muted)",
                      }}
                    >
                      <div>
                        {c.title}
                        {c.year && (
                          <span className="block mt-1 text-xs">({c.year})</span>
                        )}
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* لایت‌باکس مدرک */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,.85)" }}
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="بستن"
              className="absolute -top-12 right-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold"
              style={{ background: "rgba(255,255,255,.12)", color: "#fff" }}
            >
              <X size={14} />
              بستن
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeCert.image}
              alt={activeCert.title}
              className="w-full max-h-[78vh] object-contain rounded-xl"
              style={{ background: "#fff" }}
            />
            <div
              className="mt-3 text-center text-xs leading-6"
              style={{ color: "rgba(255,255,255,.85)" }}
              dir="rtl"
            >
              {activeCert.title} ({activeCert.year})
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
