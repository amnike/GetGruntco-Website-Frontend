import { useState, useEffect, useRef } from "react";
import { Eye, Zap } from "lucide-react";

/* ─── store prompts ─────────────────────────────────── */
const STORES = [
  {
    url: "boutique-bags.com",
    price: "$189",
    said: [
      { quote: '"Price not worth it"', pct: 73 },
      { quote: '"Need more reviews"', pct: 21 },
      { quote: "Other",               pct:  6 },
    ],
    observed: [
      "4.2x scroll reversals near pricing",
      "62% hovered on $189 for 6+ sec",
      "2,847 sessions this week",
    ],
    fix: "Move testimonials above the price",
  },
  {
    url: "freshbrew.store",
    price: "$34",
    said: [
      { quote: '"Shipping too slow"', pct: 58 },
      { quote: '"Too many options"',  pct: 29 },
      { quote: "Other",               pct: 13 },
    ],
    observed: [
      "3.1x rage-clicks on checkout button",
      "47% left at shipping step",
      "1,204 sessions this week",
    ],
    fix: "Show estimated delivery on product page",
  },
  {
    url: "snackhaus.co",
    price: "$22",
    said: [
      { quote: '"Not sure what\'s in it"', pct: 64 },
      { quote: '"No reviews yet"',         pct: 24 },
      { quote: "Other",                    pct: 12 },
    ],
    observed: [
      "5.7x pauses on ingredients section",
      "71% bounced before scrolling past hero",
      "3,512 sessions this week",
    ],
    fix: "Add ingredients list above the fold",
  },
];

type Phase = "input" | "clicking" | "scanning" | "results";

const PHASE_MS: Record<Phase, number> = {
  input:    2400,
  clicking:  900,
  scanning: 2000,
  results:  5500,
};

const PHASE_ORDER: Phase[] = ["input", "clicking", "scanning", "results"];

/* ─── cursor SVG ────────────────────────────────────── */
function Cursor({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18" height="22" viewBox="0 0 18 22" fill="none"
    >
      <path d="M0 0L0 17L4.5 13L7.5 20L9.5 19L6.5 12L12 12Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Session Replay Browser mockup ─────────────────── */
function SessionReplay({ store }: { store: typeof STORES[0] }) {
  const [cursorPos, setCursorPos] = useState({ x: 68, y: 62 });

  useEffect(() => {
    const steps = [
      { x: 68, y: 62, delay: 0 },
      { x: 68, y: 46, delay: 700 },
      { x: 68, y: 62, delay: 1400 },
      { x: 68, y: 46, delay: 2100 },
      { x: 68, y: 38, delay: 2800 },
      { x: 68, y: 62, delay: 3500 },
    ];
    let i = 0;
    function step() {
      if (i >= steps.length) { i = 0; }
      const s = steps[i++];
      const t = setTimeout(() => { setCursorPos({ x: s.x, y: s.y }); step(); }, s.delay || 400);
      return t;
    }
    const t = step();
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full bg-white rounded-t-xl overflow-hidden border border-b-0 border-gray-200 flex-shrink-0" style={{ height: "52%" }}>
      {/* Browser chrome */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-[#f5f5f5]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3 bg-white border border-gray-200 rounded-md px-2.5 py-0.5 text-[10px] text-gray-500 text-center truncate">
          {store.url}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-semibold text-red-500">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          REC
        </div>
      </div>

      {/* Product page wireframe */}
      <div className="flex h-full">
        {/* Left — product image placeholder */}
        <div className="w-[40%] h-full bg-[#f0f0f0] flex items-center justify-center border-r border-gray-200">
          <div className="flex flex-col items-center gap-1 text-gray-300">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="w-12 h-1.5 bg-gray-200 rounded" />
          </div>
        </div>

        {/* Right — product details */}
        <div className="flex-1 px-3 py-3 flex flex-col gap-2 relative overflow-hidden">
          {/* Title bar */}
          <div className="w-3/4 h-3 bg-gray-800 rounded" />
          <div className="w-1/2 h-2 bg-gray-200 rounded" />

          {/* Price */}
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-base font-bold text-gray-900">{store.price}</span>
            <div className="w-10 h-2 bg-gray-200 rounded" />
          </div>

          {/* Description lines */}
          <div className="space-y-1">
            <div className="w-full h-1.5 bg-gray-100 rounded" />
            <div className="w-5/6 h-1.5 bg-gray-100 rounded" />
            <div className="w-3/4 h-1.5 bg-gray-100 rounded" />
          </div>

          {/* Add to cart button */}
          <div className="flex gap-1.5 mt-0.5">
            <div className="flex-1 h-7 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-[9px] font-semibold">Add to Cart</span>
            </div>
            <div className="w-7 h-7 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs">♡</div>
          </div>

          {/* Reviews section */}
          <div className="mt-0.5">
            <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-1">Customer Reviews</p>
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-[10px] ${i < 4 ? "text-amber-400" : "text-gray-300"}`}>★</span>
              ))}
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded mb-0.5" />
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[10px] text-amber-400">★</span>
              ))}
            </div>
            <div className="w-4/5 h-1.5 bg-gray-100 rounded" />
          </div>

          {/* Animated cursor */}
          <Cursor
            className="absolute transition-all duration-700 ease-in-out pointer-events-none drop-shadow-sm"
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` } as React.CSSProperties}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Report panel ───────────────────────────────────── */
function ReportPanel({ store }: { store: typeof STORES[0] }) {
  return (
    <div className="w-full bg-white rounded-b-xl border border-gray-200 flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100">
        <div className="w-6 h-6 rounded-md bg-gray-900 flex items-center justify-center flex-shrink-0">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-sm font-bold text-gray-900">Your Report</span>
      </div>

      {/* 3-column grid */}
      <div className="grid grid-cols-3 gap-0 px-4 py-3">
        {/* Col 1: What visitors said */}
        <div className="pr-3 border-r border-gray-100">
          <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-2">What Visitors Said</p>
          <div className="space-y-1.5">
            {store.said.map((s) => (
              <div key={s.quote} className="flex items-baseline justify-between gap-1">
                <span className="text-[10px] text-gray-700 leading-tight">{s.quote}</span>
                <span className="text-[10px] font-bold text-gray-900 flex-shrink-0">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Col 2: What Grunt observed */}
        <div className="px-3 border-r border-gray-100">
          <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-2">What Grunt Observed</p>
          <div className="space-y-1.5">
            {store.observed.map((o) => (
              <div key={o} className="flex items-start gap-1">
                <Eye className="w-2.5 h-2.5 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-[10px] text-gray-700 leading-snug">{o}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Col 3: Recommended change */}
        <div className="pl-3">
          <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-2">Recommended Change</p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-2">
            <p className="text-[10px] font-semibold text-gray-900 leading-snug mb-1.5">{store.fix}</p>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full border-2 border-green-500 flex items-center justify-center flex-shrink-0">
                <div className="w-1 h-1 rounded-full bg-green-500" />
              </div>
              <span className="text-[9px] text-green-700 font-medium">Auto-deploying fix</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────── */
export default function MoreCustomersDemo() {
  const [phase, setPhase] = useState<Phase>("input");
  const [storeIdx, setStoreIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [typed, setTyped] = useState("");
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const store = STORES[storeIdx];

  /* Typing effect for the URL */
  useEffect(() => {
    if (phase !== "input") { setTyped(""); return; }
    setTyped("");
    const url = store.url;
    let i = 0;
    let cancelled = false;
    function tick() {
      if (cancelled) return;
      i++;
      setTyped(url.slice(0, i));
      if (i < url.length) {
        typingRef.current = setTimeout(tick, 55);
      }
    }
    typingRef.current = setTimeout(tick, 400);
    return () => { cancelled = true; if (typingRef.current) clearTimeout(typingRef.current); };
  }, [phase, storeIdx, cycleKey]);

  /* Phase progression */
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase((p) => {
        const idx = PHASE_ORDER.indexOf(p);
        const next = PHASE_ORDER[idx + 1];
        if (!next) {
          // end of cycle → next store
          setStoreIdx((s) => (s + 1) % STORES.length);
          setCycleKey((k) => k + 1);
          return "input";
        }
        return next;
      });
    }, PHASE_MS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  const showResults = phase === "results";
  const showInput   = phase === "input" || phase === "clicking";
  const showScan    = phase === "scanning";

  return (
    <div className="h-full overflow-hidden relative bg-background">

      {/* ── INPUT VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-5 transition-all duration-500 ${showInput ? "opacity-100" : "opacity-0 pointer-events-none -translate-y-3"}`}>
        <div className="text-center space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">More Customers</p>
          <h2 className="text-xl font-bold tracking-tight leading-tight">
            See exactly why visitors<br />aren't buying
          </h2>
          <p className="text-sm text-muted-foreground">Connect your store and Grunt watches every session</p>
        </div>

        {/* URL input */}
        <div className="relative w-full max-w-sm">
          <div className="flex items-center gap-2 rounded-xl border-2 border-border bg-background px-4 py-3 text-sm shadow-sm">
            <span className="text-muted-foreground text-xs">https://</span>
            <span className="flex-1 font-medium text-foreground">{typed}<span className="animate-pulse">|</span></span>
          </div>
        </div>

        {/* Connect button with cursor */}
        <div className="relative">
          <button
            className={`relative px-7 py-3 bg-foreground text-background rounded-xl text-sm font-semibold transition-all duration-200 ${phase === "clicking" ? "scale-95 opacity-80" : ""}`}
          >
            Connect Store
          </button>
          {/* Cursor animates in during "clicking" phase */}
          <Cursor
            className={`absolute -bottom-3 -right-4 transition-all duration-500 ${phase === "clicking" ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 translate-x-4 translate-y-4"}`}
          />
        </div>
      </div>

      {/* ── SCANNING VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-4 transition-all duration-500 ${showScan ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center animate-pulse">
          <Eye className="w-5 h-5 text-background" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-sm font-semibold">Scanning {store.url}…</p>
          <p className="text-xs text-muted-foreground">Replaying visitor sessions</p>
        </div>
        {/* Progress bar */}
        <div className="w-48 h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-foreground rounded-full transition-all"
            style={{ width: showScan ? "100%" : "0%", transitionDuration: `${PHASE_MS.scanning - 200}ms` }}
          />
        </div>
      </div>

      {/* ── RESULTS VIEW ── */}
      <div className={`absolute inset-0 flex flex-col px-3 pt-3 pb-3 gap-0 transition-all duration-500 ${showResults ? "opacity-100" : "opacity-0 pointer-events-none translate-y-3"}`}>
        {/* Label: session replay */}
        <div className="flex items-center justify-between mb-1 px-0.5">
          <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest">Session Replay</span>
        </div>
        <SessionReplay key={`sr-${storeIdx}-${cycleKey}`} store={store} />

        {/* Label: report */}
        <div className="flex items-center justify-between mt-2 mb-1 px-0.5">
          <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest">Report</span>
        </div>
        <ReportPanel store={store} />
      </div>

    </div>
  );
}
