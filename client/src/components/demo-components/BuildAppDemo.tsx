import { useState, useEffect } from "react";
import { Zap, ArrowRight, CheckCircle2, Smartphone } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";

const PROMPTS = [
  { text: "rewards loyal coffee shop regulars", app: "Coffee Loyalty App", color: "from-amber-500 to-orange-500", screens: ["🏠 Home", "⭐ Points", "🎁 Rewards", "👤 Profile"] },
  { text: "lets my bakery take custom orders", app: "Bakery Order App",   color: "from-pink-500 to-rose-500",   screens: ["🏠 Menu", "🛒 Order", "📅 Schedule", "💳 Pay"] },
  { text: "quotes home cleaning jobs instantly", app: "Cleaning Quote App", color: "from-teal-500 to-cyan-500",  screens: ["🏠 Home", "📋 Quote", "📍 Map", "✅ Book"] },
  { text: "lets gym members book classes", app: "Gym Booking App",        color: "from-violet-500 to-indigo-500", screens: ["🏠 Home", "📅 Classes", "💪 My Plan", "👤 Profile"] },
];

type Phase = "typing" | "clicking" | "building" | "ready";

const PHASE_DURATIONS: Record<Phase, number> = {
  typing:   3200,
  clicking: 1400,
  building: 3600,
  ready:    3200,
};

const PHASE_ORDER: Phase[] = ["typing", "clicking", "building", "ready"];

function CursorSVG() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function useOneShotTyping(text: string, speed = 45, key = 0) {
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

function BuildingPhone({ prompt, progressKey }: { prompt: typeof PROMPTS[0]; progressKey: number }) {
  const [step, setStep] = useState(0);
  const totalSteps = 5;

  useEffect(() => {
    setStep(0);
    let s = 0;
    const t = setInterval(() => {
      s++;
      setStep(s);
      if (s >= totalSteps) clearInterval(t);
    }, 580);
    return () => clearInterval(t);
  }, [progressKey]);

  const buildSteps = [
    "Setting up project structure...",
    "Building UI screens...",
    "Connecting database...",
    "Adding push notifications...",
    "Packaging for app stores...",
  ];

  return (
    <div className="flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-400">
      {/* Phone frame */}
      <div className="relative w-36 h-64 rounded-[2rem] border-4 border-foreground/20 bg-background shadow-xl overflow-hidden flex-shrink-0">
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-foreground/10" />
        {/* Screen content */}
        <div className={`absolute inset-0 bg-gradient-to-br ${prompt.color} opacity-10`} />
        <div className="absolute inset-0 pt-7 px-2 pb-2 flex flex-col gap-1.5">
          {prompt.screens.map((screen, i) => (
            <div
              key={screen}
              className={`rounded-lg bg-background border border-border text-center py-1.5 text-[9px] font-medium transition-all duration-500 ${
                i < step ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {screen}
            </div>
          ))}
          {/* Progress bar at bottom */}
          <div className="mt-auto">
            <div className="h-1 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${prompt.color} transition-all duration-[580ms] ease-out`}
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Build steps */}
      <div className="w-full space-y-1.5">
        {buildSteps.map((s, i) => (
          <div key={s} className={`flex items-center gap-2 text-xs transition-all duration-300 ${i < step ? "opacity-100" : "opacity-0"}`}>
            <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 bg-gradient-to-br ${prompt.color} rounded-full text-white`} />
            <span className="text-muted-foreground">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReadyScreen({ prompt }: { prompt: typeof PROMPTS[0] }) {
  return (
    <div className="flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-400">
      {/* Phone with checkmark */}
      <div className="relative w-36 h-64 rounded-[2rem] border-4 border-foreground/20 bg-background shadow-xl overflow-hidden flex-shrink-0">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-foreground/10" />
        <div className={`absolute inset-0 bg-gradient-to-br ${prompt.color}`} />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </div>
          <p className="text-white text-[10px] font-bold text-center px-2">{prompt.app}</p>
          <p className="text-white/80 text-[8px] text-center px-3">Built in 90 mins</p>
        </div>
      </div>

      <div className="text-center space-y-1">
        <p className="text-sm font-bold text-foreground">Your app is ready! 🎉</p>
        <p className="text-xs text-muted-foreground">Submit to both app stores</p>
      </div>

      {/* App store badges */}
      <div className="flex gap-2 w-full">
        <div className="flex-1 flex items-center gap-2 rounded-xl border border-border bg-black text-white px-3 py-2 justify-center">
          <SiAppstore className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <p className="text-[8px] text-white/60 leading-none">Download on the</p>
            <p className="text-[11px] font-semibold leading-none">App Store</p>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-2 rounded-xl border border-border bg-black text-white px-3 py-2 justify-center">
          <SiGoogleplay className="w-4 h-4 flex-shrink-0" />
          <div className="text-left">
            <p className="text-[8px] text-white/60 leading-none">Get it on</p>
            <p className="text-[11px] font-semibold leading-none">Google Play</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BuildAppDemo() {
  const [phase, setPhase] = useState<Phase>("typing");
  const [promptIdx, setPromptIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const prompt = PROMPTS[promptIdx];
  const typingText = useOneShotTyping(prompt.text, 42, cycleKey);

  // Cursor state for clicking phase
  const [cursorX, setCursorX] = useState(50);
  const [cursorY, setCursorY] = useState(40);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    if (phase === "clicking") {
      setCursorVisible(true);
      setCursorX(50); setCursorY(40);
      const t1 = setTimeout(() => { setCursorX(50); setCursorY(72); }, 200);
      const t2 = setTimeout(() => setClicking(true), 900);
      const t3 = setTimeout(() => { setClicking(false); setCursorVisible(false); }, 1200);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else {
      setCursorVisible(false);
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

  return (
    <div className="bg-background h-full overflow-hidden">
      <div className="max-w-sm mx-auto px-4 py-5 space-y-4">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-medium">
            <Zap className="w-3 h-3" />
            Built in ~90 minutes
          </div>
          <h1 className="text-xl font-bold tracking-tight">Build Your App</h1>
          <p className="text-muted-foreground text-xs">Describe what your business needs. Grunt will build it.</p>
        </div>

        {/* Input — always visible */}
        <div className="relative">
          <div className="space-y-1 text-center">
            <p className="text-sm font-medium text-foreground">I want to build an app that</p>
            <div className="relative">
              <div className="text-sm font-medium text-center text-muted-foreground/50 pb-2 min-h-[1.5rem]">
                {typingText}
                {phase === "typing" && (
                  <span className="inline-block w-[2px] h-[1em] bg-muted-foreground/40 ml-0.5 align-text-bottom animate-pulse" />
                )}
              </div>
              <div className="h-[2px] bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" />
            </div>
          </div>

          {/* Cursor overlay */}
          {cursorVisible && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: `${cursorX}%`,
                top: `${cursorY}%`,
                transition: "left 0.6s cubic-bezier(0.4,0,0.2,1), top 0.6s cubic-bezier(0.4,0,0.2,1)",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
                <CursorSVG />
              </div>
            </div>
          )}

          {/* Button */}
          <div className="flex justify-center mt-3">
            <button className={`h-10 px-8 text-sm bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25 rounded-xl inline-flex items-center gap-2 font-medium transition-transform duration-75 ${clicking ? "scale-95" : "scale-100"}`}>
              Build My App <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Phase content below */}
        <div key={`${phase}-${cycleKey}`} className="animate-in fade-in duration-300">
          {phase === "building" && <BuildingPhone prompt={prompt} progressKey={cycleKey} />}
          {phase === "ready"    && <ReadyScreen prompt={prompt} />}
        </div>

      </div>
    </div>
  );
}
