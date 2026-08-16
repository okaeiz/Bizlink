"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { AlertCircle, Eye, EyeOff, LoaderCircle, Lock, Mail, User } from "lucide-react"

import { GitHubIcon, GoogleIcon } from "@/components/social-icons"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "info"; message: string }

export function SignupForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: "idle" })

  const hasError = status.kind === "error"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()
    if (trimmedName.length < 2) {
      setStatus({ kind: "error", message: "لطفاً نام و نام خانوادگی خود را وارد کنید." })
      return
    }

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setStatus({ kind: "error", message: "لطفاً ایمیل خود را وارد کنید." })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ kind: "error", message: "ایمیل واردشده معتبر نیست." })
      return
    }

    if (password.length < 6) {
      setStatus({ kind: "error", message: "گذرواژه باید حداقل ۶ کاراکتر باشد." })
      return
    }
    if (password !== confirmPassword) {
      setStatus({ kind: "error", message: "تکرار گذرواژه با گذرواژه یکسان نیست." })
      return
    }

    if (!acceptedTerms) {
      setStatus({ kind: "error", message: "برای ادامه، موافقت با قوانین و مقررات الزامی است." })
      return
    }

    setStatus({ kind: "loading" })

    // هنوز سرویس احراز هویت به پروژه متصل نشده است؛
    // این تأخیر فقط برای نمایش جریان ثبت‌نام پیاده‌سازی شده است.
    await new Promise((resolve) => setTimeout(resolve, 900))

    setStatus({
      kind: "info",
      message: "سرویس ثبت‌نام هنوز متصل نشده است؛ به‌زودی فعال می‌شود.",
    })
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">ساخت حساب کاربری</CardTitle>
        <CardDescription>در کمتر از یک دقیقه به بیزلینک بپیوندید.</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name">نام و نام خانوادگی</Label>
            <div className="relative">
              <User className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="مثلاً: علی رضایی"
                className="ps-9"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={hasError || undefined}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">ایمیل</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                placeholder="you@example.com"
                className="ps-9 text-start"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={hasError || undefined}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">گذرواژه</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                dir="ltr"
                autoComplete="new-password"
                placeholder="••••••••"
                className="ps-9 pe-10 text-start"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={hasError || undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "پنهان کردن گذرواژه" : "نمایش گذرواژه"}
                className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">تکرار گذرواژه</Label>
            <Input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              dir="ltr"
              autoComplete="new-password"
              placeholder="••••••••"
              className="text-start"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              aria-invalid={hasError || undefined}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-0.5 size-4 rounded border-input accent-primary"
            />
            <span>
              با{" "}
              <Link href="#" className="font-medium text-primary hover:underline">
                قوانین و مقررات
              </Link>{" "}
              و{" "}
              <Link href="#" className="font-medium text-primary hover:underline">
                حریم خصوصی
              </Link>{" "}
              بیزلینک موافقم.
            </span>
          </label>

          {status.kind === "error" && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              <AlertCircle className="size-4 shrink-0" />
              {status.message}
            </p>
          )}
          {status.kind === "info" && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary"
            >
              <AlertCircle className="size-4 shrink-0" />
              {status.message}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={status.kind === "loading"}>
            {status.kind === "loading" ? (
              <>
                <LoaderCircle className="animate-spin" />
                در حال ساخت حساب…
              </>
            ) : (
              "ساخت حساب"
            )}
          </Button>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            یا ثبت‌نام با
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button type="button" variant="outline" size="lg">
              <GoogleIcon />
              گوگل
            </Button>
            <Button type="button" variant="outline" size="lg">
              <GitHubIcon />
              گیت‌هاب
            </Button>
          </div>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          از قبل حساب دارید؟{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            وارد شوید
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
