import { useState, useEffect } from "react";
import { Zap, ArrowRight, Star, Coffee, Cake, CheckCircle2, Clock, Users, MapPin, Dumbbell, ChevronRight, Plus, Minus } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";

/* ─── prompts ─────────────────────────────────────────────── */
const PROMPTS = [
  { text: "rewards loyal coffee shop regulars",  app: "MelloRoast",   tagline: "Loyalty Rewards App",   gradient: "from-amber-500 to-orange-500" },
  { text: "lets my bakery take custom orders",   app: "Sweet & Co.",  tagline: "Custom Order App",      gradient: "from-pink-500 to-rose-600" },
  { text: "quotes home cleaning jobs instantly", app: "CleanPro",     tagline: "Instant Quote App",     gradient: "from-teal-500 to-cyan-600" },
  { text: "lets gym members book classes",       app: "FitZone",      tagline: "Class Booking App",     gradient: "from-violet-500 to-indigo-600" },
];

/* ─── app screens ─────────────────────────────────────────── */
function CoffeeAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#1a0a00] text-white">
      <div className="bg-gradient-to-b from-amber-500 to-orange-600 px-4 pt-4 pb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-[10px] text-amber-200">Good morning ☀️</p>
            <p className="text-sm font-bold">Sarah</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <Coffee className="w-4 h-4" />
          </div>
        </div>
        <div className="bg-white/15 rounded-2xl p-3">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-semibold text-amber-100">Your Stamps</p>
            <p className="text-[10px] text-amber-200">8/10 ☕</p>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded-full border-2 flex items-center justify-center text-[9px] ${i < 8 ? "bg-white border-white text-amber-600" : "border-white/40 text-white/30"}`}>
                {i < 8 ? "☕" : "○"}
              </div>
            ))}
          </div>
          <p className="text-[9px] text-amber-200 mt-2 text-center">2 more for a free drink!</p>
        </div>
      </div>
      <div className="flex-1 px-3 pt-3 space-y-2">
        <p className="text-[10px] font-semibold text-amber-400">Your Rewards</p>
        {[{ name: "Free Latte", pts: 100, icon: "☕" }, { name: "Pastry", pts: 60, icon: "🥐" }].map((r) => (
          <div key={r.name} className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2">
            <span className="text-lg">{r.icon}</span>
            <div className="flex-1">
              <p className="text-[10px] font-medium">{r.name}</p>
              <p className="text-[9px] text-white/50">{r.pts} pts</p>
            </div>
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-2.5 h-2.5 fill-amber-400" />
              <p className="text-[9px] font-bold">{r.pts}</p>
            </div>
          </div>
        ))}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 flex items-center justify-between">
          <p className="text-[10px] text-amber-400 font-semibold">Total Points</p>
          <p className="text-sm font-bold text-amber-400">340 ⭐</p>
        </div>
      </div>
    </div>
  );
}

function BakeryAppScreen() {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-col h-full bg-[#fff8f8]">
      <div className="bg-gradient-to-b from-pink-500 to-rose-600 px-4 pt-4 pb-6 text-white">
        <p className="text-[9px] text-pink-200 mb-0.5">🎂 Custom Orders</p>
        <p className="text-sm font-bold">Design Your Cake</p>
      </div>
      <div className="flex-1 px-3 pt-3 -mt-2 space-y-2">
        <div className="bg-white rounded-2xl shadow-sm border border-pink-100 p-3 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-xl">🎂</div>
            <div>
              <p className="text-[10px] font-bold text-foreground">Birthday Cake</p>
              <p className="text-[9px] text-muted-foreground">Custom design · 8" round</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["Chocolate", "Vanilla", "Red Velvet"].map((f, i) => (
              <div key={f} className={`rounded-lg py-1.5 text-center text-[8px] font-medium border ${i === 0 ? "bg-pink-500 text-white border-pink-500" : "bg-white text-muted-foreground border-border"}`}>{f}</div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[9px] text-muted-foreground">Qty</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center">
                <Minus className="w-2.5 h-2.5 text-pink-600" />
              </button>
              <span className="text-[10px] font-bold w-3 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center">
                <Plus className="w-2.5 h-2.5 text-pink-600" />
              </button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-pink-100 p-3">
          <p className="text-[9px] font-semibold text-muted-foreground mb-1.5">Pickup Date</p>
          <div className="grid grid-cols-4 gap-1">
            {["Mon", "Tue", "Wed", "Thu"].map((d, i) => (
              <div key={d} className={`rounded-lg py-1.5 text-center text-[8px] font-medium ${i === 1 ? "bg-pink-500 text-white" : "bg-pink-50 text-muted-foreground"}`}>{d}</div>
            ))}
          </div>
        </div>
        <button className="w-full bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-xl py-2.5 text-[11px] font-bold shadow-sm">
          Place Order — $45
        </button>
      </div>
    </div>
  );
}

function CleaningAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#f0fafa]">
      <div className="bg-gradient-to-b from-teal-500 to-cyan-600 px-4 pt-4 pb-6 text-white">
        <p className="text-[9px] text-teal-200 mb-0.5">✨ Instant Quote</p>
        <p className="text-sm font-bold">Book a Clean</p>
      </div>
      <div className="flex-1 px-3 pt-3 -mt-2 space-y-2">
        <div className="bg-white rounded-2xl shadow-sm border border-teal-100 p-3 space-y-2">
          <p className="text-[9px] font-semibold text-muted-foreground">Service Type</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: "Regular Clean", icon: "🧹", price: "$60", active: true },
              { label: "Deep Clean",    icon: "✨", price: "$120", active: false },
            ].map((s) => (
              <div key={s.label} className={`rounded-xl p-2.5 border ${s.active ? "bg-teal-500 border-teal-500 text-white" : "bg-white border-border"}`}>
                <p className="text-base mb-0.5">{s.icon}</p>
                <p className={`text-[9px] font-semibold ${s.active ? "text-white" : "text-foreground"}`}>{s.label}</p>
                <p className={`text-[9px] font-bold ${s.active ? "text-teal-100" : "text-teal-600"}`}>{s.price}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-teal-50 rounded-xl px-3 py-2">
            <MapPin className="w-3 h-3 text-teal-600 flex-shrink-0" />
            <p className="text-[9px] text-teal-800 font-medium">123 Main St, Brooklyn NY</p>
          </div>
          <div className="flex items-center gap-2 bg-teal-50 rounded-xl px-3 py-2">
            <Clock className="w-3 h-3 text-teal-600 flex-shrink-0" />
            <p className="text-[9px] text-teal-800 font-medium">Tomorrow · 10:00 AM</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-teal-100">Your instant quote</p>
            <p className="text-lg font-bold text-white">$60.00</p>
          </div>
          <button className="bg-white text-teal-600 text-[10px] font-bold px-3 py-1.5 rounded-xl">Book Now</button>
        </div>
      </div>
    </div>
  );
}

function GymAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#0d0b1e] text-white">
      <div className="bg-gradient-to-b from-violet-600 to-indigo-700 px-4 pt-4 pb-6">
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-[9px] text-violet-300">Wednesday 🔥</p>
            <p className="text-sm font-bold">Today's Classes</p>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <Dumbbell className="w-4 h-4" />
          </div>
        </div>
        <div className="bg-white/15 rounded-xl px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users className="w-3 h-3 text-violet-200" />
            <p className="text-[9px] text-violet-200">3 classes booked this week</p>
          </div>
          <div className="bg-violet-400/30 rounded-full px-2 py-0.5">
            <p className="text-[8px] text-violet-200 font-semibold">Pro Member</p>
          </div>
        </div>
      </div>
      <div className="flex-1 px-3 pt-3 space-y-2 overflow-hidden">
        {[
          { name: "HIIT Cardio",     time: "9:00 AM",  coach: "Mike",  spots: 3,  active: true },
          { name: "Yoga Flow",       time: "11:30 AM", coach: "Sarah", spots: 8,  active: false },
          { name: "Strength & Lift", time: "6:00 PM",  coach: "James", spots: 12, active: false },
        ].map((cls) => (
          <div key={cls.name} className={`rounded-xl border p-3 flex items-center gap-2.5 ${cls.active ? "border-violet-500/50 bg-violet-500/10" : "border-white/10 bg-white/5"}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${cls.active ? "bg-violet-500" : "bg-white/10"}`}>
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold truncate">{cls.name}</p>
              <p className="text-[8px] text-white/50">{cls.time} · {cls.coach} · {cls.spots} spots</p>
            </div>
            <button className={`text-[8px] font-bold px-2 py-1 rounded-lg ${cls.active ? "bg-violet-500 text-white" : "bg-white/10 text-white/60"}`}>
              {cls.active ? "Booked ✓" : "Book"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── phone frame ─────────────────────────────────────────── */
function PhoneFrame({ children, gradient }: { children: React.ReactNode; gradient: string }) {
  return (
    <div className="relative mx-auto" style={{ width: 200, height: 400 }}>
      {/* Outer frame */}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl" />
      {/* Inner bezel */}
      <div className="absolute inset-[4px] rounded-[2.75rem] bg-gray-950 overflow-hidden">
        {/* Status bar */}
        <div className={`h-6 bg-gradient-to-r ${gradient} flex items-center justify-between px-4`}>
          <span className="text-[7px] text-white font-semibold">9:41</span>
          <div className="w-12 h-3 rounded-full bg-black/60 mx-auto absolute left-1/2 -translate-x-1/2" />
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              {[3, 2.5, 2, 1.5].map((h, i) => (
                <div key={i} className="w-[2px] bg-white rounded-sm" style={{ height: h * 2.5 }} />
              ))}
            </div>
            <div className="w-3 h-1.5 rounded-sm border border-white/60 ml-0.5">
              <div className="w-2 h-full bg-white rounded-sm" />
            </div>
          </div>
        </div>
        {/* App content */}
        <div className="absolute inset-0 top-6 overflow-hidden">
          {children}
        </div>
      </div>
      {/* Side buttons */}
      <div className="absolute -right-[3px] top-20 w-[3px] h-10 bg-gray-700 rounded-r-sm" />
      <div className="absolute -left-[3px] top-16 w-[3px] h-7 bg-gray-700 rounded-l-sm" />
      <div className="absolute -left-[3px] top-28 w-[3px] h-7 bg-gray-700 rounded-l-sm" />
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
    <div className="flex flex-col items-center gap-5 animate-in fade-in duration-300">
      <div className="relative">
        <PhoneFrame gradient={prompt.gradient}>
          <div className={`absolute inset-0 bg-gradient-to-br ${prompt.gradient} opacity-${progress < 80 ? "30" : "0"} transition-opacity duration-500`} />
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
      <div className="w-full max-w-[220px] space-y-2">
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
    <div className="flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-3 duration-400">
      <div className="relative">
        <PhoneFrame gradient={prompt.gradient}>
          <AppScreen />
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[3rem] bg-gradient-to-br ${prompt.gradient} opacity-25 blur-2xl -z-10 scale-110`} />
        {/* Ready badge */}
        <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-bold text-foreground">Your app is ready! 🎉</p>
        <p className="text-xs text-muted-foreground mt-0.5">Submit to both stores in one tap</p>
      </div>
      <div className="flex gap-2 w-full max-w-[220px]">
        <div className="flex-1 flex items-center gap-1.5 rounded-xl bg-black text-white px-2.5 py-2 justify-center">
          <SiAppstore className="w-4 h-4 flex-shrink-0" />
          <div>
            <p className="text-[7px] text-white/60 leading-none">Download on the</p>
            <p className="text-[10px] font-bold leading-tight">App Store</p>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-1.5 rounded-xl bg-black text-white px-2.5 py-2 justify-center">
          <SiGoogleplay className="w-3.5 h-3.5 flex-shrink-0" />
          <div>
            <p className="text-[7px] text-white/60 leading-none">Get it on</p>
            <p className="text-[10px] font-bold leading-tight">Google Play</p>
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
