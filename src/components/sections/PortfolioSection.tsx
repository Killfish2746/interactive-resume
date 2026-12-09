"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Globe,
  Code2,
  Shield,
  Server,
  BookOpen,
  Terminal,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Plus,
} from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { projects, type ProjectIcon } from "@/data/projects";

const iconMap: Record<ProjectIcon, typeof Globe> = {
  globe: Globe,
  code: Code2,
  shield: Shield,
  server: Server,
  book: BookOpen,
  terminal: Terminal,
};

export default function PortfolioSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // ردیابی کارت فعلی هنگام اسکرول افقی
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const cards = el.querySelectorAll<HTMLElement>("[data-card]");
        const center = el.getBoundingClientRect().left + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((card, i) => {
          const r = card.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setIndex(best);
        ticking = false;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // ناوبری با دکمه‌ها — با scrollIntoView تا در RTL هم درست کار کند
  const goTo = useCallback((i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-card]");
    const clamped = Math.max(0, Math.min(i, cards.length - 1));
    cards[clamped]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  }, []);

  const total = projects.length; // شمارش کارت‌ها

  return (
    <section id="portfolio" data-theme-section="final" className="section">
      <div className="watermark">PORTFOLIO</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="07 / PORTFOLIO"
          title="نمونه‌کارها"
          desc="با اسکرول‌بار افقی بین پروژه‌ها حرکت کنید؛ روی عکس پروژه‌های زنده کلیک کنید تا وارد همان پروژه شوید. برای افزودن پروژه‌ی جدید، فقط یک آبجکت به فایل src/data/projects.ts اضافه کنید."
        />

        <Reveal>
          <div className="mt-10 flex items-center justify-between">
            <div
              className="text-xs font-bold"
              dir="ltr"
              style={{ color: "var(--muted)" }}
            >
              {total > 0 ? `${index + 1} / ${total}` : "—"}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => goTo(index - 1)}
                className="btn !p-2.5"
                aria-label="قبلی"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={() => goTo(index + 1)}
                className="btn !p-2.5"
                aria-label="بعدی"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>

          <div className="mt-4 hscroll" ref={scrollerRef}>
            {projects.map((p, i) => {
              const Icon = iconMap[p.icon] ?? Globe;
              return (
                <article key={i} data-card className="card card-hover overflow-hidden flex flex-col">
                  {p.image ? (
                    <div className="h-36 relative overflow-hidden group">
                      {p.live ? (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`مشاهده‌ی زنده‌ی ${p.title}`}
                          className="absolute inset-0 block"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image}
                            alt={p.title}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span
                            className="absolute inset-0 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{ background: "rgba(0,0,0,0.45)", color: "#fff" }}
                          >
                            <ExternalLink size={15} />
                            <span className="text-xs font-bold">مشاهده‌ی زنده</span>
                          </span>
                        </a>
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      )}
                      {p.year && (
                        <span
                          className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full z-10"
                          style={{ background: "rgba(0,0,0,0.45)", color: "#fff" }}
                        >
                          {p.year}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div
                      className="h-36 flex items-center justify-center relative"
                      style={{ background: p.gradient }}
                    >
                      <Icon size={44} style={{ color: "rgba(0,0,0,0.55)" }} />
                      {p.year && (
                        <span
                          className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full"
                          style={{ background: "rgba(0,0,0,0.35)", color: "#fff" }}
                        >
                          {p.year}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="p-5 flex flex-col grow">
                    <h3 className="font-bold">{p.title}</h3>
                    <p
                      className="mt-2 text-xs leading-6 grow"
                      style={{ color: "var(--muted)" }}
                    >
                      {p.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="chip !text-[10px] !px-2" dir="auto">
                          {t}
                        </span>
                      ))}
                    </div>
                    {(p.live || p.link) && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.live && (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary !py-2 !px-4 text-xs justify-center"
                          >
                            دموی آنلاین
                            <ExternalLink size={13} />
                          </a>
                        )}
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn ${p.live ? "!py-2 !px-4" : "btn-primary !py-2 !px-4"} text-xs justify-center`}
                          >
                            {p.live ? "کد در گیت‌هاب" : "مشاهده پروژه"}
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

            {/* کارت راهنمای افزودن پروژه */}
            <div
              className="rounded-2xl flex flex-col items-center justify-center gap-3 text-center p-6"
              style={{
                border: "2px dashed var(--card-border)",
                color: "var(--muted)",
              }}
            >
              <Plus size={30} style={{ color: "var(--accent)" }} />
              <div className="text-sm font-bold" style={{ color: "var(--fg)" }}>
                افزودن نمونه‌کار جدید
              </div>
              <p className="text-[11px] leading-6">
                فایل <code dir="ltr">src/data/projects.ts</code> را باز کنید و
                یک آبجکت با عنوان، توضیح، تگ‌ها و لینک اضافه کنید.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
