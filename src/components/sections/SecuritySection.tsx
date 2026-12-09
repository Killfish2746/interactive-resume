"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Bug, Radar, Code2 } from "lucide-react";
import CodeWindow from "@/components/CodeWindow";
import SkillBar from "@/components/SkillBar";
import { Reveal, SectionHead } from "@/components/Reveal";
import { secSkills } from "@/data/site";

/** ترمینال کالی که فرمان‌ها را تایپ می‌کند */
type TermLine = {
  prompt?: string; // اعلان فرمان (تایپ نمی‌شود، فوری می‌آید)
  text: string; // متن اصلی خط
  cls?: string; // کلاس رنگ توکن
};

const SCRIPT: TermLine[] = [
  { prompt: "root@kali:~# ", text: "nmap -sV --top-ports 100 target.ir" },
  { text: "Starting Nmap 7.94 ( https://nmap.org )", cls: "tok-c" },
  { text: "PORT     STATE SERVICE VERSION", cls: "tok-c" },
  { text: "22/tcp   open  ssh     OpenSSH 8.9p1", cls: "tok-n" },
  { text: "443/tcp  open  https   nginx 1.24.0", cls: "tok-n" },
  { text: "Nmap done: 1 host up, scanned in 12.4s", cls: "tok-c" },
  { text: "" },
  { prompt: "root@kali:~# ", text: "nikto -h https://target.ir" },
  { text: "+ 3 host(s) tested — 2 finding(s)", cls: "tok-n" },
  { text: "" },
  { prompt: "root@kali:~# ", text: "sqlmap -u \"target.ir/?id=1\" --batch" },
  { text: "[INFO] testing connection to the target URL", cls: "tok-c" },
  { text: "[WARNING] GET parameter 'id' is injectable", cls: "tok-n" },
  { text: "" },
  { prompt: "root@kali:~# ", text: "python3 recon.py -t target.ir --ports 1-1000" },
  { text: "[*] scanning finished — 3 open port(s) found", cls: "tok-n" },
  { text: "" },
  { prompt: "root@kali:~# ", text: "" },
];

function TerminalTyper() {
  const [lines, setLines] = useState<TermLine[]>([]);
  const [prompt, setPrompt] = useState("");
  const [current, setCurrent] = useState("");
  const started = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || started.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          run();
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function run() {
    let li = 0;
    let ci = 0;

    const tick = () => {
      if (li >= SCRIPT.length) return;
      const line = SCRIPT[li];
      if (ci === 0) setPrompt(line.prompt ?? "");
      if (ci <= line.text.length) {
        setCurrent(line.text.slice(0, ci));
        ci++;
        setTimeout(tick, line.prompt ? 26 + Math.random() * 40 : 12);
      } else {
        setLines((prev) => [...prev, line]);
        setCurrent("");
        li++;
        ci = 0;
        setTimeout(tick, line.prompt ? 300 : 140);
      }
    };
    tick();
  }

  return (
    <div ref={boxRef}>
      <CodeWindow variant="terminal" title="root@kali: ~">
        {lines.map((l, i) => (
          <div key={i}>
            {l.prompt && <span className="tok-k">{l.prompt}</span>}
            <span className={l.cls}>{l.text}</span>
          </div>
        ))}
        <div>
          <span className="tok-k">{prompt}</span>
          <span>{current}</span>
          <span className="caret" aria-hidden="true" />
        </div>
      </CodeWindow>
    </div>
  );
}

const areas = [
  {
    Icon: Radar,
    title: "شناسایی و اسکن",
    desc: "Nmap، جمع‌آوری اطلاعات و نقشه‌برداری از سطوح حمله",
  },
  {
    Icon: Bug,
    title: "تست نفوذ وب",
    desc: "کار با ابزارهای تست نفوذ و مفاهیم OWASP در برابر آسیب‌پذیری‌های رایج وب",
  },
  {
    Icon: ShieldCheck,
    title: "مسیر یادگیری",
    desc: "دوره‌های CEH v12 و PWK، SEC565 (Red Team)، تحلیل بدافزار و کار عملی با ابزارهای کالی",
  },
  {
    Icon: Code2,
    title: "اسکریپت‌نویسی با Python و JavaScript",
    desc: "نوشتن اسکریپت و ابزارهای کمکی با پایتون برای اتوماسیون تست نفوذ و تحلیل نتایج؛ و جاوااسکریپت برای بررسی امنیت سمت کاربر (XSS و DOM)",
  },
];

export default function SecuritySection() {
  return (
    <section id="sec" data-theme-section="sec" className="section">
      <div className="watermark">SECURITY</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="03 / CYBER SECURITY"
          title="امنیت سایبری و تست نفوذ"
          desc="از ۱۴۰۲ با گذراندن دوره‌های CEH و PWK وارد این حوزه شدم و با SEC565 (Red Team)، تحلیل بدافزار و کار عملی با ابزارهای کالی پیش رفته‌ام."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <TerminalTyper />
          </Reveal>
          <div className="space-y-4">
            {areas.map(({ Icon, title, desc }, idx) => (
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
              <div className="card p-6">
                <h3 className="font-bold mb-5">سطح مهارت‌ها</h3>
                {secSkills.map((s) => (
                  <SkillBar key={s.label} label={s.label} value={s.value} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
