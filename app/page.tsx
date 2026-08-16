import Link from "next/link"
import { Award, Building2, Lightbulb, MessageSquare, ShieldCheck } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { cn } from "@/lib/utils"

const stats = [
  { value: "۲٬۵۰۰+", label: "متخصص فعال" },
  { value: "۱٬۲۰۰+", label: "کسب‌وکار عضو" },
  { value: "۱۰٬۰۰۰+", label: "چالش حل‌شده" },
]

const features = [
  {
    icon: Building2,
    title: "نمایه‌ی حرفه‌ای",
    description:
      "برای کسب‌وکارها و متخصصان نمایه‌ی کاملی بسازید، تخصص‌های خود را معرفی کنید و اعتبارتان را نشان دهید.",
  },
  {
    icon: Lightbulb,
    title: "مطرح کردن چالش",
    description:
      "چالش‌های کاری‌تان را مطرح کنید و از دیدگاه و تجربه‌ی متخصصانِ حوزه‌ی خود بهره ببرید.",
  },
  {
    icon: MessageSquare,
    title: "پاسخ‌های تخصصی",
    description:
      "پاسخ‌های دقیق و سنجیده از متخصصان تأییدشده دریافت کنید و تصمیم‌های بهتری بگیرید.",
  },
  {
    icon: ShieldCheck,
    title: "اعتبار و نشان",
    description:
      "با حل چالش‌ها و ارائه‌ی پاسخ‌های مفید، اعتبار کسب کنید و نشان‌های تخصصی بگیرید.",
  },
]

const steps = [
  { number: "۱", title: "ثبت‌نام رایگان", description: "در کمتر از یک دقیقه حساب کاربری بسازید." },
  { number: "۲", title: "ساخت نمایه", description: "تخصص‌ها و سوابق خود را معرفی کنید." },
  { number: "۳", title: "مطرح کردن چالش", description: "چالش کاری‌تان را با جزئیات مطرح کنید." },
  { number: "۴", title: "دریافت پاسخ", description: "از متخصصانِ حوزه پاسخ بگیرید و اعتبار بگیرید." },
]

const faqItems = [
  {
    value: "what-is",
    question: "بیزلینک چیست؟",
    answer:
      "بیزلینک شبکه‌ای برای ارتباط هوشمند کسب‌وکارها و متخصصان است؛ کسب‌وکارها چالش‌های خود را مطرح می‌کنند و متخصصان با ارائه‌ی پاسخ، اعتبار کسب می‌کنند.",
  },
  {
    value: "cost",
    question: "هزینه‌ی استفاده از بیزلینک چقدر است؟",
    answer:
      "استفاده برای افراد با پلن رایگان شروع می‌شود. پلن‌های پولی مخصوص کسب‌وکارها و متخصصان حرفه‌ای است که امکانات بیشتری مانند چالش‌های ویژه و گزارش‌های تحلیلی ارائه می‌دهند.",
  },
  {
    value: "credit",
    question: "چطور اعتبار کسب می‌کنم؟",
    answer:
      "با پاسخ دادن به چالش‌ها، ارائه‌ی پاسخ‌های مفید و تأیید شدن توسط کسب‌وکارها، اعتبار شما در پلتفرم افزایش می‌یابد.",
  },
  {
    value: "small-business",
    question: "آیا برای کسب‌وکارهای کوچک مناسب است؟",
    answer:
      "بله؛ پلن استارتاپی مخصوص کسب‌وکارهای نوپا طراحی شده است و امکان مطرح کردن چالش و ساخت نمایه‌ی کسب‌وکار را فراهم می‌کند.",
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Header />

      <main>
        {/* ===== Hero ===== */}
        <section
          className="relative overflow-hidden text-white"
          style={{ background: "linear-gradient(135deg, #0A2540 0%, #1E5BB8 100%)" }}
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
            <Badge
              variant="outline"
              className="border-white/25 bg-white/10 text-white backdrop-blur-sm"
            >
              <Award className="size-3" />
              پلتفرم تخصصی ارتباط کسب‌وکارها
            </Badge>

            <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-snug tracking-tight sm:text-5xl sm:leading-snug">
              ارتباط هوشمند کسب‌وکارها
              <span className="text-cyan-300"> با متخصصان </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              چالش‌های کاری‌تان را مطرح کنید، از تجربه‌ی متخصصان بهره ببرید و با هر پاسخ، اعتبار
              حرفه‌ای‌تان را افزایش دهید.
            </p>

            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full bg-white text-primary shadow-lg hover:bg-white/90 sm:w-auto"
                )}
              >
                شروع رایگان
              </Link>
              <Link
                href="/pricing"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full border-white/30 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                )}
              >
                مشاهده‌ی تعرفه‌ها
              </Link>
            </div>

            <dl className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-white/70">{stat.label}</dt>
                  <dd className="mt-1 text-xl font-bold text-white sm:text-2xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== Features ===== */}
        <section className="bg-zinc-50 py-16 dark:bg-zinc-950 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold text-primary">چرا بیزلینک؟</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                همه‌چیز برای یک ارتباط حرفه‌ای
              </h2>
              <p className="mt-3 text-muted-foreground">
                بیزلینک پلی است بین کسب‌وکارهایی که سؤال دارند و متخصصانی که پاسخ می‌دانند.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="gap-4">
                  <CardHeader className="gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <feature.icon className="size-5" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="leading-6">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ===== How it works ===== */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold text-primary">فرآیند ساده</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                در ۴ قدم شروع کنید
              </h2>
              <p className="mt-3 text-muted-foreground">
                از ثبت‌نام تا دریافت اولین پاسخ تخصصی، فقط چند دقیقه فاصله دارید.
              </p>
            </div>

            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="relative rounded-xl border bg-card p-6 shadow-sm"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="bg-zinc-50 py-16 dark:bg-zinc-950 sm:py-24">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold text-primary">سوالات متداول</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                هر آنچه باید بدانید
              </h2>
            </div>

            <Accordion className="mt-10">
              {faqItems.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div
              className="rounded-2xl px-6 py-14 text-center text-white sm:px-12"
              style={{ background: "linear-gradient(135deg, #0A2540 0%, #1E5BB8 100%)" }}
            >
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                آماده‌اید شروع کنید؟
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-white/85">
                همین حالا ثبت‌نام کنید و اولین قدم را برای رشد کسب‌وکارتان بردارید.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full bg-white text-primary hover:bg-white/90 sm:w-auto"
                  )}
                >
                  ثبت‌نام رایگان
                </Link>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full border-white/30 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                  )}
                >
                  ورود به حساب
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
