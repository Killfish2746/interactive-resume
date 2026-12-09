"use client";

import { Layers, Server, Database, Palette } from "lucide-react";
import CodeWindow from "@/components/CodeWindow";
import SkillBar from "@/components/SkillBar";
import { Reveal, SectionHead } from "@/components/Reveal";
import { webSkills } from "@/data/site";

const features = [
  {
    Icon: Layers,
    title: "فرانت‌اند",
    desc: "HTML، CSS، JavaScript و فریم‌ورک‌های UI — ساخت رابط‌های تمیز و واکنش‌گرا",
  },
  {
    Icon: Server,
    title: "بک‌اند",
    desc: "PHP و SQL — توسعه‌ی منطق سمت سرور و API",
  },
  {
    Icon: Database,
    title: "دیتابیس",
    desc: "طراحی و کار با پایگاه داده‌ی رابطه‌ای",
  },
  {
    Icon: Palette,
    title: "وردپرس",
    desc: "راه‌اندازی و شخصی‌سازی سایت با وردپرس",
  },
];

export default function WebSection() {
  return (
    <section id="web" data-theme-section="web" className="section">
      <div className="watermark">FULL-STACK</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="01 / WEB DEVELOPMENT"
          title="توسعه وب فول‌استک"
          desc="از طراحی رابط کاربری تا منطق سمت سرور و دیتابیس؛ همه‌ی لایه‌های یک محصول وب."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <CodeWindow variant="vscode" title="components/portfolio-card.tsx">
              <span className="tok-c">{`// `}</span><bdi><span className="tok-c">{`کامپوننت کارت نمونه‌کار`}</span></bdi><span className="tok-c">{` — React + TypeScript`}</span>
              {"\n"}
              <span className="tok-k">import</span> {"{ Layers }"} <span className="tok-k">from</span> <span className="tok-s">"lucide-react"</span>;
              {"\n\n"}
              <span className="tok-k">export default function</span> <span className="tok-f">PortfolioCard</span>({"{"} <span className="tok-t">title</span>, <span className="tok-t">tags</span> {"}"}) {"{"}
              {"\n  "}
              <span className="tok-k">return</span> (
              {"\n    "}
              &lt;<span className="tok-t">article</span> <span className="tok-k">className</span>=<span className="tok-s">"card card-hover"</span>&gt;
              {"\n      "}
              &lt;<span className="tok-t">h3</span>&gt;{"{title}"}&lt;/<span className="tok-t">h3</span>&gt;
              {"\n      "}
              {"{tags.map"}((<span className="tok-t">t</span>) =&gt; &lt;<span className="tok-t">span</span> <span className="tok-k">key</span>={"{t}"} <span className="tok-k">className</span>=<span className="tok-s">"chip"</span>&gt;{"{t}"}&lt;/<span className="tok-t">span</span>&gt;){"}"}
              {"\n    "}
              &lt;/<span className="tok-t">article</span>&gt;
              {"\n  "}
              );
              {"\n"}
              {"}"}
            </CodeWindow>
          </Reveal>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {features.map(({ Icon, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 90}>
                  <div className="card card-hover p-5 h-full">
                    <Icon size={22} style={{ color: "var(--accent)" }} />
                    <h3 className="mt-3 font-bold">{title}</h3>
                    <p
                      className="mt-2 text-xs leading-6"
                      style={{ color: "var(--muted)" }}
                    >
                      {desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-12 card p-6 md:p-8">
            <h3 className="font-bold mb-5">سطح مهارت‌ها</h3>
            <div className="grid md:grid-cols-2 gap-x-10">
              {webSkills.map((s) => (
                <SkillBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
