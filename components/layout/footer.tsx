import Link from "next/link"

const footerColumns = [
  {
    title: "محصول",
    links: [
      { href: "/explore", label: "اکسپلور کسب‌وکارها" },
      { href: "/challenges", label: "چالش‌ها" },
      { href: "/pricing", label: "تعرفه‌ها" },
      { href: "#", label: "وبلاگ" },
    ],
  },
  {
    title: "شرکت",
    links: [
      { href: "/about", label: "درباره‌ی ما" },
      { href: "#", label: "تماس با ما" },
      { href: "#", label: "فرصت‌های شغلی" },
      { href: "#", label: "قوانین و مقررات" },
    ],
  },
  {
    title: "پشتیبانی",
    links: [
      { href: "#", label: "مرکز راهنما" },
      { href: "#", label: "سوالات متداول" },
      { href: "#", label: "حریم خصوصی" },
      { href: "#", label: "گزارش مشکل" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground">
                ب
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-bold text-white">بیزلینک</span>
                <span className="text-xs text-zinc-400">ارتباط هوشمند کسب‌وکارها</span>
              </span>
            </div>
            <p className="text-sm leading-6 text-zinc-400">
              بیزلینک بزرگ‌ترین شبکه‌ی ارتباطی کسب‌وکارها در ایران.
            </p>
            <div className="flex gap-2">
              <a
                href="#"
                aria-label="اینستاگرام"
                className="flex size-9 items-center justify-center rounded-lg bg-zinc-800 text-sm transition-colors hover:bg-zinc-700"
              >
                📷
              </a>
              <a
                href="#"
                aria-label="تلگرام"
                className="flex size-9 items-center justify-center rounded-lg bg-zinc-800 text-sm transition-colors hover:bg-zinc-700"
              >
                ✈️
              </a>
              <a
                href="#"
                aria-label="لینکدین"
                className="flex size-9 items-center justify-center rounded-lg bg-zinc-800 text-sm transition-colors hover:bg-zinc-700"
              >
                💼
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 text-sm font-semibold text-white">{column.title}</h4>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
          © ۱۴۰۵ بیزلینک. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  )
}
