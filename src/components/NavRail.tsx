"use client";

import { useEffect, useState } from "react";
import {
  Home,
  Globe,
  Shield,
  GraduationCap,
  Braces,
  Network,
  Briefcase,
  FolderGit2,
  Mail,
} from "lucide-react";

const items = [
  { id: "home", label: "خانه", Icon: Home },
  { id: "web", label: "وب فول‌استک", Icon: Globe },
  { id: "py", label: "برنامه‌نویسی", Icon: Braces },
  { id: "sec", label: "امنیت و تست نفوذ", Icon: Shield },
  { id: "edu", label: "آموزش", Icon: GraduationCap },
  { id: "net", label: "شبکه و زیرساخت", Icon: Network },
  { id: "work", label: "سوابق کاری", Icon: Briefcase },
  { id: "portfolio", label: "نمونه‌کارها", Icon: FolderGit2 },
  { id: "contact", label: "تماس", Icon: Mail },
];

export default function NavRail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setActive(root.dataset.theme ?? "home");
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="navrail" aria-label="ناوبری بخش‌ها">
      {items.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? "active" : ""}
          aria-label={label}
        >
          <Icon size={17} strokeWidth={2} />
          <span className="nav-label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
