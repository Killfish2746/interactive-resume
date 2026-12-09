import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-vazir",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-naskh",
});

export const metadata: Metadata = {
  title: "امیر ارشاد شماخی | رزومه تعاملی",
  description:
    "رزومه تعاملی امیر ارشاد شماخی — برنامه‌نویس فول‌استک، کارشناس شبکه و زیرساخت، مدرس برنامه‌نویسی و علاقه‌مند به امنیت و تست نفوذ",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-theme="home"
      className={`${vazir.variable} ${mono.variable} ${naskh.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
