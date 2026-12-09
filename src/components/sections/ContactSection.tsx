"use client";

import { Mail, Phone, Send, FolderGit2, PencilLine } from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { profile, contact } from "@/data/site";

/** تبدیل ارقام لاتین به فارسی */
const faDigits = (s: string) =>
  s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

const fmtPhone = (s: string) =>
  faDigits(s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3"));

export default function ContactSection() {
  const channels = [
    {
      Icon: Mail,
      label: "ایمیل",
      value: contact.email || "ایمیل خود را در site.ts وارد کنید",
      href: contact.email ? `mailto:${contact.email}` : null,
      filled: Boolean(contact.email),
    },
    {
      Icon: Phone,
      label: "تلفن",
      value: contact.phone ? fmtPhone(contact.phone) : "شماره تماس را در site.ts وارد کنید",
      href: contact.phone ? `tel:+98${contact.phone.replace(/^0/, "")}` : null,
      filled: Boolean(contact.phone),
    },
    {
      Icon: Send,
      label: "تلگرام",
      value: contact.telegram
        ? `@${contact.telegram}`
        : "آیدی تلگرام را در site.ts وارد کنید",
      href: contact.telegram
        ? `https://t.me/${contact.telegram}`
        : null,
      filled: Boolean(contact.telegram),
    },
    {
      Icon: FolderGit2,
      label: "گیت‌هاب",
      value: contact.github
        ? `github.com/${contact.github}`
        : "نام کاربری گیت‌هاب را در site.ts وارد کنید",
      href: contact.github
        ? `https://github.com/${contact.github}`
        : null,
      filled: Boolean(contact.github),
    },
  ];

  return (
    <section id="contact" data-theme-section="final" className="section">
      <div className="watermark">CONTACT</div>
      <div className="w-full max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="08 / CONTACT"
          title="بیایید با هم حرف بزنیم"
          desc="برای همکاری، تدریس یا هر سوال فنی، از هر کدام از راه‌های زیر در ارتباط باشید."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {channels.map(({ Icon, label, value, href, filled }, idx) => {
            const inner = (
              <div className="card card-hover p-6 h-full text-center">
                <Icon
                  size={26}
                  className="mx-auto"
                  style={{ color: "var(--accent)" }}
                />
                <div className="mt-3 font-bold text-sm">{label}</div>
                <div
                  className="mt-2 text-xs break-words leading-6"
                  style={{ color: "var(--muted)" }}
                  dir="auto"
                >
                  {value}
                </div>
              </div>
            );
            return (
              <Reveal key={label} delay={idx * 90}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 text-center">
            <a href="#home" className="btn btn-primary">
              بازگشت به ابتدای صفحه
            </a>
            <div className="mt-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/mylogo.png"
                alt="Shamakhi — Dev and Manage"
                className="mx-auto w-36 opacity-90 rounded-xl"
              />
            </div>
            <p
              className="mt-6 text-xs leading-7 flex items-center justify-center gap-1.5"
              style={{ color: "var(--muted)" }}
            >
              <PencilLine size={13} />
              متن‌ها و اطلاعات در <code dir="ltr">src/data/site.ts</code> —
              نمونه‌کارها در <code dir="ltr">src/data/projects.ts</code>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
