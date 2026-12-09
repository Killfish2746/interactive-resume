# رزومه تعاملی — امیر ارشاد شماخی

رزومه‌ی تعاملی چند-تمه با **Next.js + TypeScript + Tailwind CSS** که به صورت سایت کاملاً استاتیک خروجی گرفته می‌شود و روی هر هاست اشتراکی لینوکسی (cPanel) قابل آپلود است.

> Interactive resume of **Amir Ershad Shamakhi** — full-stack developer, network/infra specialist and security enthusiast. Built with Next.js + TypeScript + Tailwind, exported to pure static HTML/CSS/JS.

## دمو / Demo

- سایت نهایی: [amirshamakhi.ir](https://amirshamakhi.ir)
- پیش‌نمایش: [amir-shamakhi-98s8.zai-ai.site](https://amir-shamakhi-98s8.zai-ai.site)

## ویژگی‌ها

- ۹ بخش با تم رنگی مستقل که هنگام اسکرول عوض می‌شود (وب، برنامه‌نویسی، امنیت، آموزش، شبکه، سابقه، نمونه‌کار و تماس)
- پنجره‌های کد با سبک‌های مختلف (VS Code، Terminal، IDLE، …)
- کاملاً ریسپانسیو؛ منوی پایین صفحه در موبایل
- راست‌به‌چپ (RTL) با فونت وزیرمتن و بهینه برای فارسی
- خروجی استاتیک — بدون نیاز به Node.js روی هاست

## راه‌اندازی / Getting Started

```bash
npm install     # فایل package-lock.json موجود است؛ اگر نبود، همین دستور آن را می‌سازد
npm run dev     # اجرای محیط توسعه روی http://localhost:3000
npm run build   # ساخت نسخه نهایی داخل پوشه out/
```

## آپلود روی هاست (cPanel)

1. `npm run build` را اجرا کنید.
2. **محتوای پوشه‌ی `out/`** (نه خود پوشه) را زیپ کنید.
3. در cPanel وارد `public_html` شوید، زیپ را Upload و سپس Extract کنید؛ `index.html` باید مستقیم داخل `public_html` باشد.

> چون مسیر CSSها از ریشه‌ی دامنه خوانده می‌شود، اگر فایل‌ها داخل زیرپوشه باشند استایل‌ها لود نمی‌شوند.

## ساختار پروژه

```
src/
├── app/
│   ├── layout.tsx        # قالب اصلی، فونت‌ها، RTL
│   ├── page.tsx          # ترتیب بخش‌های صفحه
│   └── globals.css       # استایل‌ها، تم‌ها و متغیرهای رنگ
├── components/
│   ├── NavRail.tsx       # منوی کناری / نوار پایین موبایل
│   ├── CodeWindow.tsx    # پنجره‌های کد
│   └── sections/         # هر بخش رزومه یک فایل
└── data/
    ├── site.ts           # مشخصات شخصی و اطلاعات تماس
    └── projects.ts       # نمونه‌کارها + عکس‌ها
public/img/                # عکس‌های سایت
```

### تغییرات پرتکرار

- شماره تماس / آیدی تلگرام / گیت‌هاب → `src/data/site.ts`
- نمونه‌کار جدید → عکس را در `public/img/` بگذارید و در `src/data/projects.ts` با فیلد `image: "/img/نام-فایل.png"` اضافه کنید
- رنگ تم هر بخش → متغیرهای `html[data-theme=...]` در `src/app/globals.css`
