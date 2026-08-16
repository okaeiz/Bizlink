import type { Metadata } from "next"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"

import { SignupForm } from "./signup-form"

export const metadata: Metadata = {
  title: "ثبت‌نام",
}

export default function SignupPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
        <SignupForm />
      </main>
      <Footer />
    </div>
  )
}
