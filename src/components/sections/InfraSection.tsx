"use client";

import { Building2, HardDrive, Camera, Cable } from "lucide-react";
import CodeWindow from "@/components/CodeWindow";
import SkillBar from "@/components/SkillBar";
import { Reveal, SectionHead } from "@/components/Reveal";
import { netSkills } from "@/data/site";

/** نقشه شبکه ساده با خطوط متحرک */
function NetworkMap() {
  const nodes = [
    { x: 60, y: 50, r: 14, label: "نیروگاه‌ها" },
    { x: 180, y: 24, r: 14, label: "شعبه شمال" },
    { x: 180, y: 78, r: 14, label: "شعبه جنوب" },
    { x: 300, y: 50, r: 14, label: "دیتاسنتر" },
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [0, 3],
  ];

  return (
    <svg
      viewBox="0 0 360 104"
      className="w-full"
      style={{ direction: "ltr" }}
      role="img"
      aria-label="نقشه شبکه"
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="flow-line"
          opacity={0.75}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i} className="pulse-node" style={{ animationDelay: `${i * 0.5}s` }}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill="color-mix(in srgb, var(--accent) 18%, transparent)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9"
            fill="var(--accent)"
          >
            {["P", "N", "S", "DC"][i]}
          </text>
          <text
            x={n.x}
            y={n.y - n.r - 5}
            textAnchor="middle"
            fontSize="8.5"
            fill="var(--muted)"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

const ops = [
  {
    Icon: Building2,
    title: "هلدینگ تولید نیروی برق حرارتی",
    desc: "نیروی مقیم در شرکت مادر تخصصی تهران؛ پایش و نگهداری شبکه‌های دیسپاچینگ نیروگاه‌ها با Uptime بالاتر از ۹۹٪ (از طریق نواوران ارتباط دوران)",
  },
  {
    Icon: Cable,
    title: "راه‌اندازی شبکه",
    desc: "Routing و Switching سیسکو، VLAN، NAT و نگهداری لینک‌های رادیویی",
  },
  {
    Icon: HardDrive,
    title: "پشتیبانی سیستم‌ها",
    desc: "نصب ویندوز، ابزارهای مایکروسافت و نگهداری سیستم‌ها",
  },
  {
    Icon: Camera,
    title: "دوربین مداربسته",
    desc: "نصب و راه‌اندازی سیستم‌های نظارتی CCTV",
  },
];

export default function InfraSection() {
  return (
    <section id="net" data-theme-section="net" className="section">
      <div className="watermark">NETWORK</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="05 / INFRASTRUCTURE"
          title="زیرساخت و شبکه"
          desc="شغل اصلی من: نگهداری ارتباطات، زیرساخت و شبکه در مقیاس کشوری؛ از نیروگاه‌ها تا شرکت‌های تابعه."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Reveal>
              <div className="card p-5">
                <div className="text-xs mb-4" style={{ color: "var(--muted)" }}>
                  توپولوژی ارتباطی — شماتیک ساده
                </div>
                <NetworkMap />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-4 card p-6">
                <h3 className="font-bold mb-5">سطح مهارت‌ها</h3>
                {netSkills.map((s) => (
                  <SkillBar key={s.label} label={s.label} value={s.value} />
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <CodeWindow variant="ios" title="Router# configure terminal">
                <span className="tok-k">Router#</span> <span className="tok-f">configure</span> terminal
                {"\n"}
                <span className="tok-k">Router(config)#</span> <span className="tok-f">interface</span> GigabitEthernet0/0
                {"\n"}
                <span className="tok-k">Router(config-if)#</span> ip address <span className="tok-n">192.168.10.1</span> <span className="tok-n">255.255.255.0</span>
                {"\n"}
                <span className="tok-k">Router(config-if)#</span> no shutdown
                {"\n"}
                <span className="tok-k">Router(config-if)#</span> exit
                {"\n"}
                <span className="tok-k">Router(config)#</span> ip route <span className="tok-n">0.0.0.0</span> <span className="tok-n">0.0.0.0</span> <span className="tok-n">10.10.10.1</span>
                {"\n"}
                <span className="tok-k">Router(config)#</span> end
                {"\n"}
                <span className="tok-k">Router#</span> write memory
                {"\n"}
                <span className="tok-c">Building configuration... [OK]</span>
              </CodeWindow>
            </Reveal>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {ops.slice(0, 2).map(({ Icon, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 100}>
                  <div className="card card-hover p-4 h-full">
                    <Icon size={20} style={{ color: "var(--accent)" }} />
                    <h3 className="mt-2 text-sm font-bold">{title}</h3>
                    <p className="mt-1.5 text-[11px] leading-5" style={{ color: "var(--muted)" }}>
                      {desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {ops.slice(2).map(({ Icon, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 100}>
                  <div className="card card-hover p-4 h-full">
                    <Icon size={20} style={{ color: "var(--accent)" }} />
                    <h3 className="mt-2 text-sm font-bold">{title}</h3>
                    <p className="mt-1.5 text-[11px] leading-5" style={{ color: "var(--muted)" }}>
                      {desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
