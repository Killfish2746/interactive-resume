"use client";

import { useEffect, useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { profile, roles, stats, about } from "@/data/site";

/** تایپ‌رایتر حرفه‌ها */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const speed = del ? 35 : 75;
    const timer = setTimeout(() => {
      if (!del) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDel(true), 1600);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((v) => (v + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, del, i, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" data-theme-section="home" className="section">
      <div className="w-full max-w-6xl mx-auto px-6">
        <div className="text-center">
          {/* عکس پروفایل */}
          <div className="mx-auto w-32 h-32 md:w-40 md:h-40 mb-7 relative">
            <div
              className="absolute -inset-1.5 rounded-full opacity-60"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent), transparent 70%)",
                filter: "blur(6px)",
              }}
              aria-hidden="true"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/secondimage.jpg"
              alt={profile.name}
              className="relative w-full h-full object-cover rounded-full"
              style={{
                border: "3px solid var(--accent)",
                objectPosition: "50% 28%",
              }}
            />
          </div>
          <div
            className="kicker justify-center"
            style={{ color: "var(--accent)" }}
          >
            <span>{profile.nameEn}</span>
            <span>·</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <MapPin size={13} /> {profile.location}
            </span>
          </div>

          <h1 className="mt-5 text-5xl md:text-7xl font-black">
            سلام، من <span className="hero-glow">{profile.name}</span> هستم
          </h1>

          <p
            className="mt-6 text-xl md:text-2xl font-bold min-h-9"
            style={{ color: "var(--accent)" }}
            dir="rtl"
          >
            {typed}
            <span className="caret" aria-hidden="true" />
          </p>

          <p
            className="mt-5 max-w-3xl mx-auto leading-8 text-sm md:text-base"
            style={{ color: "var(--muted)" }}
          >
            {about[0]}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#portfolio" className="btn btn-primary">
              مشاهده نمونه‌کارها
            </a>
            <a href="#contact" className="btn">
              ارتباط با من
            </a>
          </div>
        </div>

        {/* آمار */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <div key={s.label} className="card card-hover p-5 text-center">
              <div
                className="text-3xl font-black"
                style={{ color: "var(--accent)" }}
              >
                {s.value}
              </div>
              <div
                className="mt-2 text-xs md:text-sm"
                style={{ color: "var(--muted)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* راهنمای اسکرول */}
        <div className="mt-14 flex flex-col items-center gap-2" style={{ color: "var(--muted)" }}>
          <span className="text-xs">
            اسکرول کن — با هر حوزه، کل تم سایت عوض می‌شود
          </span>
          <div className="mouse" aria-hidden="true" />
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
