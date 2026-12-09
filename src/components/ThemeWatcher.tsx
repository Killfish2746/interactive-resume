"use client";

import { useEffect } from "react";

/**
 * با اسکرول، هر بخش که به وسط صفحه برسد
 * data-theme روی <html> را عوض می‌کند → کل ظاهر سایت تغییر می‌کند
 */
export default function ThemeWatcher() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = document.querySelectorAll<HTMLElement>("[data-theme-section]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = (entry.target as HTMLElement).dataset.themeSection;
            if (theme) root.dataset.theme = theme;
          }
        });
      },
      // فقط بخشی که از نوار میانی صفحه عبور می‌کند فعال می‌شود
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return null;
}
