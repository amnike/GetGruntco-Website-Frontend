import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Circle, TrendingUp, Users, DollarSign, MousePointerClick } from "lucide-react";
import { SiMeta } from "react-icons/si";
import { useTypingPlaceholder } from "./use-typing-placeholder";

const AD_TASKS = [
  {
    icon: SiMeta,
    title: "Run Meta Ad Campaign",
    detail: "3 creatives ready — Carousel, Story, Reel",
    delay: 600,
  },
  {
    icon: DollarSign,
    title: "Set budget to $10 / day",
    detail: "Estimated reach: 800–2,400 people daily",
    delay: 1400,
  },
  {
    icon: MousePointerClick,
    title: "Send users to your landing page",
    detail: "mellowmushroom.com/order-now",
    delay: 2200,
  },
];

function GeneratingScreen({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6 animate-in fade-in duration-200">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }}
          />
        ))}
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
    </div>
  );
}

function ResultsScreen() {
  const [revenue, setRevenue] = useState(0);
  const [orders, setOrders] = useState(0);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let i = 0;
    const t = setInterval(() => {
      i++;
      const progress = i / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setRevenue(Math.round(ease * 1090));
      setOrders(Math.round(ease * 23));
      setClicks(Math.round(ease * 127));
      if (i >= steps) clearInterval(t);
    }, interval);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2 duration-400">
      <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-4 text-center">
        <p className="text-xs font-medium text-emerald-600 uppercase tracking-widest mb-1">Revenue earned</p>
        <p className="text-3xl font-bold text-emerald-700 tabular-nums">${revenue.toLocaleString()}</p>
        <p className="text-xs text-emerald-600 mt-1">from your pizza restaurant this week</p>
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

function TasksScreen() {
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    const timers = AD_TASKS.map((task, i) =>
      setTimeout(() => setChecked((prev) => [...prev, i]), task.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col gap-3 animate-in fade-in duration-300">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <p className="text-xs font-semibold text-foreground">Your 100-customer plan is ready</p>
      </div>
      {AD_TASKS.map((task, i) => {
        const done = checked.includes(i);
        const Icon = task.icon;
        return (
          <div
            key={i}
            className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-500 ${
              done ? "border-primary/30 bg-primary/5" : "border-border bg-background"
            }`}
          >
            <div className={`mt-0.5 flex-shrink-0 transition-all duration-300 ${done ? "text-primary" : "text-muted-foreground/30"}`}>
              {done
                ? <CheckCircle2 className="w-4 h-4" />
                : <Circle className="w-4 h-4" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                <p className={`text-sm font-medium transition-colors duration-300 ${done ? "text-foreground" : "text-muted-foreground"}`}>
                  {task.title}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{task.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

type Phase = "typing" | "gen-plan" | "tasks" | "gen-results" | "results";

const PHASE_DURATIONS: Record<Phase, number> = {
  "typing":       3800,
  "gen-plan":     1600,
  "tasks":        4500,
  "gen-results":  1600,
  "results":      4000,
};

const PHASE_ORDER: Phase[] = ["typing", "gen-plan", "tasks", "gen-results", "results"];

export default function StudioDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "A pizza restaurant with a funky, bold vibe",
  ], 45);

  const [phase, setPhase] = useState<Phase>("typing");
  const [cycle, setCycle] = useState(0);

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

  return (
    <div className="bg-background h-full overflow-hidden">
      <div className="mx-auto max-w-lg px-4 py-5 space-y-4">

        {/* Header */}
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <h1 className="text-sm font-semibold text-foreground">Grunt Studio</h1>
        </div>

        {/* Input card — always visible */}
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2.5 shadow-sm border-border">
            <Sparkles className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <div className="flex-1 text-sm text-muted-foreground/60 truncate">
              {typingPlaceholder}
              <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
            </div>
            <button className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
              Build it <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </div>

        {/* Phase content */}
        <div key={`${phase}-${cycle}`} className="animate-in fade-in duration-300">
          {(phase === "gen-plan" || phase === "gen-results") && (
            <GeneratingScreen label={phase === "gen-plan" ? "Building your growth plan..." : "Tracking your results..."} />
          )}
          {phase === "tasks" && <TasksScreen />}
          {phase === "results" && <ResultsScreen />}
        </div>

      </div>
    </div>
  );
}
