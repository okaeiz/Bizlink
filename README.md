# بیزلینک — Bizlink

> ارتباط هوشمند کسب‌وکارها با متخصصان

**Bizlink** is a Persian (RTL) web platform that connects businesses with verified experts. Businesses post their challenges and experts answer them, earning **credit** and **badges** that build their professional reputation. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui components on top of Base UI.

## Features

- 🏠 **Landing page** — hero, features, how-it-works, FAQ (with `Accordion`), and CTA sections
- 💰 **Pricing** — individual & business plans, challenge levels, plan comparison, FAQ
- 🔐 **Login & Signup** — client-side forms with validation, show/hide password, social buttons (Google / GitHub placeholders)
- 🎨 **Component library** — shadcn-style primitives built on Base UI: `Button`, `Input`, `Label`, `Card`, `Badge`, `Accordion`
- 🇮🇷 **RTL & Persian-first** — `dir="rtl"`, Persian typography via self-hosted **Vazirmatn** (`next/font`), Persian numerals throughout

## Tech Stack

| Layer       | Choice                                                        |
| ----------- | ------------------------------------------------------------- |
| Framework   | [Next.js](https://nextjs.org) 16.3 (App Router, Turbopack)    |
| UI          | React 19, TypeScript (strict)                                 |
| Styling     | [Tailwind CSS](https://tailwindcss.com) v4 + `tw-animate-css` |
| Components  | [shadcn/ui](https://ui.shadcn.com) style on [Base UI](https://base-ui.com) (`@base-ui/react`) |
| Icons       | [lucide-react](https://lucide.dev)                            |
| Fonts       | Vazirmatn (Persian), Geist Mono — self-hosted via `next/font` |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Scripts

| Command        | Description                     |
| -------------- | ------------------------------- |
| `npm run dev`  | Start the dev server (Turbopack) |
| `npm run build`| Create an optimized production build |
| `npm run start`| Start the production server     |
| `npm run lint` | Run ESLint                      |

## Project Structure

```
app/                    # Routes (App Router)
├── page.tsx            # Home / landing page
├── layout.tsx          # Root layout (RTL, fonts, metadata)
├── login/              # Login page + client LoginForm
├── signup/             # Signup page + client SignupForm
├── pricing/            # Pricing page
└── profile/            # Component demo (Accordion + Badge)
components/
├── ui/                 # shadcn-style primitives (Button, Input, Label, Card, Badge, Accordion)
├── layout/             # Shared Header / Footer
└── social-icons.tsx    # Google / GitHub SVG icons
lib/
└── utils.ts            # cn() — clsx + tailwind-merge helper
```

## Routes

| Route      | Description                          |
| ---------- | ------------------------------------ |
| `/`        | Home / landing page                  |
| `/login`   | Login form                           |
| `/signup`  | Signup form                          |
| `/pricing` | Pricing plans & challenge levels     |
| `/profile` | UI components demo                   |

> Note: `/explore`, `/challenges`, and `/about` are linked from the navigation but are not implemented yet. Authentication is not wired to a backend yet — forms validate client-side and will connect to a real auth service soon.

## Repository

- GitHub: [okaeiz/Bizlink](https://github.com/okaeiz/Bizlink)
