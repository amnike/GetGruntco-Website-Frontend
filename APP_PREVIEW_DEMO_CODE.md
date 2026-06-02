# AppPreviewDemo — Drop-in Phone Mockup (with mouse animation)

Pixel-perfect, fully self-contained React component that reproduces the
"CleanPro · Instant Quote App" phone preview, including:

- Typing animation ("quotes home cleaning jobs instantly")
- A **moving mouse cursor** that glides down and clicks "Build My App"
- A build-progress phase (scan line + tatus text)
- The finished phone with the **green check badge** and "Book a Clean" screen
- Then it loops forever

## Requirements
- React 18 (uses hooks only)
- Tailwind CSS
- **No other dependencies.** Icons are inline SVG. Animations are inline CSS.
  No lucide-react, no tailwindcss-animate, no asset imports.

## How to use
1. Save the code below as `AppPreviewDemo.tsx`.
2. Import and render it:

```tsx
import AppPreviewDemo from "./AppPreviewDemo";

<AppPreviewDemo />
```

The outer card border (`rounded-2xl border border-gray-200 shadow-sm`),
sizing (`max-w-md`, `height: 420`), phone frame border
(`rounded-[22px] border-[2.5px] border-gray-300 shadow-xl`, 180x350),
and green badge are all baked in. It is responsive: `w-full max-w-md mx-auto`
so it shrinks on mobile and caps on desktop. The phone is a fixed 180px which
fits all screens.

## The full code

```tsx
/**
 * AppPreviewDemo — self-contained, drop-in phone-mockup demo.
 *
 * Renders the exact "CleanPro · Instant Quote App" preview card with:
 *   - typing animation ("quotes home cleaning jobs instantly")
 *   - a moving mouse cursor that glides down and clicks "Build My App"
 *   - a build-progress phase
 *   - the finished phone (green check badge, Book a Clean screen)
 *   - then it loops forever
 *
 * Zero external dependencies. Only needs React + Tailwind CSS.
 * Icons are inline SVG, animations are inline <style> + inline transitions.
 *
 * USAGE:
 *   import AppPreviewDemo from "./AppPreviewDemo";
 *   <AppPreviewDemo />
 *
 * The outer card border + sizing is baked in. Just drop it anywhere.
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
function CursorSVG() {
  return (
    <svg width="18" height="22" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────── phone frame ──────────────────────────── */
function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative mx-auto bg-white rounded-[22px] border-[2.5px] border-gray-300 shadow-xl overflow-hidden"
      style={{ width: 180, height: 350 }}
    >
      {/* status bar */}
      <div className="flex items-center justify-between px-4 pt-2.5 pb-0.5">
        <span className="text-[8px] font-semibold text-gray-900">9:41</span>
        {/* notch pill */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-[4px] rounded-full bg-gray-200" />
        <div className="flex items-center gap-1">
          {/* signal */}
          <div className="flex items-end gap-[2px]">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-[2.5px] rounded-sm bg-gray-900" style={{ height: h }} />
            ))}
          </div>
          {/* wifi */}
          <svg width="10" height="9" viewBox="0 0 12 10" fill="none">
            <path d="M6 8.5a1 1 0 100-2 1 1 0 000 2z" fill="#111" />
            <path d="M2.5 5.5a5 5 0 017 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M0.5 3.5a8 8 0 0111 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {/* battery */}
          <div className="flex items-center">
            <div className="w-4 h-2 rounded-sm border border-gray-900 relative">
              <div className="absolute inset-[1px] right-[1px] bg-gray-900 rounded-sm" />
            </div>
            <div className="w-[2px] h-1 bg-gray-900 rounded-r-sm -ml-[0.5px]" />
          </div>
        </div>
      </div>
      {/* app content */}
      <div className="absolute inset-0 top-[26px] overflow-hidden">{children}</div>
    </div>
  );
}

/* ───────────────────── cleaning app screen ────────────────────────── */
function CleaningAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* hero image */}
      <div className="relative flex-shrink-0" style={{ height: 90 }}>
        <img
          loading="lazy"
          decoding="async"
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80"
          className="w-full h-full object-cover"
          alt="clean home"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2 left-3">
          <p className="text-white text-[12px] font-bold leading-tight">Book a Clean</p>
          <p className="text-white/70 text-[8px]">Instant pricing · Same-day available</p>
        </div>
      </div>

      {/* services */}
      <div className="px-3 pt-2.5 space-y-2 flex-1 overflow-hidden">
        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Choose a service</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Regular Clean", price: "$60", sub: "2–3 hrs", active: true },
            { label: "Deep Clean", price: "$120", sub: "4–5 hrs", active: false },
          ].map((s) => (
            <div
              key={s.label}
              className={`rounded-2xl p-2.5 border-2 ${s.active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-100 bg-white"}`}
            >
              <p className={`text-[9px] font-bold ${s.active ? "text-white" : "text-gray-900"}`}>{s.label}</p>
              <p className={`text-[13px] font-black leading-tight ${s.active ? "text-white" : "text-gray-900"}`}>{s.price}</p>
              <p className={`text-[7.5px] ${s.active ? "text-gray-300" : "text-gray-400"}`}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* details */}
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

        {/* CTA */}
        <div className="bg-gray-900 rounded-2xl px-3 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-[7.5px] text-gray-400">Your instant quote</p>
            <p className="text-[18px] font-black text-white leading-tight">$60.00</p>
          </div>
          <button className="bg-white text-gray-900 text-[9px] font-black px-3 py-1.5 rounded-xl">Book Now</button>
        </div>
      </div>

      {/* bottom nav */}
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
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return displayed;
}

/* ───────────────────────── building view ──────────────────────────── */
function BuildingView({ cycleKey }: { cycleKey: number }) {
  const [progress, setProgress] = useState(0);
  const steps = ["Designing screens...", "Wiring up database...", "Adding push alerts...", "Testing on device...", "Packaging app..."];
  const [stepIdx, setStepIdx] = useState(0);
  const gradient = "from-teal-500 to-cyan-600";

  useEffect(() => {
    setProgress(0);
    setStepIdx(0);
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
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 transition-opacity duration-500`} />
          <div style={{ opacity: Math.min((progress - 20) / 30, 1), transition: "opacity 0.5s" }} className="h-full">
            <CleaningAppScreen />
          </div>
          {progress < 95 && (
            <div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-60"
              style={{ top: `${progress}%`, transition: "top 0.07s linear" }}
            />
          )}
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${gradient} opacity-20 blur-2xl -z-10 scale-110`} />
      </div>
      <div className="w-full max-w-[180px] space-y-1.5">
        <div className="flex justify-between items-center">
          <p className="text-xs font-semibold text-gray-900">CleanPro</p>
          <p className="text-xs font-bold text-gray-400">{Math.round(progress)}%</p>
        </div>
        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-[70ms]`} style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[10px] text-gray-400">{steps[stepIdx]}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── ready view ─────────────────────────────── */
function ReadyView() {
  const gradient = "from-teal-500 to-cyan-600";
  return (
    <div className="flex flex-col items-center gap-3 apd-fade-up">
      <div className="relative">
        <PhoneFrame>
          <CleaningAppScreen />
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${gradient} opacity-25 blur-2xl -z-10 scale-110`} />
        {/* green ready badge */}
        <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
          <CheckIcon className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-semibold text-gray-900">CleanPro · Instant Quote App</p>
        <p className="text-[10px] text-gray-400 mt-0.5">Built in ~90 minutes</p>
      </div>
    </div>
  );
}

/* ───────────────────────────── phases ─────────────────────────────── */
type Phase = "typing" | "clicking" | "building" | "ready";
const PHASE_ORDER: Phase[] = ["typing", "clicking", "building", "ready"];
const PHASE_DURATIONS: Record<Phase, number> = {
  typing: 3200,
  clicking: 1300,
  building: 4000,
  ready: 3200,
};

/* ─────────────────────────── main component ───────────────────────── */
export default function AppPreviewDemo() {
  const PROMPT_TEXT = "quotes home cleaning jobs instantly";
  const gradient = "from-teal-500 to-cyan-600";

  const [phase, setPhase] = useState<Phase>("typing");
  const [cycleKey, setCycleKey] = useState(0);
  const typingText = useOneShotTyping(PROMPT_TEXT, 42, cycleKey);

  const [cursorX, setCursorX] = useState(50);
  const [cursorY, setCursorY] = useState(40);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  /* mouse-movement choreography */
  useEffect(() => {
    if (phase === "clicking") {
      setCursorVisible(true);
      setCursorX(50);
      setCursorY(20);
      const t1 = setTimeout(() => {
        setCursorX(50);
        setCursorY(75);
      }, 150);
      const t2 = setTimeout(() => setClicking(true), 850);
      const t3 = setTimeout(() => {
        setClicking(false);
        setCursorVisible(false);
      }, 1100);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else {
      setCursorVisible(false);
      setClicking(false);
    }
  }, [phase, cycleKey]);

  /* phase advancer */
  useEffect(() => {
    const t = setTimeout(() => {
      const idx = PHASE_ORDER.indexOf(phase);
      if (idx < PHASE_ORDER.length - 1) {
        setPhase(PHASE_ORDER[idx + 1]);
      } else {
        setCycleKey((k) => k + 1);
        setPhase("typing");
      }
    }, PHASE_DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  const showPhone = phase === "building" || phase === "ready";

  return (
    /* OUTER CARD — exact border + sizing. w-full so it's responsive,
       max-w caps it on desktop, fixed height keeps the layout stable. */
    <div className="w-full max-w-md mx-auto rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
      {/* scoped animations so the file needs no Tailwind plugins */}
      <style>{`
        @keyframes apdFadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes apdFadeUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes apdBlink { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
        .apd-fade-in { animation: apdFadeIn .3s ease-out }
        .apd-fade-up { animation: apdFadeUp .4s ease-out }
        .apd-caret { animation: apdBlink 1s step-end infinite }
      `}</style>

      <div className="relative bg-white overflow-hidden" style={{ height: 420 }}>
        {/* ── INPUT VIEW (typing + cursor click) ── */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-6 transition-all duration-500 ${
            showPhone ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"
          }`}
        >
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
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r ${gradient}`} />
              </div>
            </div>

            {/* floating cursor */}
            {cursorVisible && (
              <div
                className="absolute pointer-events-none z-10"
                style={{
                  left: `${cursorX}%`,
                  top: `${cursorY}%`,
                  transition: "left 0.55s cubic-bezier(0.4,0,0.2,1), top 0.55s cubic-bezier(0.4,0,0.2,1)",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
                  <CursorSVG />
                </div>
              </div>
            )}

            <div className="flex justify-center">
              <button
                className={`h-11 px-8 text-sm bg-gradient-to-r ${gradient} text-white shadow-lg rounded-xl inline-flex items-center gap-2 font-semibold transition-transform duration-75 ${
                  clicking ? "scale-95" : "scale-100"
                }`}
              >
                Build My App <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ── PHONE VIEW (building + ready) ── */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-4 py-4 transition-all duration-500 ${
            showPhone ? "opacity-100" : "opacity-0 pointer-events-none translate-y-4"
          }`}
        >
          <div key={`${phase}-${cycleKey}`} className="w-full flex flex-col items-center gap-4">
            {phase === "building" && <BuildingView cycleKey={cycleKey} />}
            {phase === "ready" && <ReadyView />}
          </div>
        </div>
      </div>
    </div>
  );
}

```
