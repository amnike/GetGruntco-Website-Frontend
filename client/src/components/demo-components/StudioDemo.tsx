import { useState, useEffect } from "react";
import {
  Sparkles, ArrowRight, CheckCircle2, Circle,
  TrendingUp, Users, DollarSign, MousePointerClick, ChefHat,
} from "lucide-react";
import { SiMeta } from "react-icons/si";
import logo1 from "@assets/image_1774530143044.png";
import logo2 from "@assets/image_1774530179454.png";
import site1 from "@assets/image_1774530271320.png";
import site2 from "@assets/image_1774530415639.png";

/* ─── one-shot typing ─────────────────────────────────────── */
function useOneShotTyping(text: string, speed = 45, cycle = 0) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const tick = () => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) setTimeout(tick, speed + Math.random() * 30);
    };
    const t = setTimeout(tick, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cycle]);
  return displayed;
}

/* ─── shared cursor ───────────────────────────────────────── */
function CursorSVG() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ClickRipple() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <div className="w-6 h-6 rounded-full border-2 border-primary animate-ping opacity-60" />
    </div>
  );
}

/* ─── phases ──────────────────────────────────────────────── */
type Phase =
  | "typing" | "insight"
  | "gen-logo" | "logo-select"
  | "gen-website" | "website-select"
  | "gen-plan" | "tasks"
  | "gen-results" | "results";

const PHASE_ORDER: Phase[] = [
  "typing", "insight",
  "gen-logo", "logo-select",
  "gen-website", "website-select",
  "gen-plan", "tasks",
  "gen-results", "results",
];

const PHASE_DURATIONS: Record<Phase, number> = {
  "typing":         3600,
  "insight":        3200,
  "gen-logo":       1300,
  "logo-select":    2800,
  "gen-website":    1300,
  "website-select": 2800,
  "gen-plan":       1300,
  "tasks":          4200,
  "gen-results":    1300,
  "results":        4000,
};

/* ─── generating dots ─────────────────────────────────────── */
function GeneratingDots({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 py-2 animate-in fade-in duration-200">
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.7s" }} />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

/* ─── insight card ────────────────────────────────────────── */
function InsightCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border border-amber-200 p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-400">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center flex-shrink-0">
          <ChefHat className="w-4 h-4 text-amber-600" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-amber-600 uppercase tracking-widest mb-1">We've got a plan</p>
          <p className="text-sm font-semibold text-foreground leading-snug">
            So you're good at making pizza.
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Let's turn that into a{" "}
        <span className="font-semibold text-foreground">pizza catering business from home</span>
        {" "}— we'll build your brand, website, and get your first customers.
      </p>
      <div className="flex flex-wrap gap-1.5">
        {["Logo & Brand", "Website", "First 100 Customers"].map((tag) => (
          <span key={tag} className="text-[10px] font-medium bg-amber-100 text-amber-700 border border-amber-200 rounded-full px-2.5 py-0.5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── logo select ─────────────────────────────────────────── */
function LogoSelectStep({ cycle }: { cycle: number }) {
  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    setCursorX(85); setCursorY(10);
    setCursorVisible(false); setSelected(false); setClicking(false);
    const t1 = setTimeout(() => setCursorVisible(true), 300);
    const t2 = setTimeout(() => { setCursorX(22); setCursorY(58); }, 500);
    const t3 = setTimeout(() => setClicking(true), 1200);
    const t4 = setTimeout(() => { setSelected(true); setClicking(false); }, 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [cycle]);

  return (
    <div className="space-y-3 animate-in fade-in duration-300">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-bold text-primary">1</span>
        </div>
        <p className="text-sm font-semibold text-foreground">Let's start with your logo</p>
      </div>
      <div className="relative grid grid-cols-2 gap-2">
        {cursorVisible && (
          <div className="absolute pointer-events-none z-10"
            style={{
              left: `${cursorX}%`, top: `${cursorY}%`,
              transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
              transform: "translate(-50%,-50%)",
            }}>
            <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
              <CursorSVG />
            </div>
          </div>
        )}
        {[{ src: logo1, idx: 0 }, { src: logo2, idx: 1 }].map(({ src, idx }) => {
          const isSelected = selected && idx === 0;
          return (
            <div key={idx} className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${isSelected ? "ring-2 ring-primary border-primary" : "border-border"}`}>
              {clicking && idx === 0 && <ClickRipple />}
              <div className="bg-white flex items-center justify-center p-2" style={{ aspectRatio: "4/3" }}>
                <img src={src} alt={`Logo ${idx + 1}`} className="max-h-full max-w-full object-contain" />
              </div>
              {isSelected && <div className="bg-primary/10 text-primary text-center text-[10px] font-medium py-0.5">Selected ✓</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── website select ──────────────────────────────────────── */
function WebsiteSelectStep({ cycle }: { cycle: number }) {
  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    setCursorX(85); setCursorY(10);
    setCursorVisible(false); setSelected(false); setClicking(false);
    const t1 = setTimeout(() => setCursorVisible(true), 300);
    const t2 = setTimeout(() => { setCursorX(22); setCursorY(55); }, 500);
    const t3 = setTimeout(() => setClicking(true), 1200);
    const t4 = setTimeout(() => { setSelected(true); setClicking(false); }, 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [cycle]);

  return (
    <div className="space-y-3 animate-in fade-in duration-300">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-bold text-primary">2</span>
        </div>
        <p className="text-sm font-semibold text-foreground">Now let's get you a website</p>
      </div>
      <div className="relative grid grid-cols-2 gap-2">
        {cursorVisible && (
          <div className="absolute pointer-events-none z-10"
            style={{
              left: `${cursorX}%`, top: `${cursorY}%`,
              transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
              transform: "translate(-50%,-50%)",
            }}>
            <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
              <CursorSVG />
            </div>
          </div>
        )}
        {[{ src: site1, idx: 0 }, { src: site2, idx: 1 }].map(({ src, idx }) => {
          const isSelected = selected && idx === 0;
          return (
            <div key={idx} className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${isSelected ? "ring-2 ring-primary border-primary" : "border-border"}`}>
              {clicking && idx === 0 && <ClickRipple />}
              <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img src={src} alt={`Site ${idx + 1}`} className="w-full h-full object-cover object-top" />
              </div>
              {isSelected && <div className="bg-primary/10 text-primary text-center text-[10px] font-medium py-0.5">Selected ✓</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── tasks ───────────────────────────────────────────────── */
const AD_TASKS = [
  { icon: SiMeta,            title: "Run Meta Ad Campaign",           detail: "3 creatives ready — Carousel, Story, Reel", delay: 700 },
  { icon: DollarSign,        title: "Set budget to $10 / day",         detail: "Est. reach: 800–2,400 people daily",       delay: 1500 },
  { icon: MousePointerClick, title: "Send users to your landing page",  detail: "mellowmushroom.com/order-now",             delay: 2300 },
];

function TasksStep() {
  const [checked, setChecked] = useState<number[]>([]);
  useEffect(() => {
    setChecked([]);
    const ts = AD_TASKS.map((t, i) => setTimeout(() => setChecked((p) => [...p, i]), t.delay));
    return () => ts.forEach(clearTimeout);
  }, []);

  return (
    <div className="space-y-3 animate-in fade-in duration-300">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-bold text-primary">3</span>
        </div>
        <p className="text-sm font-semibold text-foreground">Let's get you some customers</p>
      </div>
      {AD_TASKS.map((task, i) => {
        const done = checked.includes(i);
        const Icon = task.icon;
        return (
          <div key={i} className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-500 ${done ? "border-primary/30 bg-primary/5" : "border-border bg-background"}`}>
            <div className={`mt-0.5 flex-shrink-0 transition-all duration-300 ${done ? "text-primary" : "text-muted-foreground/25"}`}>
              {done ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                <p className={`text-sm font-medium transition-colors duration-300 ${done ? "text-foreground" : "text-muted-foreground"}`}>{task.title}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{task.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── results ─────────────────────────────────────────────── */
function ResultsStep() {
  const [revenue, setRevenue] = useState(0);
  const [orders, setOrders] = useState(0);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const steps = 60;
    let i = 0;
    const t = setInterval(() => {
      i++;
      const ease = 1 - Math.pow(1 - i / steps, 3);
      setRevenue(Math.round(ease * 1090));
      setOrders(Math.round(ease * 23));
      setClicks(Math.round(ease * 127));
      if (i >= steps) clearInterval(t);
    }, 2000 / steps);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-2 duration-400">
      <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-4 text-center">
        <p className="text-xs font-medium text-emerald-600 uppercase tracking-widest mb-1">Revenue earned</p>
        <p className="text-3xl font-bold text-emerald-700 tabular-nums">${revenue.toLocaleString()}</p>
        <p className="text-xs text-emerald-600 mt-1">from your pizza catering business this week</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <MousePointerClick className="w-3 h-3 text-muted-foreground" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Ad Clicks</p>
          </div>
          <p className="text-xl font-bold tabular-nums">{clicks}</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Users className="w-3 h-3 text-muted-foreground" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">New Orders</p>
          </div>
          <p className="text-xl font-bold tabular-nums">{orders}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
        <TrendingUp className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <p className="text-xs text-emerald-700 font-medium">At this rate you'll hit 100 customers in 4 days</p>
      </div>
    </div>
  );
}

/* ─── main component ──────────────────────────────────────── */
const GENERATING_LABELS: Partial<Record<Phase, string>> = {
  "gen-logo":     "Generating logo options...",
  "gen-website":  "Generating website designs...",
  "gen-plan":     "Building your growth plan...",
  "gen-results":  "Tracking your results...",
};

export default function StudioDemo() {
  const [phase, setPhase] = useState<Phase>("typing");
  const [cycle, setCycle] = useState(0);
  const typingText = useOneShotTyping("Making pizza at home", 50, cycle);

  useEffect(() => {
    const t = setTimeout(() => {
      const idx = PHASE_ORDER.indexOf(phase);
      if (idx < PHASE_ORDER.length - 1) {
        setPhase(PHASE_ORDER[idx + 1]);
      } else {
        setCycle((c) => c + 1);
        setPhase("typing");
      }
    }, PHASE_DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycle]);

  const isGenerating = phase in GENERATING_LABELS;

  return (
    <div className="bg-background h-full overflow-hidden">
      <div className="mx-auto max-w-lg px-4 py-4 space-y-3">

        {/* Header */}
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <h1 className="text-sm font-semibold text-foreground">Let's help you find a business idea</h1>
        </div>

        {/* Input — always visible */}
        <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 shadow-sm border-border">
            <Sparkles className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <div className="flex-1 text-sm truncate">
              {phase === "typing" && !typingText ? (
                <span className="text-muted-foreground/40">What are you good at?</span>
              ) : (
                <span className="text-foreground">{typingText}</span>
              )}
              {phase === "typing" && (
                <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/40 ml-0.5 align-text-bottom animate-pulse" />
              )}
            </div>
            <button className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
              Go <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </div>

        {/* Phase content */}
        <div key={`${phase}-${cycle}`} className="animate-in fade-in duration-300">
          {isGenerating && <GeneratingDots label={GENERATING_LABELS[phase]!} />}
          {phase === "insight"       && <InsightCard />}
          {phase === "logo-select"   && <LogoSelectStep cycle={cycle} />}
          {phase === "website-select"&& <WebsiteSelectStep cycle={cycle} />}
          {phase === "tasks"         && <TasksStep />}
          {phase === "results"       && <ResultsStep />}
        </div>

      </div>
    </div>
  );
}
