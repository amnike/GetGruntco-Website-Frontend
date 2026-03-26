import { useState, useEffect, useRef } from "react";
import { TrendingUp, Search, Share2, Zap, Code2, ArrowRight, Eye, CheckCircle2, TrendingUp as TrendUp } from "lucide-react";

/* ─── bento tiles ────────────────────────────────────── */
const GROW_TILES = [
  { title: "I need more sales",         desc: "Grunt helps you understand why visitors aren't buying — and fixes it.", icon: TrendingUp, span: "col-span-2", accent: "from-pink-500/10 to-rose-500/5",       iconColor: "text-pink-500",   border: "border-pink-100"   },
  { title: "I don't know what to sell", desc: "See what products and services you can start selling to make $$$.",    icon: Search,     span: "",           accent: "from-blue-500/10 to-sky-500/5",      iconColor: "text-blue-500",   border: "border-blue-100"   },
  { title: "I need help with social",   desc: "Get a full social media starter kit for every platform.",              icon: Share2,     span: "",           accent: "from-violet-500/10 to-purple-500/5", iconColor: "text-violet-500", border: "border-violet-100" },
  { title: "Automate My Business",      desc: "Tell Grunt what you need automated — it'll get it built and running.", icon: Zap,        span: "",           accent: "from-amber-500/10 to-yellow-500/5",  iconColor: "text-amber-500",  border: "border-amber-100"  },
  { title: "Build an app or website",   desc: "Describe your idea and Grunt AI will deliver it in under 90 minutes.", icon: Code2,      span: "",           accent: "from-indigo-500/10 to-violet-500/5", iconColor: "text-indigo-500", border: "border-indigo-100" },
];

/* ─── store data ─────────────────────────────────────── */
const STORES = [
  {
    url: "boutique-bags.com", price: "$189",
    issues: [
      { label: '"Price not worth it"', pct: 73 },
      { label: '"Need more reviews"',  pct: 21 },
    ],
    fix:    "Move testimonials above the price",
    metric: "+31%", metricLabel: "add-to-carts in 24 hrs",
  },
  {
    url: "freshbrew.store", price: "$34",
    issues: [
      { label: '"Shipping too slow"', pct: 58 },
      { label: '"Too many options"',  pct: 29 },
    ],
    fix:    "Show delivery estimate above fold",
    metric: "+27%", metricLabel: "checkout completions",
  },
  {
    url: "snackhaus.co", price: "$22",
    issues: [
      { label: '"Not sure what\'s in it"', pct: 64 },
      { label: '"No reviews yet"',         pct: 24 },
    ],
    fix:    "Added ingredients list above fold",
    metric: "+44%", metricLabel: "scroll-to-cart rate",
  },
];

type Phase = "bento" | "clicking_tile" | "input" | "clicking" | "scanning"
           | "results" | "fixing" | "rearranging" | "converted";

const PHASE_MS: Record<Phase, number> = {
  bento:         3200,
  clicking_tile:  700,
  input:         2400,
  clicking:       800,
  scanning:      2000,
  results:       2800,
  fixing:         600,
  rearranging:   2400,
  converted:     3200,
};

const PHASE_ORDER: Phase[] = [
  "bento", "clicking_tile", "input", "clicking",
  "scanning", "results", "fixing", "rearranging", "converted",
];

/* ─── Cursor SVG ─────────────────────────────────────── */
function Cursor({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="18" height="22" viewBox="0 0 18 22" fill="none">
      <path d="M0 0L0 17L4.5 13L7.5 20L9.5 19L6.5 12L12 12Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Session Replay browser ─────────────────────────── */
function SessionBrowser({
  store, rearranging = false,
}: {
  store: typeof STORES[0]; rearranging?: boolean;
}) {
  const [cursorY, setCursorY] = useState(62);
  useEffect(() => {
    if (rearranging) return;
    let y = 62; let dir = -1; let cancelled = false;
    function tick() {
      if (cancelled) return;
      y = Math.max(30, Math.min(72, y + dir * 16));
      if (y <= 30 || y >= 72) dir *= -1;
      setCursorY(y);
      setTimeout(tick, 700);
    }
    const t = setTimeout(tick, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [rearranging]);

  return (
    <div className="w-full bg-white rounded-t-xl overflow-hidden border border-b-0 border-gray-200 flex-shrink-0" style={{ height: "52%" }}>
      {/* chrome */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-[#f5f5f5]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3 bg-white border border-gray-200 rounded-md px-2.5 py-0.5 text-[10px] text-gray-500 text-center truncate">
          {store.url}
        </div>
        {!rearranging ? (
          <div className="flex items-center gap-1 text-[10px] font-semibold text-red-500">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            REC
          </div>
        ) : (
          <div className="flex items-center gap-1 text-[10px] font-semibold text-blue-500">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            FIXING
          </div>
        )}
      </div>

      {/* product wireframe */}
      <div className="flex h-full">
        {/* left: product image */}
        <div className="w-[38%] h-full bg-[#f0f0f0] flex items-center justify-center border-r border-gray-200">
          <div className="flex flex-col items-center gap-1 text-gray-300">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="w-10 h-1.5 bg-gray-200 rounded" />
          </div>
        </div>

        {/* right: product details — layout rearranges when fixing */}
        <div className="flex-1 px-3 py-2 flex flex-col gap-1.5 relative overflow-hidden">
          {/* Title */}
          <div className="w-3/4 h-2.5 bg-gray-800 rounded" />
          <div className="w-1/2 h-2 bg-gray-200 rounded" />

          {/* Reviews block — floats UP when rearranging */}
          <div
            className="flex flex-col gap-1 transition-all duration-1000 ease-in-out"
            style={{ order: rearranging ? -1 : 1, opacity: rearranging ? 1 : 0.6,
                     transform: rearranging ? "translateY(0)" : "translateY(0)",
                     borderLeft: rearranging ? "2px solid #22c55e" : "none",
                     paddingLeft: rearranging ? "4px" : "0" }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[10px] text-amber-400">★</span>
              ))}
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded" />
            <div className="w-4/5 h-1.5 bg-gray-100 rounded" />
          </div>

          {/* Price */}
          <div className="flex items-center gap-2" style={{ order: rearranging ? 0 : -1 }}>
            <span className="text-sm font-bold text-gray-900">{store.price}</span>
            <div className="w-8 h-2 bg-gray-200 rounded" />
          </div>

          {/* Add to cart */}
          <div className="flex gap-1.5">
            <div className={`flex-1 h-6 rounded-lg flex items-center justify-center transition-colors duration-700 ${rearranging ? "bg-green-600" : "bg-gray-900"}`}>
              <span className="text-white text-[9px] font-semibold">Add to Cart</span>
            </div>
            <div className="w-6 h-6 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-[9px]">♡</div>
          </div>

          {/* Cursor (hidden when rearranging) */}
          {!rearranging && (
            <Cursor
              className="absolute pointer-events-none drop-shadow-sm transition-all duration-700 ease-in-out"
              style={{ left: "68%", top: `${cursorY}%` }}
            />
          )}

          {/* Rearranging indicator arrow */}
          {rearranging && (
            <div className="absolute top-1 right-1 bg-green-100 border border-green-300 rounded px-1.5 py-0.5">
              <span className="text-[8px] text-green-700 font-semibold">↑ Moved</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Why panel (results + fixing) ──────────────────── */
function WhyPanel({
  store, phase, cursorOnButton,
}: {
  store: typeof STORES[0]; phase: Phase; cursorOnButton: boolean;
}) {
  const isFixing = phase === "fixing";
  return (
    <div className="w-full bg-white rounded-b-xl border border-gray-200 flex-1 overflow-hidden relative">
      {/* header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100">
        <Eye className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
        <span className="text-xs font-bold text-gray-900">Here's Why Visitors Aren't Buying</span>
      </div>

      {/* issue rows */}
      <div className="px-3 py-2 space-y-2">
        {store.issues.map((issue, i) => {
          const isTarget = i === 0;
          const btnPressed = isFixing && isTarget;
          return (
            <div key={issue.label} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="flex-shrink-0 w-8 h-5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center">
                  <span className="text-[9px] font-bold text-red-600">{issue.pct}%</span>
                </div>
                <span className="text-[11px] text-gray-700 truncate">{issue.label}</span>
              </div>
              {/* Fix It button */}
              <button
                className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all duration-150 border
                  ${isTarget
                    ? btnPressed
                      ? "bg-green-600 text-white border-green-600 scale-90"
                      : "bg-gray-900 text-white border-gray-900"
                    : "bg-gray-50 text-gray-400 border-gray-200"}
                `}
              >
                Fix It →
              </button>
            </div>
          );
        })}
      </div>

      {/* bottom hint */}
      <p className="px-3 pb-2 text-[9px] text-gray-400">{store.issues.length} issues found · Grunt can fix all of them automatically</p>

      {/* Cursor approaching / clicking Fix It */}
      <Cursor
        className="absolute pointer-events-none drop-shadow-sm transition-all duration-700 ease-in-out"
        style={{
          right: cursorOnButton ? "52px" : "80px",
          top:   cursorOnButton ? "46px" : "74px",
          opacity: cursorOnButton ? 1 : 0.7,
          transform: cursorOnButton ? "scale(1)" : "scale(0.85)",
        }}
      />
    </div>
  );
}

/* ─── Rearranging progress panel ────────────────────── */
function RearrangingPanel({ store, progress }: { store: typeof STORES[0]; progress: number }) {
  return (
    <div className="w-full bg-white rounded-b-xl border border-gray-200 flex-1 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100">
        <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
        </div>
        <span className="text-xs font-bold text-gray-900">Applying Fix…</span>
      </div>
      <div className="px-3 py-3 space-y-2">
        <p className="text-[11px] text-gray-600">{store.fix}</p>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all ease-linear"
            style={{ width: `${progress}%`, transitionDuration: "200ms" }}
          />
        </div>
        <p className="text-[9px] text-gray-400">{progress < 100 ? "Reordering page elements…" : "Done. Monitoring results."}</p>
      </div>
    </div>
  );
}

/* ─── Converted panel ────────────────────────────────── */
function ConvertedView({ store }: { store: typeof STORES[0] }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
      {/* Check badge */}
      <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg">
        <CheckCircle2 className="w-6 h-6 text-white" />
      </div>

      <div className="text-center space-y-1">
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest">Fix Applied · {store.url}</p>
        <h2 className="text-lg font-bold text-gray-900">{store.fix}</h2>
      </div>

      {/* Metric card */}
      <div className="w-full max-w-[260px] bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 flex items-center gap-4">
        <TrendUp className="w-8 h-8 text-green-500 flex-shrink-0" />
        <div>
          <p className="text-3xl font-black text-green-600 leading-none">{store.metric}</p>
          <p className="text-[11px] text-gray-500 mt-0.5">{store.metricLabel}</p>
        </div>
      </div>

      <p className="text-[10px] text-gray-400">Grunt monitors and adjusts automatically</p>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────── */
export default function MoreCustomersDemo() {
  const [phase, setPhase]       = useState<Phase>("bento");
  const [storeIdx, setStoreIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [typed, setTyped]       = useState("");
  const [hoveredTile, setHoveredTile] = useState(-1);
  const [rearrangeProgress, setRearrangeProgress] = useState(0);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const store = STORES[storeIdx];

  /* Bento tile hover cycle */
  useEffect(() => {
    if (phase !== "bento") { setHoveredTile(-1); return; }
    let i = 0; let cancelled = false;
    function tick() {
      if (cancelled) return;
      setHoveredTile(i % GROW_TILES.length); i++;
      setTimeout(tick, 550);
    }
    const t = setTimeout(tick, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [phase, cycleKey]);

  useEffect(() => { if (phase === "clicking_tile") setHoveredTile(0); }, [phase]);

  /* URL typing */
  useEffect(() => {
    if (phase !== "input") { setTyped(""); return; }
    setTyped(""); const url = store.url; let i = 0; let cancelled = false;
    function tick() {
      if (cancelled) return;
      i++; setTyped(url.slice(0, i));
      if (i < url.length) typingRef.current = setTimeout(tick, 55);
    }
    typingRef.current = setTimeout(tick, 400);
    return () => { cancelled = true; if (typingRef.current) clearTimeout(typingRef.current); };
  }, [phase, storeIdx, cycleKey]);

  /* Rearrange progress bar */
  useEffect(() => {
    if (phase !== "rearranging") { setRearrangeProgress(0); return; }
    setRearrangeProgress(0);
    const steps = [20, 50, 75, 90, 100];
    const delays = [300, 600, 900, 1300, 1800];
    const timers = steps.map((p, i) => setTimeout(() => setRearrangeProgress(p), delays[i]));
    return () => timers.forEach(clearTimeout);
  }, [phase, cycleKey]);

  /* Phase progression */
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase((p) => {
        const idx = PHASE_ORDER.indexOf(p);
        const next = PHASE_ORDER[idx + 1];
        if (!next) { setStoreIdx((s) => (s + 1) % STORES.length); setCycleKey((k) => k + 1); return "bento"; }
        return next;
      });
    }, PHASE_MS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  const showBento      = phase === "bento" || phase === "clicking_tile";
  const showInput      = phase === "input" || phase === "clicking";
  const showScan       = phase === "scanning";
  const showResults    = phase === "results" || phase === "fixing";
  const showRearrange  = phase === "rearranging";
  const showConverted  = phase === "converted";
  const cursorOnButton = phase === "fixing" || (phase === "results");

  return (
    <div className="h-full overflow-hidden relative bg-background">

      {/* ── BENTO VIEW ── */}
      <div className={`absolute inset-0 flex flex-col overflow-hidden p-4 sm:p-5 transition-all duration-500 ${showBento ? "opacity-100" : "opacity-0 pointer-events-none -translate-y-3"}`}>
        <div className="w-full flex flex-col gap-3 h-full">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-0.5">Grunt</p>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Grow your business</h1>
            <p className="text-muted-foreground mt-0.5 text-sm">What is your business struggling with?</p>
          </div>
          <div className="grid grid-cols-3 gap-2 flex-1">
            {GROW_TILES.map((tile, i) => {
              const Icon = tile.icon;
              const isActive  = hoveredTile === i;
              const isClicked = phase === "clicking_tile" && i === 0;
              return (
                <div key={tile.title}
                  className={`relative flex flex-col justify-between p-3 rounded-xl border bg-gradient-to-br ${tile.accent} transition-all duration-300 cursor-pointer ${tile.span} ${isActive ? `shadow-md -translate-y-0.5 ${tile.border}` : "border-border"} ${isClicked ? "scale-95 opacity-75" : ""}`}
                >
                  <div className="w-7 h-7 rounded-lg bg-background flex items-center justify-center shadow-sm border">
                    <Icon className={`w-3.5 h-3.5 ${tile.iconColor}`} />
                  </div>
                  <div className="flex items-end justify-between gap-2 mt-2">
                    <div>
                      <h2 className="text-xs font-semibold leading-tight">{tile.title}</h2>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug line-clamp-2">{tile.desc}</p>
                    </div>
                    <ArrowRight className="w-3 h-3 shrink-0 text-muted-foreground" />
                  </div>
                  {i === 0 && (phase === "clicking_tile" || (phase === "bento" && hoveredTile === 0)) && (
                    <Cursor className="absolute bottom-2 right-2 drop-shadow-sm" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── INPUT VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-5 transition-all duration-500 ${showInput ? "opacity-100" : "opacity-0 pointer-events-none -translate-y-3"}`}>
        <div className="text-center space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">More Customers</p>
          <h2 className="text-xl font-bold tracking-tight leading-tight">See exactly why visitors<br />aren't buying</h2>
          <p className="text-sm text-muted-foreground">Connect your store to turn visitors into buyers!</p>
        </div>
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 rounded-xl border-2 border-border bg-background px-4 py-3 text-sm shadow-sm">
            <span className="text-muted-foreground text-xs">https://</span>
            <span className="flex-1 font-medium">{typed}<span className="animate-pulse">|</span></span>
          </div>
        </div>
        <div className="relative">
          <button className={`px-7 py-3 bg-foreground text-background rounded-xl text-sm font-semibold transition-all duration-200 ${phase === "clicking" ? "scale-95 opacity-80" : ""}`}>
            Connect Store
          </button>
          <Cursor className={`absolute -bottom-3 -right-4 transition-all duration-500 ${phase === "clicking" ? "opacity-100" : "opacity-0 translate-x-4 translate-y-4"}`} />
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
        <div className="w-48 h-1 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-foreground rounded-full transition-all"
            style={{ width: showScan ? "100%" : "0%", transitionDuration: `${PHASE_MS.scanning - 200}ms` }} />
        </div>
      </div>

      {/* ── RESULTS + FIXING VIEW (session replay top, why panel bottom) ── */}
      <div className={`absolute inset-0 flex flex-col px-3 pt-3 pb-3 transition-all duration-500 ${showResults ? "opacity-100" : "opacity-0 pointer-events-none translate-y-3"}`}>
        <SessionBrowser key={`sb-${storeIdx}-${cycleKey}`} store={store} rearranging={false} />
        <WhyPanel store={store} phase={phase} cursorOnButton={cursorOnButton} />
      </div>

      {/* ── REARRANGING VIEW (browser animating top, progress bottom) ── */}
      <div className={`absolute inset-0 flex flex-col px-3 pt-3 pb-3 transition-all duration-500 ${showRearrange ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <SessionBrowser key={`rb-${storeIdx}-${cycleKey}`} store={store} rearranging={true} />
        <RearrangingPanel store={store} progress={rearrangeProgress} />
      </div>

      {/* ── CONVERTED VIEW ── */}
      <div className={`absolute inset-0 transition-all duration-500 ${showConverted ? "opacity-100" : "opacity-0 pointer-events-none scale-95"}`}>
        <ConvertedView store={store} />
      </div>

    </div>
  );
}
