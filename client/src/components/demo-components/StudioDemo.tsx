import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Circle, TrendingUp, Users, DollarSign, MousePointerClick } from "lucide-react";
import { SiMeta } from "react-icons/si";
import logo1 from "@assets/image_1774530143044.png";
import logo2 from "@assets/image_1774530179454.png";
import site1 from "@assets/image_1774530271320.png";
import site2 from "@assets/image_1774530415639.png";

function useOneShotTyping(text: string, speed = 45, cycle = 0) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const tick = () => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) {
        setTimeout(tick, speed + Math.random() * 30);
      }
    };
    const t = setTimeout(tick, speed);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cycle]);

  return displayed;
}

const AD_TASKS = [
  { icon: SiMeta,            title: "Run Meta Ad Campaign",          detail: "3 creatives ready — Carousel, Story, Reel", delay: 600 },
  { icon: DollarSign,        title: "Set budget to $10 / day",        detail: "Estimated reach: 800–2,400 people daily",  delay: 1400 },
  { icon: MousePointerClick, title: "Send users to your landing page", detail: "mellowmushroom.com/order-now",             delay: 2200 },
];

type Phase =
  | "typing"
  | "gen-branding"
  | "logo-select"
  | "gen-website"
  | "website-select"
  | "gen-plan"
  | "tasks"
  | "gen-results"
  | "results";

const PHASE_ORDER: Phase[] = [
  "typing", "gen-branding", "logo-select",
  "gen-website", "website-select",
  "gen-plan", "tasks", "gen-results", "results",
];

const PHASE_DURATIONS: Record<Phase, number> = {
  "typing":        3500,
  "gen-branding":  1400,
  "logo-select":   2800,
  "gen-website":   1400,
  "website-select":2800,
  "gen-plan":      1400,
  "tasks":         4200,
  "gen-results":   1400,
  "results":       4000,
};

const GENERATING_LABELS: Record<string, string> = {
  "gen-branding": "Generating Logo Options...",
  "gen-website":  "Generating Website Designs...",
  "gen-plan":     "Building your growth plan...",
  "gen-results":  "Tracking your results...",
};

function CursorSVG() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z" fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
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

function SelectStep({
  label,
  options,
  targetIdx,
  cycle,
}: {
  label: string;
  options: { src: string; alt: string }[];
  targetIdx: number;
  cycle: number;
}) {
  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    setCursorX(85); setCursorY(10);
    setCursorVisible(false); setSelected(false); setClicking(false);

    const t1 = setTimeout(() => setCursorVisible(true), 200);
    const t2 = setTimeout(() => { setCursorX(targetIdx === 0 ? 22 : 75); setCursorY(58); }, 400);
    const t3 = setTimeout(() => setClicking(true), 1100);
    const t4 = setTimeout(() => { setSelected(true); setClicking(false); }, 1300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [cycle, targetIdx]);

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="relative grid grid-cols-2 gap-2">
        {/* floating cursor */}
        {cursorVisible && (
          <div
            className="absolute pointer-events-none z-10"
            style={{
              left: `${cursorX}%`, top: `${cursorY}%`,
              transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
              transform: "translate(-50%,-50%)",
            }}
          >
            <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
              <CursorSVG />
            </div>
          </div>
        )}
        {options.map((opt, i) => {
          const isSelected = selected && i === targetIdx;
          return (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${
                isSelected ? "ring-2 ring-primary border-primary" : "border-border"
              }`}
            >
              {clicking && i === targetIdx && <ClickRipple />}
              <div className="bg-white flex items-center justify-center p-2" style={{ aspectRatio: "4/3" }}>
                <img src={opt.src} alt={opt.alt} className="max-h-full max-w-full object-contain" />
              </div>
              {isSelected && (
                <div className="bg-primary/10 text-primary text-center text-[10px] font-medium py-0.5">Selected</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WebsiteSelectStep({ cycle }: { cycle: number }) {
  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    setCursorX(85); setCursorY(10);
    setCursorVisible(false); setSelected(false); setClicking(false);

    const t1 = setTimeout(() => setCursorVisible(true), 200);
    const t2 = setTimeout(() => { setCursorX(22); setCursorY(55); }, 400);
    const t3 = setTimeout(() => setClicking(true), 1100);
    const t4 = setTimeout(() => { setSelected(true); setClicking(false); }, 1300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [cycle]);

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">Choose your website design</p>
      <div className="relative grid grid-cols-2 gap-2">
        {cursorVisible && (
          <div
            className="absolute pointer-events-none z-10"
            style={{
              left: `${cursorX}%`, top: `${cursorY}%`,
              transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
              transform: "translate(-50%,-50%)",
            }}
          >
            <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
              <CursorSVG />
            </div>
          </div>
        )}
        {[{ src: site1, idx: 0 }, { src: site2, idx: 1 }].map((opt) => {
          const isSelected = selected && opt.idx === 0;
          return (
            <div
              key={opt.idx}
              className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${
                isSelected ? "ring-2 ring-primary border-primary" : "border-border"
              }`}
            >
              {clicking && opt.idx === 0 && <ClickRipple />}
              <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img src={opt.src} alt={`Website ${opt.idx + 1}`} className="w-full h-full object-cover object-top" />
              </div>
              {isSelected && (
                <div className="bg-primary/10 text-primary text-center text-[10px] font-medium py-0.5">Selected</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GeneratingScreen({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-5 animate-in fade-in duration-200">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }} />
        ))}
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
    </div>
  );
}

function TasksScreen() {
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    setChecked([]);
    const timers = AD_TASKS.map((task, i) =>
      setTimeout(() => setChecked((prev) => [...prev, i]), task.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col gap-2 animate-in fade-in duration-300">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <p className="text-xs font-semibold text-foreground">Your 100-customer plan is ready</p>
      </div>
      {AD_TASKS.map((task, i) => {
        const done = checked.includes(i);
        const Icon = task.icon;
        return (
          <div key={i} className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-500 ${done ? "border-primary/30 bg-primary/5" : "border-border bg-background"}`}>
            <div className={`mt-0.5 flex-shrink-0 transition-all duration-300 ${done ? "text-primary" : "text-muted-foreground/30"}`}>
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

function ResultsScreen() {
  const [revenue, setRevenue] = useState(0);
  const [orders, setOrders] = useState(0);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const steps = 60;
    const interval = 2000 / steps;
    let i = 0;
    const t = setInterval(() => {
      i++;
      const ease = 1 - Math.pow(1 - i / steps, 3);
      setRevenue(Math.round(ease * 1090));
      setOrders(Math.round(ease * 23));
      setClicks(Math.round(ease * 127));
      if (i >= steps) clearInterval(t);
    }, interval);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-2 duration-400">
      <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-4 text-center">
        <p className="text-xs font-medium text-emerald-600 uppercase tracking-widest mb-1">Revenue earned</p>
        <p className="text-3xl font-bold text-emerald-700 tabular-nums">${revenue.toLocaleString()}</p>
        <p className="text-xs text-emerald-600 mt-1">from your pizza shop this week</p>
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

export default function StudioDemo() {
  const [phase, setPhase] = useState<Phase>("typing");
  const [cycle, setCycle] = useState(0);
  const typingText = useOneShotTyping("a pizza shop in NY", 45, cycle);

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
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <h1 className="text-sm font-semibold text-foreground">Let's help you find a business idea</h1>
        </div>

        {/* Input bar — always visible */}
        <div className="rounded-xl border border-border bg-muted/40 px-4 py-3">
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 shadow-sm border-border">
            <Sparkles className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <div className="flex-1 text-sm text-muted-foreground/60 truncate">
              {typingText}
              <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
            </div>
            <button className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
              Build it <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </div>

        {/* Phase content */}
        <div key={`${phase}-${cycle}`} className="animate-in fade-in duration-300">
          {isGenerating && <GeneratingScreen label={GENERATING_LABELS[phase]} />}
          {phase === "logo-select" && (
            <SelectStep
              label="Choose your logo"
              options={[{ src: logo1, alt: "Logo 1" }, { src: logo2, alt: "Logo 2" }]}
              targetIdx={0}
              cycle={cycle}
            />
          )}
          {phase === "website-select" && <WebsiteSelectStep cycle={cycle} />}
          {phase === "tasks" && <TasksScreen />}
          {phase === "results" && <ResultsScreen />}
        </div>
      </div>
    </div>
  );
}
