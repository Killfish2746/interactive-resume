"use client";

import {
  Award,
  Braces,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  ExternalLink,
  FileCode,
  Globe,
  GraduationCap,
  Layout,
  ListChecks,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";

/** زبان‌های فرانت‌اند */
const frontend = [
  {
    Icon: Layout,
    title: "HTML",
    desc: "ساختار معنایی (Semantic) صفحات وب؛ اسکلت هر سایتی که می‌سازم",
  },
  {
    Icon: Palette,
    title: "CSS",
    desc: "استایل‌دهی، Flexbox و Grid، طراحی واکنش‌گرا (Responsive) برای همه‌ی اندازه‌ها",
  },
  {
    Icon: Braces,
    title: "JavaScript",
    desc: "تعامل با DOM، مدیریت رویدادها و پویاسازی صفحه — روح رابط کاربری",
  },
];

/** زبان‌ها و ابزارهای بک‌اند */
const backend = [
  {
    Icon: Server,
    title: "PHP",
    desc: "منطق سمت سرور، پردازش فرم‌ها، احراز هویت و توسعه‌ی API",
  },
  {
    Icon: Database,
    title: "SQL",
    desc: "طراحی پایگاه داده‌ی رابطه‌ای و کوئری‌نویسی (MySQL)",
  },
  {
    Icon: Terminal,
    title: "Python",
    desc: "منطق برنامه، API، اتوماسیون و پردازش داده — چاقوی سوئیسی کارهایم",
  },
];

const feChips = ["Semantic HTML", "Flexbox & Grid", "Responsive", "DOM", "ES6"];
const beChips = ["MySQL", "REST", "OOP", "pytest", "Automation"];

/** سرفصل‌های دوره‌ی CS50P */
const syllabus = [
  "Functions",
  "Conditionals",
  "Loops",
  "Exceptions",
  "Unit Tests (pytest)",
  "File I/O",
  "Regular Expressions",
  "OOP",
];

const CERT_URL = "https://cs50.harvard.edu/certificates/51492c10-1337-4fd5-a7c1-91dbc1b58409";

/** دوره‌های در جریان از همان موسسه (هاروارد) */
const ongoing = [
  {
    Icon: Globe,
    title: "CS50x — دوره‌ی وب",
    desc: "ادامه‌ی مسیر اصلی؛ فصل وبِ CS50x با JavaScript و Django — از فرانت‌اند تعاملی تا ساخت وب‌اپلیکیشن کامل با جنگو",
  },
  {
    Icon: ShieldCheck,
    title: "CS50 Cybersecurity",
    desc: "دوره‌ی سایبر سکیوریتی همان موسسه؛ مکمل ایده‌آل برای کار عملی‌ام در تست نفوذ و امنیت",
  },
  {
    Icon: BrainCircuit,
    title: "CS50 AI — هوش مصنوعی",
    desc: "آشنایی با هوش مصنوعی با پایتون؛ پل میان برنامه‌نویسی، امنیت و آینده‌ی فناوری",
  },
];

export default function PythonSection() {
  return (
    <section id="py" data-theme-section="py" className="section">
      <div className="watermark">CODING</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="02 / PROGRAMMING"
          title="برنامه‌نویسی — از فرانت تا بک"
          desc="اول رابطی که کاربر می‌بیند، بعد موتوری که در سرور کار می‌کند: زبان‌های فرانت‌اند و بک‌اند را هر دو می‌نویسم و تدریس می‌کنم."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-10">
          {/* فرانت‌اند */}
          <Reveal>
            <div className="card p-6 h-full">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Code2 size={20} style={{ color: "var(--accent)" }} />
                فرانت‌اند — سمت کاربر
              </h3>
              <p
                className="mt-2 text-xs leading-6"
                style={{ color: "var(--muted)" }}
              >
                هر چیزی که در مرورگر رندر می‌شود؛ از ساختار و استایل تا تعامل.
              </p>
              <div className="mt-5 space-y-3">
                {frontend.map(({ Icon, title, desc }) => (
                  <div key={title} className="flex gap-3 items-start p-3 rounded-xl card-hover">
                    <Icon size={20} style={{ color: "var(--accent)" }} className="shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold" dir="ltr" style={{ textAlign: "start" }}>
                        {title}
                      </div>
                      <p
                        className="mt-1 text-xs leading-6"
                        style={{ color: "var(--muted)" }}
                      >
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {feChips.map((t) => (
                  <span key={t} className="chip" dir="ltr">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* بک‌اند */}
          <Reveal delay={120}>
            <div className="card p-6 h-full">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Server size={20} style={{ color: "var(--accent)" }} />
                بک‌اند — سمت سرور
              </h3>
              <p
                className="mt-2 text-xs leading-6"
                style={{ color: "var(--muted)" }}
              >
                منطق برنامه، داده‌ها و همه‌ی آنچه پشت صحنه اتفاق می‌افتد.
              </p>
              <div className="mt-5 space-y-3">
                {backend.map(({ Icon, title, desc }) => (
                  <div key={title} className="flex gap-3 items-start p-3 rounded-xl card-hover">
                    <Icon size={20} style={{ color: "var(--accent)" }} className="shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold" dir="ltr" style={{ textAlign: "start" }}>
                        {title}
                      </div>
                      <p
                        className="mt-1 text-xs leading-6"
                        style={{ color: "var(--muted)" }}
                      >
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {beChips.map((t) => (
                  <span key={t} className="chip" dir="ltr">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* دوره‌ی CS50P دانشگاه هاروارد */}
        <Reveal delay={120}>
          <div className="mt-10 card p-6 md:p-8">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <GraduationCap size={22} style={{ color: "var(--accent)" }} />
              دوره‌ی CS50P — دانشگاه هاروارد (Harvard University)
            </h3>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* تصویر گواهینامه */}
              <Reveal>
                <a
                  href={CERT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="block group relative rounded-2xl overflow-hidden"
                  style={{ border: "1px solid var(--card-border)" }}
                  aria-label="مشاهده‌ی گواهینامه‌ی CS50P در وب‌سایت هاروارد"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/cert-cs50p.png"
                    alt="گواهینامه‌ی دوره‌ی CS50's Introduction to Programming with Python — اعطاشده توسط دانشگاه هاروارد به امیر شمخی"
                    loading="lazy"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute bottom-2 left-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold"
                    style={{
                      background: "rgba(0,0,0,.6)",
                      color: "#fff",
                    }}
                  >
                    <ExternalLink size={11} />
                    تأیید در وب‌سایت هاروارد
                  </span>
                </a>
              </Reveal>

              {/* توضیح دوره */}
              <div>
                <div
                  className="text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  <b>CS50&rsquo;s Introduction to Programming with Python (CS50P)</b>{" "}
                  معروف‌ترین دوره‌ی مقدماتی پایتون دنیاست که در دانشگاه هاروارد و
                  توسط پروفسور <b dir="ltr">David J. Malan</b> ارائه می‌شود.
                  فلسفه‌ی دوره حفظ کردن دستورها نیست؛ یاد گرفتن{" "}
                  <b>طرز فکر حل مسئله</b> با پایتون است. این دوره را کامل گذرانده‌ام
                  و گواهینامه‌ام در سال ۲۰۲۶ میلادی (۱۴۰۵) از کمبریج، ماساچوست صادر
                  شده است.
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-3">
                  <div className="card p-4 flex items-center gap-3">
                    <ListChecks size={20} style={{ color: "var(--accent)" }} className="shrink-0" />
                    <div className="text-xs leading-6">
                      <b>۹ Problem Set + ۱ پروژه‌ی پایانی</b>
                      <span
                        className="block"
                        style={{ color: "var(--muted)" }}
                      >
                        تک‌تک تمرین‌ها با آزمون‌های خودکار check50 و استایل
                        style50
                      </span>
                    </div>
                  </div>
                  <div className="card p-4 flex items-center gap-3">
                    <Award size={20} style={{ color: "var(--accent)" }} className="shrink-0" />
                    <div className="text-xs leading-6">
                      <b>گواهینامه‌ی رسمی پایان دوره</b>
                      <span
                        className="block"
                        style={{ color: "var(--muted)" }}
                      >
                        قابل تأیید در وب‌سایت رسمی cs50.harvard.edu
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-xs font-bold mb-3">سرفصل‌های دوره:</div>
                  <div className="flex flex-wrap gap-2">
                    {syllabus.map((s) => (
                      <span key={s} className="chip" dir="ltr">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* پروژه‌ی پایانی دوره */}
            <div className="mt-8 p-5 rounded-2xl" style={{ border: "1px dashed var(--card-border)" }}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <FileCode size={20} style={{ color: "var(--accent)" }} className="shrink-0 mt-1" />
                  <div className="text-sm leading-7">
                    <b>پروژه‌ی پایانی دوره: سیستم ارزیابی خطر ابتلا به دیابت</b>
                    <span className="block text-xs leading-6" style={{ color: "var(--muted)" }}>
                      ابزار خط فرمان (CLI) با منطق غربالگری بر پایه‌ی BMI، سن، قند
                      خون و سابقه‌ی خانوادگی — همراه با تست‌های واحد pytest برای
                      سناریوهای مرزی.
                    </span>
                  </div>
                </div>
                <a href="#portfolio" className="btn-primary text-xs whitespace-nowrap">
                  مشاهده در نمونه‌کارها
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ادامه‌ی مسیر: CS50x و دوره‌های در جریان هاروارد */}
        <Reveal delay={200}>
          <div
            className="mt-6 card p-6 md:p-8"
            style={{ border: "1px dashed var(--card-border)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold flex items-center gap-2">
                <Compass size={22} style={{ color: "var(--accent)" }} className="shrink-0" />
                ادامه‌ی مسیر با هاروارد — CS50x و دوره‌های در جریان
              </h3>
              <span
                className="chip !text-[10px] flex items-center gap-1.5"
                style={{ color: "var(--accent)" }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "var(--accent)" }}
                />
                در حال گذراندن
              </span>
            </div>

            <p
              className="mt-3 text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              برای من <b>CS50P پایان مسیر نبود؛ نقطه‌ی شروع آن بود</b>. بعد از
              گرفتن گواهینامه‌ی پایتون، همان‌جا پیش رفتم: این‌بار سراغ فصل وب
              دوره‌ی <b dir="ltr">CS50x</b> رفتم که با{" "}
              <b>جاوااسکریپت و جنگو (Django)</b> وب‌اپلیکیشن واقعی می‌سازد — و
              در کنارش، دوره‌های <b>سایبر سکیوریتی</b> و <b>هوش مصنوعی</b> همین
              موسسه را هم دنبال می‌کنم. این سه مسیر تصادفی کنار هم نیستند؛
              هدف من ساختن وبی است که هم امن باشد و هم هوشمند.
            </p>

            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              {ongoing.map(({ Icon, title, desc }) => (
                <div key={title} className="card p-4 card-hover h-full">
                  <Icon size={20} style={{ color: "var(--accent)" }} className="shrink-0" />
                  <div className="mt-2 text-sm font-bold" dir="auto">
                    {title}
                  </div>
                  <p
                    className="mt-1.5 text-xs leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
