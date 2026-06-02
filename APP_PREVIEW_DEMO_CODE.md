# AppPreviewDemo — FULL Drop-in "Build an App" Demo (end-to-end)

Pixel-perfect, fully self-contained React component. It loops through **all four apps**
end-to-end, each running through **five phases**.

## What it shows
**Four apps, cycled in order:**
1. **MelloRoast** — coffee loyalty / rewards app
2. **Sweet & Co.** — bakery custom-order app
3. **CleanPro** — home-cleaning instant-quote app
4. **FitZone** — gym class-booking app

**Five phases per app:**
- `typing` — the prompt types itself out
- `clicking` — a **mouse cursor** glides down and clicks "Build My App"
- `building` — progress bar + scan line over the phone
- `ready` — finished phone with the **green check badge** + caption
- `launched` — "Your app is live!" with **App Store + Google Play** badges

Then it advances to the next app and repeats forever.

## Requirements
- React 18 (hooks only)
- Tailwind CSS
- **No other dependencies.** All icons + both store badges are inline SVG.
  All animations are inline CSS (no lucide-react, no tailwindcss-animate, no asset imports).

## How to use
1. Save the code below as `AppPreviewDemo.tsx`.
2. Import and render:

```tsx
import AppPreviewDemo from "./AppPreviewDemo";

<AppPreviewDemo />
```

Responsive (`w-full max-w-md mx-auto`), mobile-considered (fixed 180px phone fits all
screens), exact phone border (`rounded-[22px] border-[2.5px] border-gray-300 shadow-xl`),
exact card border (`rounded-2xl border border-gray-200 shadow-sm`), green badge baked in.

## The full code

```tsx
/**
 * AppPreviewDemo — FULL self-contained, drop-in "Build an App" demo.
 *
 * End-to-end animated loop that cycles through FOUR different apps:
 *   1. MelloRoast   — coffee loyalty / rewards app
 *   2. Sweet & Co.  — bakery custom-order app
 *   3. CleanPro     — home-cleaning instant-quote app
 *   4. FitZone      — gym class-booking app
 *
 * Each app runs through FIVE phases:
 *   typing  → a prompt types itself out
 *   clicking→ a mouse cursor glides down and clicks "Build My App"
 *   building→ progress bar + scan line over the phone
 *   ready   → finished phone with the green check badge + caption
 *   launched→ "Your app is live!" with App Store + Google Play badges
 *
 * Then it advances to the next app and repeats forever.
 *
 * Zero external dependencies. Only needs React + Tailwind CSS.
 * All icons + store badges are inline SVG. All animations are inline CSS.
 *
 * USAGE:
 *   import AppPreviewDemo from "./AppPreviewDemo";
 *   <AppPreviewDemo />
 */

import { useState, useEffect, type ReactNode } from "react";

/* ─────────────────────────── inline icons ─────────────────────────── */
function ZapIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2L4.5 12.5H11L11 22L19.5 11.5H13L13 2Z" />
    </svg>
  );
}
function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.2 6.8.6-5.1 4.5 1.5 6.7L12 17.3 5.9 20.5l1.5-6.7L2.3 9.3l6.8-.6L12 2z" />
    </svg>
  );
}
function CursorSVG() {
  return (
    <svg width="18" height="22" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ───────────────────── inline app-store badges ─────────────────────── */
function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 bg-black text-white rounded-lg px-3 py-1.5 ${className}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M16.5 12.6c0-2 1.6-3 1.7-3.05-0.9-1.35-2.35-1.5-2.85-1.55-1.2-0.12-2.35 0.7-2.95 0.7-0.6 0-1.55-0.7-2.55-0.68-1.3 0.02-2.5 0.76-3.18 1.93-1.36 2.35-0.35 5.83 0.97 7.73 0.65 0.93 1.42 1.97 2.42 1.93 0.97-0.04 1.34-0.62 2.51-0.62 1.17 0 1.5 0.62 2.52 0.6 1.04-0.02 1.7-0.95 2.34-1.88 0.74-1.08 1.04-2.12 1.06-2.18-0.02-0.01-2.03-0.78-2.05-3.1zM14.6 6.1c0.53-0.65 0.9-1.55 0.8-2.45-0.77 0.03-1.7 0.51-2.25 1.16-0.49 0.57-0.92 1.49-0.8 2.37 0.86 0.07 1.73-0.44 2.25-1.08z" />
      </svg>
      <div className="leading-none text-left">
        <div className="text-[6px]">Download on the</div>
        <div className="text-[12px] font-semibold -mt-0.5">App Store</div>
      </div>
    </div>
  );
}
function GooglePlayBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 bg-black text-white rounded-lg px-3 py-1.5 ${className}`}>
      <svg width="18" height="20" viewBox="0 0 24 24">
        <path d="M3 2.5v19l11-9.5L3 2.5z" fill="#00D3FF" />
        <path d="M3 2.5l11 9.5 3.2-2.8L5 1.7C4.3 1.3 3.6 1.4 3 2.5z" fill="#00F076" />
        <path d="M3 21.5l11-9.5 3.2 2.8L5 22.3c-0.7 0.4-1.4 0.3-2-0.8z" fill="#FF3A44" />
        <path d="M14 12l3.2-2.8 3.4 1.9c1.1 0.7 1.1 1.9 0 2.6l-3.4 1.9L14 12z" fill="#FFC900" />
      </svg>
      <div className="leading-none text-left">
        <div className="text-[6px] uppercase">Get it on</div>
        <div className="text-[12px] font-semibold -mt-0.5">Google Play</div>
      </div>
    </div>
  );
}

/* ─────────────────────────── prompts ──────────────────────────────── */
type PromptItem = { text: string; app: string; tagline: string; gradient: string };
const PROMPTS: PromptItem[] = [
  { text: "rewards loyal coffee shop regulars", app: "MelloRoast",  tagline: "Loyalty Rewards App", gradient: "from-amber-500 to-orange-500" },
  { text: "lets my bakery take custom orders",  app: "Sweet & Co.", tagline: "Custom Order App",    gradient: "from-pink-500 to-rose-600" },
  { text: "quotes home cleaning jobs instantly", app: "CleanPro",   tagline: "Instant Quote App",   gradient: "from-teal-500 to-cyan-600" },
  { text: "lets gym members book classes",      app: "FitZone",     tagline: "Class Booking App",   gradient: "from-violet-500 to-indigo-600" },
];

/* ─────────────────────────── phone frame ──────────────────────────── */
function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative mx-auto bg-white rounded-[22px] border-[2.5px] border-gray-300 shadow-xl overflow-hidden"
      style={{ width: 180, height: 350 }}
    >
      <div className="flex items-center justify-between px-4 pt-2.5 pb-0.5">
        <span className="text-[8px] font-semibold text-gray-900">9:41</span>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-[4px] rounded-full bg-gray-200" />
        <div className="flex items-center gap-1">
          <div className="flex items-end gap-[2px]">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-[2.5px] rounded-sm bg-gray-900" style={{ height: h }} />
            ))}
          </div>
          <svg width="10" height="9" viewBox="0 0 12 10" fill="none">
            <path d="M6 8.5a1 1 0 100-2 1 1 0 000 2z" fill="#111" />
            <path d="M2.5 5.5a5 5 0 017 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M0.5 3.5a8 8 0 0111 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div className="flex items-center">
            <div className="w-4 h-2 rounded-sm border border-gray-900 relative">
              <div className="absolute inset-[1px] right-[1px] bg-gray-900 rounded-sm" />
            </div>
            <div className="w-[2px] h-1 bg-gray-900 rounded-r-sm -ml-[0.5px]" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 top-[26px] overflow-hidden">{children}</div>
    </div>
  );
}

/* ═══════════════════════ APP SCREEN 1: COFFEE ═════════════════════════ */
function CoffeeAppScreen() {
  const DOTS = [0, 16, 40, 60, 100];
  return (
    <div className="flex flex-col h-full bg-white text-gray-900">
      <div className="px-3 pt-2.5 pb-1.5 flex items-start justify-between">
        <div>
          <p className="text-[13px] font-bold leading-tight">Good morning, Sarah!</p>
          <div className="flex gap-2.5 mt-1">
            <span className="text-[8px] text-gray-500">✉ Inbox</span>
            <span className="text-[8px] text-gray-500">📅 History</span>
          </div>
        </div>
        <span className="text-gray-300 text-sm mt-0.5">⚙</span>
      </div>

      <div className="px-3 pb-1">
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[26px] font-black leading-none">278</span>
            <StarIcon className="w-4 h-4 text-amber-400 mb-0.5" />
          </div>
          <span className="text-[7.5px] text-gray-400 mb-0.5">Rewards options ∨</span>
        </div>
        <p className="text-[7.5px] text-gray-400 -mt-0.5">Star balance</p>

        <div className="relative mt-2 mb-1 h-3 flex items-center">
          <div className="absolute inset-x-0 h-[2px] bg-gray-200 rounded-full" />
          <div className="absolute left-0 h-[2px] w-[57%] bg-amber-400 rounded-full" />
          {DOTS.map((pct, i) => (
            <div key={i}
              className={`absolute w-2 h-2 rounded-full border-2 ${i <= 3 ? "bg-amber-400 border-amber-400" : "bg-white border-gray-300"}`}
              style={{ left: `${pct}%`, transform: "translateX(-50%)" }} />
          ))}
          <div className="absolute w-3 h-3 rounded-full bg-[#00704A] border-2 border-white shadow-sm z-10"
            style={{ left: "57%", transform: "translateX(-50%)" }} />
        </div>
        <div className="flex justify-between">
          {["25", "50", "150", "200", "400"].map((n) => (
            <span key={n} className="text-[6.5px] text-gray-400">{n}</span>
          ))}
        </div>

        <div className="flex gap-2 mt-2">
          <button className="border border-gray-800 rounded-full px-3 py-0.5 text-[8.5px] font-semibold">Details</button>
          <button className="bg-gray-900 text-white rounded-full px-3 py-0.5 text-[8.5px] font-semibold">Redeem</button>
        </div>
      </div>

      <div className="mx-2.5 mt-1 rounded-2xl overflow-hidden relative flex-shrink-0" style={{ height: 68 }}>
        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80" className="absolute inset-0 w-full h-full object-cover" alt="latte" />
        <div className="absolute inset-0 bg-[#1e3932]/80" />
        <span className="absolute top-1.5 left-2 bg-[#00704A] text-white text-[6.5px] font-bold px-1.5 py-0.5 rounded-full">NEW</span>
        <div className="absolute inset-0 flex flex-col justify-center pr-3 pl-20">
          <p className="text-white text-[9px] font-black tracking-wider leading-tight uppercase">Ham, Cheddar</p>
          <p className="text-white text-[9px] font-black tracking-wider leading-none uppercase">&amp; Peppers</p>
          <p className="text-white/60 text-[7px] uppercase tracking-wide mt-0.5">Sous Vide Egg Bites</p>
        </div>
        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=200&q=80" className="absolute left-0 top-0 h-full w-20 object-cover" alt="food" />
      </div>

      <div className="px-3 pt-1.5 flex-1 min-h-0">
        <p className="text-[9.5px] font-bold leading-tight">Ode to the Denver Omelette</p>
        <p className="text-[7.5px] text-gray-400 mt-0.5 leading-relaxed line-clamp-2">Protein-packed Ham, Cheddar &amp; Peppers sous vide egg bites, bursting with classic flavors.</p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <button className="bg-[#00704A] text-white rounded-full px-2.5 py-0.5 text-[7.5px] font-semibold">Details</button>
          <button className="border border-gray-200 text-gray-500 rounded-full px-2.5 py-0.5 text-[7.5px]">Messages</button>
          <button className="ml-auto bg-[#00704A] text-white rounded-full px-3 py-1 text-[8px] font-bold whitespace-nowrap">Pay - $6.43</button>
        </div>
      </div>

      <div className="flex border-t border-gray-100 bg-white flex-shrink-0">
        {[
          { icon: "★", label: "Home", active: true },
          { icon: "🃏", label: "Cards" },
          { icon: "☕", label: "Order" },
          { icon: "🎁", label: "Gift" },
          { icon: "🏪", label: "Stores" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "text-[#00704A]" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-[#00704A] font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ APP SCREEN 2: BAKERY ═════════════════════════ */
function BakeryAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-3 pt-2.5 pb-1 flex items-center gap-2 border-b border-gray-100">
        <span className="text-gray-400 text-sm leading-none">‹</span>
        <p className="text-[13px] font-bold text-gray-900">Food</p>
      </div>

      <div className="flex-1 px-2 pt-3 overflow-hidden">
        <div className="grid grid-cols-2 gap-x-2 gap-y-4">
          {[
            { en: "Plain Bagel", img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=200&q=80" },
            { en: "Buttery Croissant", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80" },
            { en: "Blueberry Muffin", img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=200&q=80" },
            { en: "Banana Walnut Muff", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
          ].map((item) => (
            <div key={item.en} className="flex flex-col items-center gap-1.5">
              <div className="w-[62px] h-[62px] rounded-full overflow-hidden bg-gray-100 shadow-sm">
                <img loading="lazy" decoding="async" src={item.img} className="w-full h-full object-cover" alt={item.en} />
              </div>
              <p className="text-[8.5px] font-medium text-gray-800 text-center leading-tight">{item.en}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 px-3 py-1.5 flex items-center justify-between">
        <div>
          <p className="text-[7px] text-gray-400">Pickup at</p>
          <p className="text-[9px] font-semibold text-gray-900">The Metropolis ∨</p>
        </div>
      </div>

      <div className="flex border-t border-gray-100 bg-white">
        {[
          { icon: "🏠", label: "Home" },
          { icon: "💳", label: "Pay" },
          { icon: "☕", label: "Order", active: true },
          { icon: "🎁", label: "Gift" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "text-[#00704A]" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-[#00704A] font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ APP SCREEN 3: CLEANING ═══════════════════════ */
function CleaningAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="relative flex-shrink-0" style={{ height: 90 }}>
        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80" className="w-full h-full object-cover" alt="clean home" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2 left-3">
          <p className="text-white text-[12px] font-bold leading-tight">Book a Clean</p>
          <p className="text-white/70 text-[8px]">Instant pricing · Same-day available</p>
        </div>
      </div>

      <div className="px-3 pt-2.5 space-y-2 flex-1 overflow-hidden">
        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Choose a service</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Regular Clean", price: "$60", sub: "2–3 hrs", active: true },
            { label: "Deep Clean", price: "$120", sub: "4–5 hrs", active: false },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-2.5 border-2 ${s.active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-100 bg-white"}`}>
              <p className={`text-[9px] font-bold ${s.active ? "text-white" : "text-gray-900"}`}>{s.label}</p>
              <p className={`text-[13px] font-black leading-tight ${s.active ? "text-white" : "text-gray-900"}`}>{s.price}</p>
              <p className={`text-[7.5px] ${s.active ? "text-gray-300" : "text-gray-400"}`}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          {[
            { icon: "📍", label: "Address", val: "123 Main St, Brooklyn" },
            { icon: "📅", label: "Date", val: "Tomorrow · 10:00 AM" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2 bg-gray-50 rounded-xl px-2.5 py-2">
              <span className="text-sm leading-none">{row.icon}</span>
              <div>
                <p className="text-[7px] text-gray-400">{row.label}</p>
                <p className="text-[9px] font-semibold text-gray-900">{row.val}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-2xl px-3 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-[7.5px] text-gray-400">Your instant quote</p>
            <p className="text-[18px] font-black text-white leading-tight">$60.00</p>
          </div>
          <button className="bg-white text-gray-900 text-[9px] font-black px-3 py-1.5 rounded-xl">Book Now</button>
        </div>
      </div>

      <div className="flex border-t border-gray-100 bg-white">
        {[
          { icon: "🏠", label: "Home" },
          { icon: "📋", label: "Book", active: true },
          { icon: "🕐", label: "History" },
          { icon: "👤", label: "Account" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "opacity-100" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-gray-900 font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ APP SCREEN 4: GYM ════════════════════════════ */
function GymAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#0f0f13] text-white">
      <div className="px-3 pt-2.5 pb-2">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-[9px] text-violet-300 mb-0.5">Wednesday · Mar 26</p>
            <p className="text-[13px] font-bold">Today's Classes</p>
          </div>
          <div className="bg-violet-500/20 border border-violet-400/30 rounded-full px-2 py-0.5 mt-0.5">
            <p className="text-[7.5px] text-violet-300 font-bold">PRO</p>
          </div>
        </div>
        <div className="flex gap-1">
          {[{ d: "M", n: "23" }, { d: "T", n: "24" }, { d: "W", n: "25", a: true }, { d: "T", n: "26" }, { d: "F", n: "27" }].map((day) => (
            <div key={day.n} className={`flex-1 rounded-xl py-1.5 flex flex-col items-center ${day.a ? "bg-violet-500" : "bg-white/5"}`}>
              <p className={`text-[7px] ${day.a ? "text-violet-100" : "text-white/30"}`}>{day.d}</p>
              <p className={`text-[9px] font-bold ${day.a ? "text-white" : "text-white/40"}`}>{day.n}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 px-3 space-y-2 overflow-hidden">
        {[
          { name: "HIIT Cardio", time: "9:00 AM", coach: "Mike R.", spots: 3, booked: true, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&q=80" },
          { name: "Yoga Flow", time: "11:30 AM", coach: "Sarah K.", spots: 8, booked: false, img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=120&q=80" },
          { name: "Strength & Lift", time: "6:00 PM", coach: "James T.", spots: 12, booked: false, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=120&q=80" },
        ].map((cls) => (
          <div key={cls.name} className={`rounded-2xl border flex items-center gap-0 overflow-hidden ${cls.booked ? "border-violet-500/40" : "border-white/10"}`}>
            <div className="w-14 h-14 flex-shrink-0 relative">
              <img loading="lazy" decoding="async" src={cls.img} className="w-full h-full object-cover" alt={cls.name} />
              <div className={`absolute inset-0 ${cls.booked ? "bg-violet-500/20" : "bg-black/20"}`} />
            </div>
            <div className={`flex-1 min-w-0 px-2.5 py-2 ${cls.booked ? "bg-violet-500/10" : "bg-white/[0.04]"}`}>
              <p className="text-[10px] font-bold truncate">{cls.name}</p>
              <p className="text-[7.5px] text-white/40">{cls.time} · {cls.coach}</p>
              <p className={`text-[7.5px] font-semibold mt-0.5 ${cls.spots <= 3 ? "text-rose-400" : "text-white/25"}`}>{cls.spots} spots left</p>
            </div>
            <div className={`px-2.5 flex-shrink-0 ${cls.booked ? "bg-violet-500/10" : "bg-white/[0.04]"}`}>
              <button className={`text-[8px] font-bold px-2 py-1 rounded-lg ${cls.booked ? "bg-violet-500 text-white" : "bg-white/10 text-white/50"}`}>
                {cls.booked ? "✓ Booked" : "Book"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex border-t border-white/10 bg-[#111]">
        {[
          { icon: "🏠", label: "Home" },
          { icon: "📅", label: "Classes", active: true },
          { icon: "💪", label: "My Plan" },
          { icon: "👤", label: "Profile" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "opacity-100" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-violet-400 font-semibold" : "text-white/30"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── app screen map ─── */
const PROMPT_SCREENS: Record<string, () => JSX.Element> = {
  "MelloRoast": CoffeeAppScreen,
  "Sweet & Co.": BakeryAppScreen,
  "CleanPro": CleaningAppScreen,
  "FitZone": GymAppScreen,
};

/* ───────────────────────── typing hook ────────────────────────────── */
function useOneShotTyping(text: string, speed = 42, key = 0) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let cancelled = false;
    let i = 0;
    const tick = () => {
      if (cancelled) return;
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) setTimeout(tick, speed + Math.random() * 25);
    };
    const t = setTimeout(tick, 350);
    return () => { cancelled = true; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return displayed;
}

/* ───────────────────────── building view ──────────────────────────── */
function BuildingView({ prompt, cycleKey }: { prompt: PromptItem; cycleKey: number }) {
  const [progress, setProgress] = useState(0);
  const steps = ["Designing screens...", "Wiring up database...", "Adding push alerts...", "Testing on device...", "Packaging app..."];
  const [stepIdx, setStepIdx] = useState(0);
  const AppScreen = PROMPT_SCREENS[prompt.app];

  useEffect(() => {
    setProgress(0); setStepIdx(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 2.2, 100);
        setStepIdx(Math.min(Math.floor((next / 100) * steps.length), steps.length - 1));
        return next;
      });
    }, 70);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cycleKey]);

  return (
    <div className="flex flex-col items-center gap-2.5 apd-fade-in">
      <div className="relative">
        <PhoneFrame>
          <div className={`absolute inset-0 bg-gradient-to-br ${prompt.gradient} opacity-20 transition-opacity duration-500`} />
          <div style={{ opacity: Math.min((progress - 20) / 30, 1), transition: "opacity 0.5s" }} className="h-full">
            <AppScreen />
          </div>
          {progress < 95 && (
            <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-60"
              style={{ top: `${progress}%`, transition: "top 0.07s linear" }} />
          )}
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${prompt.gradient} opacity-20 blur-2xl -z-10 scale-110`} />
      </div>
      <div className="w-full max-w-[180px] space-y-1.5">
        <div className="flex justify-between items-center">
          <p className="text-xs font-semibold text-gray-900">{prompt.app}</p>
          <p className="text-xs font-bold text-gray-400">{Math.round(progress)}%</p>
        </div>
        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div className={`h-full rounded-full bg-gradient-to-r ${prompt.gradient} transition-all duration-[70ms]`} style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[10px] text-gray-400">{steps[stepIdx]}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── ready view ─────────────────────────────── */
function ReadyView({ prompt }: { prompt: PromptItem }) {
  const AppScreen = PROMPT_SCREENS[prompt.app];
  return (
    <div className="flex flex-col items-center gap-3 apd-fade-up">
      <div className="relative">
        <PhoneFrame>
          <AppScreen />
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${prompt.gradient} opacity-25 blur-2xl -z-10 scale-110`} />
        <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
          <CheckIcon className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-semibold text-gray-900">{prompt.app} · {prompt.tagline}</p>
        <p className="text-[10px] text-gray-400 mt-0.5">Built in ~90 minutes</p>
      </div>
    </div>
  );
}

/* ───────────────────────── launched view ──────────────────────────── */
function LaunchedView({ prompt }: { prompt: PromptItem }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 gap-5 apd-zoom-in">
      <div className="relative flex items-center justify-center">
        <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${prompt.gradient} opacity-15 blur-xl absolute`} />
        <div className="text-5xl leading-none apd-bounce">🎉</div>
      </div>

      <div className="text-center space-y-1">
        <p className="text-xl font-black text-gray-900 leading-tight">Your app is live!</p>
        <p className="text-sm font-semibold text-gray-500">{prompt.app}</p>
        <p className="text-xs text-gray-500">Now available on both stores</p>
      </div>

      <div className="flex gap-2.5">
        <AppStoreBadge className="h-10" />
        <GooglePlayBadge className="h-10" />
      </div>

      <p className="text-[10px] text-gray-400">Grunt submitted both in one click</p>
    </div>
  );
}

/* ───────────────────────────── phases ─────────────────────────────── */
type Phase = "typing" | "clicking" | "building" | "ready" | "launched";
const PHASE_ORDER: Phase[] = ["typing", "clicking", "building", "ready", "launched"];
const PHASE_DURATIONS: Record<Phase, number> = {
  typing: 3200,
  clicking: 1300,
  building: 4000,
  ready: 2800,
  launched: 3000,
};

/* ─────────────────────────── main component ───────────────────────── */
export default function AppPreviewDemo() {
  const [phase, setPhase] = useState<Phase>("typing");
  const [promptIdx, setPromptIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const prompt = PROMPTS[promptIdx % PROMPTS.length];
  const typingText = useOneShotTyping(prompt.text, 42, cycleKey);

  const [cursorX, setCursorX] = useState(50);
  const [cursorY, setCursorY] = useState(40);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  /* mouse-movement choreography */
  useEffect(() => {
    if (phase === "clicking") {
      setCursorVisible(true);
      setCursorX(50); setCursorY(20);
      const t1 = setTimeout(() => { setCursorX(50); setCursorY(75); }, 150);
      const t2 = setTimeout(() => setClicking(true), 850);
      const t3 = setTimeout(() => { setClicking(false); setCursorVisible(false); }, 1100);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else {
      setCursorVisible(false); setClicking(false);
    }
  }, [phase, cycleKey]);

  /* phase advancer — loops through every app */
  useEffect(() => {
    const t = setTimeout(() => {
      const idx = PHASE_ORDER.indexOf(phase);
      if (idx < PHASE_ORDER.length - 1) {
        setPhase(PHASE_ORDER[idx + 1]);
      } else {
        setPromptIdx((p) => (p + 1) % PROMPTS.length);
        setCycleKey((k) => k + 1);
        setPhase("typing");
      }
    }, PHASE_DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  const showPhone = phase === "building" || phase === "ready";
  const showLaunched = phase === "launched";

  return (
    /* OUTER CARD — exact border + sizing. Responsive: w-full + max-w-md. */
    <div className="w-full max-w-md mx-auto rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
      <style>{`
        @keyframes apdFadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes apdFadeUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes apdZoomIn { from { opacity: 0; transform: scale(.95) } to { opacity: 1; transform: scale(1) } }
        @keyframes apdBlink  { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
        @keyframes apdBounce { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
        .apd-fade-in { animation: apdFadeIn .3s ease-out }
        .apd-fade-up { animation: apdFadeUp .4s ease-out }
        .apd-zoom-in { animation: apdZoomIn .5s ease-out }
        .apd-caret   { animation: apdBlink 1s step-end infinite }
        .apd-bounce  { animation: apdBounce 1s ease-in-out infinite }
      `}</style>

      <div className="relative bg-white overflow-hidden" style={{ height: 460 }}>
        {/* ── INPUT VIEW (typing + cursor click) ── */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-6 transition-all duration-500 ${showPhone || showLaunched ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"}`}>
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-medium">
              <ZapIcon className="w-3 h-3" />
              Built in ~90 minutes
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Build Your App</h1>
            <p className="text-gray-500 text-sm">Describe what your business needs. Grunt will build it.</p>
          </div>

          <div className="w-full max-w-xs space-y-3 relative">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900 mb-3">I want to build an app that</p>
              <div className="relative pb-3">
                <p className="text-base font-semibold text-center text-gray-500 min-h-[1.5rem]">
                  {typingText}
                  {phase === "typing" && (
                    <span className="apd-caret inline-block w-[2px] h-[1em] bg-gray-400 ml-0.5 align-text-bottom" />
                  )}
                </p>
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r ${prompt.gradient}`} />
              </div>
            </div>

            {/* floating cursor */}
            {cursorVisible && (
              <div className="absolute pointer-events-none z-10"
                style={{
                  left: `${cursorX}%`, top: `${cursorY}%`,
                  transition: "left 0.55s cubic-bezier(0.4,0,0.2,1), top 0.55s cubic-bezier(0.4,0,0.2,1)",
                  transform: "translate(-50%, -50%)",
                }}>
                <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
                  <CursorSVG />
                </div>
              </div>
            )}

            <div className="flex justify-center">
              <button className={`h-11 px-8 text-sm bg-gradient-to-r ${prompt.gradient} text-white shadow-lg rounded-xl inline-flex items-center gap-2 font-semibold transition-transform duration-75 ${clicking ? "scale-95" : "scale-100"}`}>
                Build My App <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ── PHONE VIEW (building + ready) ── */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center px-4 py-4 transition-all duration-500 ${showPhone ? "opacity-100" : "opacity-0 pointer-events-none translate-y-4"}`}>
          <div key={`${phase}-${cycleKey}`} className="w-full flex flex-col items-center gap-4">
            {phase === "building" && <BuildingView prompt={prompt} cycleKey={cycleKey} />}
            {phase === "ready" && <ReadyView prompt={prompt} />}
          </div>
        </div>

        {/* ── LAUNCHED VIEW ── */}
        <div className={`absolute inset-0 transition-all duration-500 ${showLaunched ? "opacity-100" : "opacity-0 pointer-events-none scale-95"}`}>
          {showLaunched && <LaunchedView key={`launched-${cycleKey}`} prompt={prompt} />}
        </div>
      </div>
    </div>
  );
}

```
