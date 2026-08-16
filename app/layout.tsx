import type { Metadata } from "next";
import { Geist_Mono, Vazirmatn } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "بیزلینک | ارتباط هوشمند کسب‌وکارها",
    template: "%s | بیزلینک",
  },
  description:
    "بیزلینک؛ شبکه‌ای برای ارتباط هوشمند کسب‌وکارها و متخصصان. چالش‌های کاری‌تان را مطرح کنید و از تجربه‌ی متخصصان بهره ببرید.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn(
        "h-full",
        "antialiased",
        geistMono.variable,
        vazirmatn.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
