/**
 * ============================================================
 *  نمونه‌کارها — برای افزودن پروژه جدید فقط یک آبجکت به
 *  آرایه‌ی زیر اضافه کنید؛ اسکرول‌بار افقی خودش آپدیت می‌شود.
 *
 *  icon یکی از این‌ها باشد:
 *  "globe" | "code" | "shield" | "server" | "book" | "terminal"
 *
 *  link اختیاری است؛ اگر خالی باشد دکمه‌ی «مشاهده» نمایش داده نمی‌شود.
 *  gradient یک گرادیان CSS است؛ می‌توانید رنگ دلخواه بگذارید.
 *
 *  image (اختیاری): مسیر عکس اختصاصی پروژه است؛ مثلاً "/img/proj-x.png"
 *  عکس را در پوشه‌ی public/img بگذارید. اگر image نگذارید،
 *  به‌جای عکس از gradient و آیکون استفاده می‌شود.
 *
 *  live (اختیاری): آدرس نسخه‌ی آنلاین پروژه است؛ اگر بدهید،
 *  با کلیک روی عکس کارت، مستقیم به پروژه‌ی زنده می‌رود و
 *  دکمه‌ی «دموی آنلاین» هم نمایش داده می‌شود.
 * ============================================================
 */

export type ProjectIcon =
  | "globe"
  | "code"
  | "shield"
  | "server"
  | "book"
  | "terminal";

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  year?: string;
  icon: ProjectIcon;
  gradient: string;
  link?: string;
  image?: string;
  live?: string;
}

export const projects: Project[] = [
  // ---- سه پروژه‌ی اول واقعی‌اند (از گیت‌هاب) — بقیه جای‌نگهدار هستند ----
  {
    title: "سیستم ارزیابی خطر ابتلا به دیابت",
    desc: "پروژه‌ی پایانی دوره‌ی پایتون هاروارد؛ ابزار خط فرمان (CLI) با منطق بالینی برای غربالگری و تخمین منطقی خطر ابتلا به دیابت بر پایه‌ی BMI، سن، قند خون و سابقه‌ی خانوادگی — با تست واحد (pytest) و پوشش سناریوهای مرزی.",
    tags: ["Python", "CLI", "pytest"],
    year: "۱۴۰۵",
    icon: "terminal",
    gradient: "linear-gradient(135deg, #ffd43b, #4b8bbe)",
    image: "/img/proj-diabetes.png",
    link: "https://github.com/killfish2746/cs50p-diabetes-risk",
  },
  {
    title: "سامانه‌ی عملیات فرودگاه (SkyGate)",
    desc: "وب‌اپلیکیشن مدیریت عملیات فرودگاه با جاوااسکریپت؛ منطق تعاملی سمت کاربر برای مدیریت و رهگیری عملیات پروازها.",
    tags: ["JavaScript", "Web App"],
    year: "۱۴۰۵",
    icon: "globe",
    gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
    image: "/img/proj-skygate.png",
    link: "https://github.com/killfish2746/skygate1",
  },
  // ---- پروژه‌های زنده روی سایت خودم (با کلیک روی عکس وارد پروژه می‌شوید) ----
  {
    title: "مبدل متن و کد باینری (نسخه‌ی زنده)",
    desc: "ابزار آنلاین تبدیل متقابل متن به باینری و باینری به متن (Encode / Decode) — نوشته‌شده با HTML، CSS و JavaScript و روی سایت خودم آنلاین است.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "code",
    gradient: "linear-gradient(135deg, #22d3ee, #a78bfa)",
    image: "/img/proj-binary-live.png",
    link: "https://github.com/killfish2746/binary-web-site",
    live: "https://amirshamakhi.ir/binary/index.html",
  },
  {
    title: "اپلیکیشن مسیریابی و نقشه",
    desc: "اپ مسیریابی فارسی با انواع حالت رانندگی (با/بدون طرح ترافیک و زوج و فرد)، دوچرخه و پیاده‌روی؛ نمایش مسیرهای پیشنهادی، نقشه‌ی ساده/کامل و انتخاب نقاط — کاملاً تحت وب.",
    tags: ["JavaScript", "Map", "Web App"],
    icon: "globe",
    gradient: "linear-gradient(135deg, #34d399, #0ea5e9)",
    image: "/img/proj-map.png",
    live: "https://amirshamakhi.ir/map/index.html",
  },
  {
    title: "داشبورد قیمت لحظه‌ای رمزارز و طلا",
    desc: "داشبورد سبک و سریع برای رصد قیمت لحظه‌ای بیت‌کوین (BTC)، طلا (XAU)، نقره (XAG) و یورو — با دریافت داده از API و نمایش به‌روز.",
    tags: ["JavaScript", "API", "Dashboard"],
    icon: "server",
    gradient: "linear-gradient(135deg, #fbbf24, #f97316)",
    image: "/img/proj-price.png",
    live: "https://amirshamakhi.ir/price/index.html",
  },
  {
    title: "پلتفرم آموزش برنامه‌نویسی (W3)",
    desc: "وب‌سایت آموزش برنامه‌نویسی به سبک W3Schools؛ شامل آموزش‌ها، تمرین‌ها و کوئیزهای HTML، CSS، JavaScript، Python و PHP، ادیتور کد آنلاین و ابزارهای کمکی — برای استفاده‌ی دانشجوهایم.",
    tags: ["HTML", "CSS", "JavaScript", "Education"],
    icon: "book",
    gradient: "linear-gradient(135deg, #4ade80, #22d3ee)",
    image: "/img/proj-w3.png",
    live: "https://amirshamakhi.ir/w3",
  },
  // ---- جای پروژه‌های جدید شما ----
  {
    title: "پروژه نمونه — جایگزین کنید",
    desc: "توضیح کوتاه پروژه، مشکل حل‌شده و تکنولوژی‌های استفاده‌شده را اینجا بنویسید.",
    tags: ["Python", "Automation"],
    icon: "terminal",
    gradient: "linear-gradient(135deg, #f97316, #4b8bbe)",
  },
  {
    title: "پروژه نمونه — جایگزین کنید",
    desc: "توضیح کوتاه پروژه، مشکل حل‌شده و تکنولوژی‌های استفاده‌شده را اینجا بنویسید.",
    tags: ["Network", "Infra"],
    icon: "server",
    gradient: "linear-gradient(135deg, #5eead4, #7dd3fc)",
  },
  {
    title: "پروژه نمونه — جایگزین کنید",
    desc: "توضیح کوتاه پروژه، مشکل حل‌شده و تکنولوژی‌های استفاده‌شده را اینجا بنویسید.",
    tags: ["Security", "Pentest"],
    icon: "shield",
    gradient: "linear-gradient(135deg, #22ff88, #00e5ff)",
  },
  {
    title: "پروژه نمونه — جایگزین کنید",
    desc: "توضیح کوتاه پروژه، مشکل حل‌شده و تکنولوژی‌های استفاده‌شده را اینجا بنویسید.",
    tags: ["Teaching", "Web"],
    icon: "book",
    gradient: "linear-gradient(135deg, #d96f4e, #7d6ba8)",
  },
];
