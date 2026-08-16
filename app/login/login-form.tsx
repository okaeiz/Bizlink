"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { AlertCircle, Eye, EyeOff, LoaderCircle, Lock, Mail } from "lucide-react"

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
import { GitHubIcon, GoogleIcon } from "@/components/social-icons"

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "info"; message: string }

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: "idle" })

  const hasError = status.kind === "error"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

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

    setStatus({ kind: "loading" })

    // هنوز سرویس احراز هویت به پروژه متصل نشده است؛
    // این تأخیر فقط برای نمایش جریان ورود پیاده‌سازی شده است.
    await new Promise((resolve) => setTimeout(resolve, 900))

    setStatus({
      kind: "info",
      message: "سرویس احراز هویت هنوز متصل نشده است؛ به‌زودی فعال می‌شود.",
    })
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">ورود به حساب</CardTitle>
        <CardDescription>به بیزلینک خوش آمدید؛ لطفاً وارد شوید.</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                autoComplete="current-password"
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

          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="size-4 rounded border-input accent-primary"
              />
              مرا به خاطر بسپار
            </label>
            <Link href="#" className="text-sm font-medium text-primary hover:underline">
              گذرواژه را فراموش کرده‌اید؟
            </Link>
          </div>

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
                در حال ورود…
              </>
            ) : (
              "ورود"
            )}
          </Button>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            یا ورود با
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
          حساب کاربری ندارید؟{" "}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            ثبت‌نام کنید
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
