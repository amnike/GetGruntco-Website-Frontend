import { useState, useEffect, type ReactNode } from "react";
import { Zap, ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";

/* ─── prompts ─────────────────────────────────────────────── */
const PROMPTS = [
  { text: "rewards loyal coffee shop regulars",  app: "MelloRoast",   tagline: "Loyalty Rewards App",   gradient: "from-amber-500 to-orange-500" },
  { text: "lets my bakery take custom orders",   app: "Sweet & Co.",  tagline: "Custom Order App",      gradient: "from-pink-500 to-rose-600" },
  { text: "quotes home cleaning jobs instantly", app: "CleanPro",     tagline: "Instant Quote App",     gradient: "from-teal-500 to-cyan-600" },
  { text: "lets gym members book classes",       app: "FitZone",      tagline: "Class Booking App",     gradient: "from-violet-500 to-indigo-600" },
];

/* ─── app screens ─────────────────────────────────────────── */

function BottomNav({ tabs, active, dark }: { tabs: { icon: string; label: string }[]; active: number; dark?: boolean }) {
  return (
    <div className={`flex border-t ${dark ? "border-white/10 bg-[#111]" : "border-gray-100 bg-white"}`}>
      {tabs.map((t, i) => (
        <div key={t.label} className="flex-1 flex flex-col items-center py-1.5 gap-0.5">
          <span className={`text-base leading-none ${i === active ? (dark ? "opacity-100" : "opacity-100") : "opacity-30"}`}>{t.icon}</span>
          <span className={`text-[7px] font-medium ${i === active ? (dark ? "text-amber-400" : "text-gray-900") : (dark ? "text-white/30" : "text-gray-400")}`}>{t.label}</span>
        </div>
      ))}
    </div>
  );
}

function CoffeeAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#111] text-white">
      {/* Header */}
      <div className="px-4 pt-3 pb-4">
        <p className="text-[9px] text-white/50 mb-0.5">Good morning ☀️</p>
        <p className="text-base font-bold leading-tight">Sarah</p>
        <div className="flex gap-3 mt-1.5">
          <span className="text-[9px] text-white/50 border-b border-white/20 pb-0.5">Profile</span>
          <span className="text-[9px] text-white/50 border-b border-white/20 pb-0.5">Inbox</span>
        </div>
      </div>
      {/* Rewards section */}
      <div className="mx-3 rounded-2xl bg-[#1c1c1e] border border-white/10 p-3 space-y-2">
        <p className="text-[8px] font-bold tracking-widest text-white/40 uppercase">MelloRoast Rewards™</p>
        <p className="text-[11px] font-bold text-amber-400">Gold Member</p>
        <div>
          <div className="flex items-baseline gap-1">
            <p className="text-2xl font-black">342</p>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <p className="text-[10px] text-white/60 ml-1">→ 2 free drinks</p>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[57%] rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
          </div>
          <div className="flex justify-between mt-1">
            <p className="text-[8px] text-white/40">342 / 600 ★</p>
            <p className="text-[8px] text-amber-400">258 more to Platinum</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="border border-white/20 rounded-full px-3 py-1 text-[9px] font-medium">Reward ★</button>
          <button className="border border-white/20 rounded-full px-3 py-1 text-[9px] font-medium">Member benefits</button>
        </div>
      </div>
      {/* Pay card */}
      <div className="mx-3 mt-2 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-3 flex items-center justify-between">
        <div>
          <p className="text-[8px] text-amber-100 font-medium">App balance</p>
          <p className="text-base font-black">$24.50</p>
        </div>
        <button className="bg-white/20 text-white border border-white/30 rounded-xl px-3 py-1.5 text-[9px] font-bold">Pay in store</button>
      </div>
      <div className="flex-1" />
      <BottomNav dark tabs={[{ icon: "🏠", label: "Home" }, { icon: "💳", label: "Pay" }, { icon: "☕", label: "Order" }, { icon: "🎁", label: "Gift" }, { icon: "🏪", label: "Stores" }]} active={0} />
    </div>
  );
}

function BakeryAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-gray-400 text-sm">←</span>
          <p className="text-base font-bold text-gray-900">Menu</p>
        </div>
        <div className="flex gap-3 overflow-x-hidden">
          {["Featured", "Cakes", "Pastries", "Cookies"].map((c, i) => (
            <span key={c} className={`text-[9px] font-semibold pb-1 whitespace-nowrap ${i === 0 ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400"}`}>{c}</span>
          ))}
        </div>
      </div>
      {/* Product grid */}
      <div className="flex-1 px-3 pt-2 overflow-hidden">
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: "Custom Cake",       price: "$45", emoji: "🎂", tag: "Popular" },
            { name: "Butter Croissant",  price: "$4.50", emoji: "🥐", tag: "" },
            { name: "Blueberry Muffin",  price: "$3.50", emoji: "🫐", tag: "New" },
            { name: "Cinnamon Roll",     price: "$5.00", emoji: "🍥", tag: "" },
          ].map((item) => (
            <div key={item.name} className="rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm">
              <div className="bg-gray-50 h-16 flex items-center justify-center relative">
                <span className="text-4xl">{item.emoji}</span>
                {item.tag && <span className="absolute top-1.5 right-1.5 bg-gray-900 text-white text-[7px] font-bold px-1.5 py-0.5 rounded-full">{item.tag}</span>}
              </div>
              <div className="px-2 py-1.5">
                <p className="text-[9px] font-semibold text-gray-900 leading-tight">{item.name}</p>
                <p className="text-[9px] font-bold text-gray-600">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav tabs={[{ icon: "🏠", label: "Home" }, { icon: "🍽️", label: "Menu" }, { icon: "🛒", label: "Cart" }, { icon: "👤", label: "Account" }]} active={1} />
    </div>
  );
}

function CleaningAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 pt-3 pb-3">
        <p className="text-[9px] text-gray-400 mb-0.5">New booking</p>
        <p className="text-base font-bold text-gray-900">Book a Clean</p>
      </div>
      <div className="flex-1 px-3 space-y-2 overflow-hidden">
        {/* Services */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Regular Clean", icon: "🧹", price: "$60", sub: "2–3 hrs", active: true },
            { label: "Deep Clean",    icon: "✨", price: "$120", sub: "4–5 hrs", active: false },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-3 border-2 ${s.active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-100 bg-white"}`}>
              <span className="text-2xl">{s.icon}</span>
              <p className={`text-[9px] font-bold mt-1 ${s.active ? "text-white" : "text-gray-900"}`}>{s.label}</p>
              <p className={`text-[10px] font-black ${s.active ? "text-white" : "text-gray-900"}`}>{s.price}</p>
              <p className={`text-[8px] ${s.active ? "text-gray-300" : "text-gray-400"}`}>{s.sub}</p>
            </div>
          ))}
        </div>
        {/* Details */}
        <div className="space-y-1.5">
          {[
            { icon: "📍", label: "Address", val: "123 Main St, Brooklyn" },
            { icon: "📅", label: "Date & Time", val: "Tomorrow · 10:00 AM" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-3 py-2.5">
              <span className="text-sm">{row.icon}</span>
              <div>
                <p className="text-[8px] text-gray-400">{row.label}</p>
                <p className="text-[10px] font-semibold text-gray-900">{row.val}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Quote */}
        <div className="bg-gray-900 rounded-2xl px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-[8px] text-gray-400">Your instant quote</p>
            <p className="text-xl font-black text-white">$60.00</p>
          </div>
          <button className="bg-white text-gray-900 text-[10px] font-black px-4 py-2 rounded-xl">Book Now</button>
        </div>
      </div>
      <BottomNav tabs={[{ icon: "🏠", label: "Home" }, { icon: "📋", label: "Book" }, { icon: "🕐", label: "History" }, { icon: "👤", label: "Account" }]} active={1} />
    </div>
  );
}

function GymAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#0f0f13] text-white">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-gradient-to-b from-violet-600/30 to-transparent">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-[9px] text-violet-300">Wednesday · 3 classes booked</p>
            <p className="text-base font-bold">Today's Classes</p>
          </div>
          <div className="bg-violet-500/20 border border-violet-500/30 rounded-full px-2 py-0.5">
            <p className="text-[8px] text-violet-300 font-bold">PRO</p>
          </div>
        </div>
        {/* Date strip */}
        <div className="flex gap-1">
          {[{ d: "M", n: "12" }, { d: "T", n: "13" }, { d: "W", n: "14", active: true }, { d: "T", n: "15" }, { d: "F", n: "16" }].map((day) => (
            <div key={day.n} className={`flex-1 rounded-xl py-1.5 flex flex-col items-center ${day.active ? "bg-violet-500" : "bg-white/5"}`}>
              <p className={`text-[7px] ${day.active ? "text-violet-100" : "text-white/30"}`}>{day.d}</p>
              <p className={`text-[10px] font-bold ${day.active ? "text-white" : "text-white/50"}`}>{day.n}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Classes */}
      <div className="flex-1 px-3 space-y-2 overflow-hidden">
        {[
          { name: "HIIT Cardio",     time: "9:00 AM",  coach: "Mike R.",  spots: 3,  emoji: "🔥", booked: true },
          { name: "Yoga Flow",       time: "11:30 AM", coach: "Sarah K.", spots: 8,  emoji: "🧘", booked: false },
          { name: "Strength & Lift", time: "6:00 PM",  coach: "James T.", spots: 12, emoji: "💪", booked: false },
        ].map((cls) => (
          <div key={cls.name} className={`rounded-2xl border p-3 flex items-center gap-3 ${cls.booked ? "border-violet-500/40 bg-violet-500/10" : "border-white/8 bg-white/4"}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl ${cls.booked ? "bg-violet-500" : "bg-white/8"}`}>
              {cls.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold truncate">{cls.name}</p>
              <p className="text-[8px] text-white/40">{cls.time} · {cls.coach}</p>
              <p className={`text-[8px] font-semibold mt-0.5 ${cls.spots <= 3 ? "text-rose-400" : "text-white/30"}`}>{cls.spots} spots left</p>
            </div>
            <button className={`text-[9px] font-bold px-3 py-1.5 rounded-xl flex-shrink-0 ${cls.booked ? "bg-violet-500 text-white" : "bg-white/10 text-white/60"}`}>
              {cls.booked ? "Booked ✓" : "Book"}
            </button>
          </div>
        ))}
      </div>
      <BottomNav dark tabs={[{ icon: "🏠", label: "Home" }, { icon: "📅", label: "Classes" }, { icon: "💪", label: "My Plan" }, { icon: "👤", label: "Profile" }]} active={1} />
    </div>
  );
}

/* ─── phone frame ─────────────────────────────────────────── */
function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto bg-white rounded-[2.5rem] border-2 border-gray-200 shadow-xl overflow-hidden" style={{ width: 180, height: 350 }}>
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-2.5 pb-0.5">
        <span className="text-[8px] font-semibold text-gray-900">9:41</span>
        {/* Notch pill */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-[4px] rounded-full bg-gray-200" />
        <div className="flex items-center gap-1">
          {/* Signal bars */}
          <div className="flex items-end gap-[2px]">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-[2.5px] rounded-sm bg-gray-900" style={{ height: h }} />
            ))}
          </div>
          {/* Wifi */}
          <svg width="10" height="9" viewBox="0 0 12 10" fill="none">
            <path d="M6 8.5a1 1 0 100-2 1 1 0 000 2z" fill="#111"/>
            <path d="M2.5 5.5a5 5 0 017 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M0.5 3.5a8 8 0 0111 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {/* Battery */}
          <div className="flex items-center">
            <div className="w-4 h-2 rounded-sm border border-gray-900 relative">
              <div className="absolute inset-[1px] right-[1px] bg-gray-900 rounded-sm" />
            </div>
            <div className="w-[2px] h-1 bg-gray-900 rounded-r-sm -ml-[0.5px]" />
          </div>
        </div>
      </div>
      {/* App content */}
      <div className="absolute inset-0 top-[26px] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/* ─── building overlay ────────────────────────────────────── */
function BuildingView({ prompt, cycleKey }: { prompt: typeof PROMPTS[0]; cycleKey: number }) {
  const [progress, setProgress] = useState(0);
  const steps = ["Designing screens...", "Wiring up database...", "Adding push alerts...", "Testing on device...", "Packaging app..."];
  const [stepIdx, setStepIdx] = useState(0);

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

  const AppScreen = PROMPT_SCREENS[prompt.app];

  return (
    <div className="flex flex-col items-center gap-2.5 animate-in fade-in duration-300">
      <div className="relative">
        <PhoneFrame>
          <div className={`absolute inset-0 bg-gradient-to-br ${prompt.gradient} opacity-20 transition-opacity duration-500`} />
          <div style={{ opacity: Math.min((progress - 20) / 30, 1), transition: "opacity 0.5s" }} className="h-full">
            <AppScreen />
          </div>
          {/* Build scan line */}
          {progress < 95 && (
            <div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-60"
              style={{ top: `${progress}%`, transition: "top 0.07s linear" }}
            />
          )}
        </PhoneFrame>
        {/* Glow */}
        <div className={`absolute inset-0 rounded-[3rem] bg-gradient-to-br ${prompt.gradient} opacity-20 blur-2xl -z-10 scale-110`} />
      </div>
      {/* Progress */}
      <div className="w-full max-w-[180px] space-y-1.5">
        <div className="flex justify-between items-center">
          <p className="text-xs font-semibold text-foreground">{prompt.app}</p>
          <p className="text-xs font-bold text-muted-foreground">{Math.round(progress)}%</p>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className={`h-full rounded-full bg-gradient-to-r ${prompt.gradient} transition-all duration-[70ms]`}
            style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[10px] text-muted-foreground">{steps[stepIdx]}</p>
      </div>
    </div>
  );
}

/* ─── ready view ──────────────────────────────────────────── */
function ReadyView({ prompt }: { prompt: typeof PROMPTS[0] }) {
  const AppScreen = PROMPT_SCREENS[prompt.app];
  return (
    <div className="flex flex-col items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-400">
      <div className="relative">
        <PhoneFrame>
          <AppScreen />
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[3rem] bg-gradient-to-br ${prompt.gradient} opacity-25 blur-2xl -z-10 scale-110`} />
        {/* Ready badge */}
        <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-bold text-foreground">Your app is ready! 🎉</p>
        <p className="text-xs text-muted-foreground">Submit to both stores in one tap</p>
      </div>
      <div className="flex gap-2 w-full max-w-[180px]">
        <div className="flex-1 flex items-center gap-1.5 rounded-xl bg-black text-white px-2 py-1.5 justify-center">
          <SiAppstore className="w-3.5 h-3.5 flex-shrink-0" />
          <div>
            <p className="text-[7px] text-white/60 leading-none">Download on the</p>
            <p className="text-[9px] font-bold leading-tight">App Store</p>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-1.5 rounded-xl bg-black text-white px-2 py-1.5 justify-center">
          <SiGoogleplay className="w-3 h-3 flex-shrink-0" />
          <div>
            <p className="text-[7px] text-white/60 leading-none">Get it on</p>
            <p className="text-[9px] font-bold leading-tight">Google Play</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── cursor ──────────────────────────────────────────────── */
function CursorSVG() {
  return (
    <svg width="18" height="22" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── prompt screen map (defined after components) ───────── */
const PROMPT_SCREENS: Record<string, () => JSX.Element> = {
  "MelloRoast":  CoffeeAppScreen,
  "Sweet & Co.": BakeryAppScreen,
  "CleanPro":    CleaningAppScreen,
  "FitZone":     GymAppScreen,
};

/* ─── typing hook ─────────────────────────────────────────── */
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

/* ─── phases ──────────────────────────────────────────────── */
type Phase = "typing" | "clicking" | "building" | "ready";
const PHASE_ORDER: Phase[] = ["typing", "clicking", "building", "ready"];
const PHASE_DURATIONS: Record<Phase, number> = {
  typing:   3200,
  clicking: 1300,
  building: 4000,
  ready:    3400,
};

/* ─── main component ──────────────────────────────────────── */
export default function BuildAppDemo() {
  const [phase, setPhase]       = useState<Phase>("typing");
  const [promptIdx, setPromptIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const prompt = PROMPTS[promptIdx];
  const typingText = useOneShotTyping(prompt.text, 42, cycleKey);

  const [cursorX, setCursorX] = useState(50);
  const [cursorY, setCursorY] = useState(40);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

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

  return (
    <div className="bg-background h-full overflow-hidden relative">

      {/* ── INPUT VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-6 transition-all duration-500 ${showPhone ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"}`}>
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-medium">
            <Zap className="w-3 h-3" />
            Built in ~90 minutes
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Build Your App</h1>
          <p className="text-muted-foreground text-sm">Describe what your business needs. Grunt will build it.</p>
        </div>

        <div className="w-full max-w-xs space-y-3 relative">
          <div className="text-center">
            <p className="text-sm font-medium text-foreground mb-3">I want to build an app that</p>
            <div className="relative pb-3">
              <p className="text-base font-semibold text-center text-muted-foreground min-h-[1.5rem]">
                {typingText}
                {phase === "typing" && (
                  <span className="inline-block w-[2px] h-[1em] bg-muted-foreground/50 ml-0.5 align-text-bottom animate-pulse" />
                )}
              </p>
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r ${prompt.gradient}`} />
            </div>
          </div>

          {/* Floating cursor */}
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
              Build My App <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── PHONE VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-4 py-4 transition-all duration-500 ${showPhone ? "opacity-100" : "opacity-0 pointer-events-none translate-y-4"}`}>
        <div key={`${phase}-${cycleKey}`} className="w-full flex flex-col items-center gap-4">
          {phase === "building" && <BuildingView prompt={prompt} cycleKey={cycleKey} />}
          {phase === "ready"    && <ReadyView prompt={prompt} />}
        </div>
      </div>

    </div>
  );
}
