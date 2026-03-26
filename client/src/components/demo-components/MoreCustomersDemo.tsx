import { useState, useEffect, useRef } from "react";
import { TrendingUp, Search, Share2, Zap, Code2, ArrowRight, Eye, CheckCircle2 } from "lucide-react";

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
    url: "yourstore.com", price: "$189",
    said:     [{ quote: '"Price not worth it"', pct: 73 }, { quote: '"Need more reviews"', pct: 21 }, { quote: "Other", pct: 6 }],
    observed: ["4.2x scroll reversals near pricing", "62% hovered on $189 for 6+ sec", "2,847 sessions this week"],
    fix: "Move testimonials above the price",
    metric: "+31%", metricLabel: "add-to-carts in 24 hrs",
  },
  {
    url: "freshbrew.store", price: "$34",
    said:     [{ quote: '"Shipping too slow"', pct: 58 }, { quote: '"Too many options"', pct: 29 }, { quote: "Other", pct: 13 }],
    observed: ["3.1x rage-clicks on checkout button", "47% left at shipping step", "1,204 sessions this week"],
    fix: "Show delivery estimate above fold",
    metric: "+27%", metricLabel: "checkout completions",
  },
  {
    url: "snackhaus.co", price: "$22",
    said:     [{ quote: '"Not sure what\'s in it"', pct: 64 }, { quote: '"No reviews yet"', pct: 24 }, { quote: "Other", pct: 12 }],
    observed: ["5.7x pauses on ingredients section", "71% bounced before scrolling past hero", "3,512 sessions this week"],
    fix: "Add ingredients list above fold",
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
  fixing:         700,
  rearranging:   2800,
  converted:     3000,
};

const PHASE_ORDER: Phase[] = [
  "bento", "clicking_tile", "input", "clicking",
  "scanning", "results", "fixing", "rearranging", "converted",
];

/* ─── Cursor + ClickRipple (mirrors StudioDemo pattern) ── */
function CursorSVG() {
  return (
    <svg width="16" height="20" viewBox="0 0 18 22" fill="none">
      <path d="M0 0L0 17L4.5 13L7.5 20L9.5 19L6.5 12L12 12Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ClickRipple() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <div className="w-7 h-7 rounded-full border-2 border-pink-400 animate-ping opacity-60" />
    </div>
  );
}

/* Cursor kept for session-replay moving cursor */
function Cursor({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="16" height="20" viewBox="0 0 18 22" fill="none">
      <path d="M0 0L0 17L4.5 13L7.5 20L9.5 19L6.5 12L12 12Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Session Replay browser ─────────────────────────── */
function SessionBrowser({ store, scrollOffset = 0 }: { store: typeof STORES[0]; scrollOffset?: number }) {
  return (
    <div className="w-full bg-white rounded-t-xl overflow-hidden border border-b-0 border-gray-200 flex-shrink-0" style={{ height: "52%" }}>
      {/* chrome bar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-gray-200 bg-[#f5f5f5]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3 bg-white border border-gray-200 rounded-md px-2 py-0.5 text-[10px] text-gray-500 text-center truncate">
          {store.url}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-semibold text-red-500">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          REC
        </div>
      </div>

      {/* product wireframe — content scrolls slowly via translateY */}
      <div className="flex h-full overflow-hidden">
        {/* left: product image placeholder */}
        <div className="w-[38%] h-full bg-[#f0f0f0] flex items-center justify-center border-r border-gray-200 flex-shrink-0">
          <div className="flex flex-col items-center gap-1.5 text-gray-300">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="w-12 h-1.5 bg-gray-200 rounded" />
          </div>
        </div>
        {/* right: product details — shifts up to simulate customer scrolling */}
        <div className="flex-1 px-3 py-2.5 flex flex-col gap-1.5 relative overflow-hidden">
          <div
            className="flex flex-col gap-1.5"
            style={{
              transform: `translateY(-${scrollOffset}px)`,
              transition: "transform 0.6s linear",
            }}
          >
            <div className="w-3/4 h-3 bg-gray-800 rounded" />
            <div className="w-1/2 h-2 bg-gray-200 rounded" />
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-gray-900">{store.price}</span>
              <div className="w-10 h-2 bg-gray-200 rounded" />
            </div>
            <div className="space-y-1">
              <div className="w-full h-1.5 bg-gray-100 rounded" />
              <div className="w-5/6 h-1.5 bg-gray-100 rounded" />
              <div className="w-3/4 h-1.5 bg-gray-100 rounded" />
            </div>
            <div className="flex gap-1.5">
              <div className="flex-1 h-6 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white text-[9px] font-semibold">Add to Cart</span>
              </div>
              <div className="w-6 h-6 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-[9px]">♡</div>
            </div>
            {/* reviews */}
            <div className="mt-0.5">
              <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-1">Customer Reviews</p>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <span key={i} className={`text-[10px] ${i < 4 ? "text-amber-400" : "text-gray-300"}`}>★</span>)}
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded mb-0.5" />
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[10px] text-amber-400">★</span>)}
              </div>
              <div className="w-4/5 h-1.5 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Session Replay with rearranging animation ──────── */
function RearrangingBrowser({ store, progress }: { store: typeof STORES[0]; progress: number }) {
  const reviewsLifted = progress > 40;
  return (
    <div className="w-full bg-white rounded-xl overflow-hidden border border-gray-200 flex-1">
      {/* chrome bar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-gray-200 bg-[#f5f5f5]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 mx-3 bg-white border border-gray-200 rounded-md px-2 py-0.5 text-[10px] text-gray-500 text-center truncate">
          {store.url}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-semibold text-red-500">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          REC
        </div>
      </div>

      {/* product wireframe — reviews travel up */}
      <div className="flex h-full overflow-hidden">
        {/* left */}
        <div className="w-[38%] h-full bg-[#f0f0f0] flex items-center justify-center border-r border-gray-200">
          <div className="flex flex-col items-center gap-1.5 text-gray-300">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div className="w-12 h-1.5 bg-gray-200 rounded" />
          </div>
        </div>
        {/* right: animated layout — groups swap via translateY */}
        <div className="flex-1 px-3 py-2.5 relative overflow-hidden">
          <div className="w-3/4 h-3 bg-gray-800 rounded mb-1.5" />
          <div className="w-1/2 h-2 bg-gray-200 rounded mb-2" />

          {/*
            BEFORE: price top=0, reviews below at 130 (well below price+cart ~80px tall)
            AFTER:  reviews top=0, price below at 116 (well below reviews ~88px tall)
            Container: 220px so both states are fully visible
          */}
          <div className="relative" style={{ height: "220px" }}>

            {/* Price + desc + cart — starts at top (0), drops to 116 */}
            <div
              className="absolute inset-x-0"
              style={{
                top: reviewsLifted ? 116 : 0,
                transition: "top 550ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-bold text-gray-900">{store.price}</span>
                <div className="w-10 h-2 bg-gray-200 rounded" />
              </div>
              <div className="space-y-2 mb-2">
                <div className="w-full h-1.5 bg-gray-100 rounded" />
                <div className="w-5/6 h-1.5 bg-gray-100 rounded" />
              </div>
              <div className="flex gap-1.5">
                <div className="flex-1 h-7 bg-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-white text-[9px] font-semibold">Add to Cart</span>
                </div>
                <div className="w-7 h-7 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-[9px]">♡</div>
              </div>
            </div>

            {/* Customer Reviews — starts at 130, flies up to 0 */}
            <div
              className="absolute inset-x-0"
              style={{
                top: reviewsLifted ? 0 : 130,
                transition: "top 550ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <p className="text-[8px] font-semibold text-gray-400 tracking-widest uppercase mb-2">Customer Reviews</p>
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[10px] text-amber-400">★</span>)}
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded mb-2" />
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[10px] text-amber-400">★</span>)}
              </div>
              <div className="w-4/5 h-1.5 bg-gray-100 rounded" />
            </div>

          </div>

          {/* cursor */}
          <Cursor className="absolute pointer-events-none drop-shadow" style={{ left: "48%", top: "42%" }} />
        </div>
      </div>
    </div>
  );
}

/* ─── Report panel (original 3-col) ─────────────────── */
function ReportPanel({
  store, showFixIt, fixItPressed, cursorApproaching,
}: {
  store: typeof STORES[0];
  showFixIt: boolean;
  fixItPressed: boolean;
  cursorApproaching: boolean;
}) {
  return (
    <div className="w-full bg-white rounded-b-xl border border-t-0 border-gray-200 relative overflow-hidden">
      {/* header row */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gray-900 flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-bold text-gray-900">Your Report</span>
        </div>
        {/* Fix It button */}
        <button
          className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition-all duration-200
            ${showFixIt
              ? fixItPressed
                ? "bg-green-500 text-white border-green-500 scale-90"
                : "bg-gray-900 text-white border-gray-900"
              : "opacity-0 pointer-events-none bg-gray-100 text-gray-400 border-gray-200"}
          `}
        >
          Fix It →
        </button>

        {/* cursor drifting to Fix It button */}
        {showFixIt && !fixItPressed && (
          <Cursor
            className="absolute pointer-events-none drop-shadow transition-all duration-1000 ease-in-out"
            style={{
              right: cursorApproaching ? "60px" : "120px",
              top: cursorApproaching ? "8px" : "20px",
            }}
          />
        )}
      </div>

      {/* 3-column body */}
      <div className="grid grid-cols-3 gap-0 px-3 py-2.5">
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

/* ─── Converted view ─────────────────────────────────── */
function ConvertedView({ store }: { store: typeof STORES[0] }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
      <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg">
        <CheckCircle2 className="w-6 h-6 text-white" />
      </div>
      <div className="text-center space-y-1">
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest">Fix Applied · {store.url}</p>
        <h2 className="text-lg font-bold text-gray-900">{store.fix}</h2>
      </div>
      <div className="w-full max-w-[260px] bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 flex items-center gap-4">
        <TrendingUp className="w-8 h-8 text-green-500 flex-shrink-0" />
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
  const [scrollOffset, setScrollOffset] = useState(0);
  const [rearrangeProgress, setRearrangeProgress] = useState(0);
  const [cursorApproaching, setCursorApproaching] = useState(false);
  /* Bento tile cursor */
  const [bentoCursorX, setBentoCursorX] = useState(85);
  const [bentoCursorY, setBentoCursorY] = useState(10);
  const [bentoCursorVisible, setBentoCursorVisible] = useState(false);
  const [bentoClicking, setBentoClicking] = useState(false);
  /* Connect Store cursor */
  const [connectCursorX, setConnectCursorX] = useState(85);
  const [connectCursorY, setConnectCursorY] = useState(10);
  const [connectCursorVisible, setConnectCursorVisible] = useState(false);
  const [connectClicking, setConnectClicking] = useState(false);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const store = STORES[storeIdx];

  /* Bento tile hover cycle (visual only — cursor movement is separate) */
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

  /* ── Bento cursor: glides to "I need more sales" tile ── */
  useEffect(() => {
    if (phase !== "bento") return;
    setBentoCursorX(85); setBentoCursorY(10);
    setBentoCursorVisible(false); setBentoClicking(false);
    const t1 = setTimeout(() => setBentoCursorVisible(true), 1800);
    const t2 = setTimeout(() => { setBentoCursorX(30); setBentoCursorY(30); }, 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase, cycleKey]);

  /* ── clicking_tile: cursor stays, clicking fires ── */
  useEffect(() => {
    if (phase !== "clicking_tile") { setBentoClicking(false); return; }
    setBentoCursorVisible(true);
    setBentoCursorX(30); setBentoCursorY(30);
    const t = setTimeout(() => setBentoClicking(true), 100);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  /* ── Connect Store cursor: appears after typing, glides to button ── */
  useEffect(() => {
    if (phase !== "input") return;
    setConnectCursorX(85); setConnectCursorY(10);
    setConnectCursorVisible(false); setConnectClicking(false);
    const t1 = setTimeout(() => setConnectCursorVisible(true), 1400);
    const t2 = setTimeout(() => { setConnectCursorX(50); setConnectCursorY(70); }, 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase, cycleKey]);

  /* ── clicking: cursor stays on button, clicking fires ── */
  useEffect(() => {
    if (phase !== "clicking") { setConnectClicking(false); return; }
    setConnectCursorVisible(true);
    setConnectCursorX(50); setConnectCursorY(70);
    const t = setTimeout(() => setConnectClicking(true), 100);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  /* Slow page scroll — simulates customer browsing in session replay */
  useEffect(() => {
    if (phase !== "results" && phase !== "fixing") { setScrollOffset(0); return; }
    /* Animate from 0 → 28px over ~2.4 s in small steps for a smooth drift */
    let offset = 0; let cancelled = false;
    function tick() {
      if (cancelled) return;
      offset = Math.min(offset + 0.4, 28);
      setScrollOffset(offset);
      if (offset < 28) setTimeout(tick, 50);
    }
    setTimeout(tick, 300);
    return () => { cancelled = true; };
  }, [phase, cycleKey]);

  /* Cursor approach Fix It button */
  useEffect(() => {
    if (phase !== "results") { setCursorApproaching(false); return; }
    const t = setTimeout(() => setCursorApproaching(true), 1600);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  /* URL typing — only starts in "input" phase; "clicking" phase preserves the typed text */
  useEffect(() => {
    if (phase === "clicking") return; // keep whatever is typed, don't restart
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

  /* Rearrange progress */
  useEffect(() => {
    if (phase !== "rearranging") { setRearrangeProgress(0); return; }
    setRearrangeProgress(0);
    const steps = [20, 50, 80, 100];
    const delays = [300, 700, 1200, 1800];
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

  const showBento     = phase === "bento" || phase === "clicking_tile";
  const showInput     = phase === "input" || phase === "clicking";
  const showScan      = phase === "scanning";
  const showReport    = phase === "results" || phase === "fixing";
  const showRearrange = phase === "rearranging";
  const showConverted = phase === "converted";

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
          <div className="grid grid-cols-3 gap-2 flex-1 relative">
            {GROW_TILES.map((tile, i) => {
              const Icon = tile.icon;
              const isActive  = hoveredTile === i;
              const isClicked = phase === "clicking_tile" && i === 0;
              return (
                <div key={tile.title}
                  className={`relative flex flex-col justify-between p-3 rounded-xl border bg-gradient-to-br ${tile.accent} transition-all duration-300 cursor-pointer ${tile.span} ${isActive ? `shadow-md -translate-y-0.5 ${tile.border}` : "border-border"} ${isClicked ? "scale-[0.97] brightness-95" : ""}`}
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
                </div>
              );
            })}

            {/* Cursor — glides from top-right to tile centre, then clicks */}
            {bentoCursorVisible && (
              <div className="absolute pointer-events-none z-20"
                style={{
                  left: `${bentoCursorX}%`, top: `${bentoCursorY}%`,
                  transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
                  transform: "translate(-50%,-50%)",
                }}>
                <div className={`transition-transform duration-75 ${bentoClicking ? "scale-75" : "scale-100"}`}>
                  <CursorSVG />
                </div>
              </div>
            )}

            {/* Click ripple on the tile */}
            {bentoClicking && (
              <div className="absolute pointer-events-none z-10"
                style={{ left: `${bentoCursorX}%`, top: `${bentoCursorY}%`, transform: "translate(-50%,-50%)" }}>
                <div className="w-8 h-8 rounded-full border-2 border-pink-400 animate-ping opacity-60" />
              </div>
            )}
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
          <button
            className={`px-7 py-3 bg-foreground text-background rounded-xl text-sm font-semibold transition-all duration-150 ${connectClicking ? "scale-95 brightness-75" : ""}`}
          >
            Connect Store
          </button>
          {connectClicking && <ClickRipple />}
        </div>

        {/* Cursor — glides from top-right to button centre, then clicks */}
        {connectCursorVisible && (
          <div className="absolute pointer-events-none z-20"
            style={{
              left: `${connectCursorX}%`, top: `${connectCursorY}%`,
              transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
              transform: "translate(-50%,-50%)",
            }}>
            <div className={`transition-transform duration-75 ${connectClicking ? "scale-75" : "scale-100"}`}>
              <CursorSVG />
            </div>
          </div>
        )}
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

      {/* ── REPORT VIEW (session replay top + 3-col report bottom) ── */}
      <div className={`absolute inset-0 flex flex-col px-3 pt-3 pb-2 transition-all duration-500 ${showReport ? "opacity-100" : "opacity-0 pointer-events-none translate-y-3"}`}>
        <SessionBrowser key={`sb-${storeIdx}-${cycleKey}`} store={store} scrollOffset={scrollOffset} />
        <ReportPanel
          store={store}
          showFixIt={true}
          fixItPressed={phase === "fixing"}
          cursorApproaching={cursorApproaching}
        />
      </div>

      {/* ── REARRANGING VIEW ── */}
      <div className={`absolute inset-0 flex flex-col px-3 pt-3 pb-2 transition-all duration-500 ${showRearrange ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <RearrangingBrowser
          key={`rb-${storeIdx}-${cycleKey}`}
          store={store}
          progress={rearrangeProgress}
        />
        {/* small status strip */}
        <div className="flex items-center gap-2 px-3 py-2 bg-white border border-t-0 border-gray-200 rounded-b-xl">
          <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full transition-all ease-linear"
              style={{ width: `${rearrangeProgress}%`, transitionDuration: "300ms" }} />
          </div>
          <span className="text-[10px] text-gray-500 font-medium flex-shrink-0">
            {rearrangeProgress < 100 ? "Applying fix…" : "Done ✓"}
          </span>
        </div>
      </div>

      {/* ── CONVERTED VIEW ── */}
      <div className={`absolute inset-0 transition-all duration-500 ${showConverted ? "opacity-100" : "opacity-0 pointer-events-none scale-95"}`}>
        <ConvertedView store={store} />
      </div>

    </div>
  );
}
