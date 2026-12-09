"use client";

import { ReactNode } from "react";

/**
 * پنجره کد با استایل‌های متفاوت — قلب «تغییر سبک کد» در هر حوزه:
 * variant = "vscode" | "terminal" | "idle" | "chalk" | "ios"
 */
export default function CodeWindow({
  variant,
  title,
  children,
}: {
  variant: "vscode" | "terminal" | "idle" | "chalk" | "ios";
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={`codewin cw-${variant}`}>
      <div className="codewin-head">
        <span className="codewin-dots" aria-hidden="true">
          <i style={{ background: "#ff5f57" }} />
          <i style={{ background: "#febc2e" }} />
          <i style={{ background: "#28c840" }} />
        </span>
        <span>{title}</span>
      </div>
      <pre className="codewin-body">{children}</pre>
    </div>
  );
}
