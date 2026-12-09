"use client";

import { Users, Clock, BookOpen } from "lucide-react";
import CodeWindow from "@/components/CodeWindow";
import { Reveal, SectionHead } from "@/components/Reveal";

const teaching = [
  {
    Icon: Users,
    title: "تدریس خصوصی و گروهی",
    desc: "آموزش برنامه‌نویسی از صفر تا ساخت پروژه‌ی واقعی",
  },
  {
    Icon: Clock,
    title: "از آذر ۱۴۰۴",
    desc: "شروع رسمی تدریس برنامه‌نویسی وب و پایتون",
  },
  {
    Icon: BookOpen,
    title: "مسیر عملی",
    desc: "تمرین‌محور؛ هر مبحث با یک پروژه‌ی کوچک جمع می‌شود",
  },
];

/** زبان‌ها و تکنولوژی‌هایی که تدریس می‌شوند */
const subjects = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "SQL",
  "Python",
];

export default function EducationSection() {
  return (
    <section id="edu" data-theme-section="edu" className="section">
      <div className="watermark">TEACHING</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="04 / EDUCATION"
          title="آموزش و تدریس"
          desc="دانستن را وقتی جاودانه می‌کنی که به دیگری یاد بدهی؛ از آذر ۱۴۰۴ برنامه‌نویسی را تدریس می‌کنم."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            {teaching.map(({ Icon, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 100}>
                <div className="card card-hover p-5 flex gap-4 items-start">
                  <Icon size={22} style={{ color: "var(--accent)" }} className="shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p
                      className="mt-1.5 text-xs leading-6"
                      style={{ color: "var(--muted)" }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={320}>
              <div className="card p-5">
                <h3 className="font-bold text-sm mb-3">سرفصل‌های تدریس</h3>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <span key={s} className="chip" dir="ltr">
                      {s}
                    </span>
                  ))}
                </div>
                <p
                  className="mt-3 text-xs leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  از مقدماتی تا پیشرفته؛ با بازنگری بر پایه‌ی نیاز و سطح هر
                  دانشجو.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <CodeWindow variant="chalk" title="درس امروز: اولین صفحه وب">
              <span className="tok-c">{`<!-- `}</span><bdi><span className="tok-c">درس ۱: ساختار پایه‌ی صفحه وب</span></bdi><span className="tok-c">{` -->`}</span>
              {"\n"}
              &lt;<span className="tok-k">h1</span>&gt;<bdi>سلام دنیا</bdi>&lt;/<span className="tok-k">h1</span>&gt;
              {"\n"}
              &lt;<span className="tok-k">p</span>&gt;<bdi>اولین پاراگراف من</bdi>&lt;/<span className="tok-k">p</span>&gt;
              {"\n"}
              &lt;<span className="tok-k">a</span> <span className="tok-t">href</span>=<span className="tok-s">"https://example.com"</span>&gt;
              {"\n  "}
              <bdi>سایت تمرینی من</bdi>
              {"\n"}
              &lt;/<span className="tok-k">a</span>&gt;
              {"\n\n"}
              <span className="tok-c">{`/* `}</span><bdi><span className="tok-c">تکلیف: یک صفحه درباره‌ی خودت بساز</span></bdi><span className="tok-c">{` */`}</span>
              {"\n"}
              <span className="caret" aria-hidden="true" />
            </CodeWindow>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
