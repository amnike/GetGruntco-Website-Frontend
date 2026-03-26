import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight, Film, CheckCircle2, AlertTriangle, Brain, Eye, Zap, TrendingUp } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SiGoogleanalytics, SiHotjar } from "react-icons/si";

import _a from "@assets/frank-body-logo-black-cmyk_1771389838353.png";
import _b from "@assets/Lush_logo_logotype_1771390160886.png";
import _c from "@assets/306-3062269_uniqlo-logo_1771390300984.png";
import _e from "@assets/Lululemon-Logo-PNG-Clipart_1771390492347.png";
import _f from "@assets/aritzia-logo-2017-_1771390520617.png";
import _g from "@assets/Luseta-logo_1771390523863.png";

const _logos = [_a, _b, _c, _e, _f, _g];

const SIGNUP_URL = "https://app.getgrunt.co/";

function useVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return visible;
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(16px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <span key={s} className={`text-[8px] ${s <= count ? "text-amber-400" : "text-gray-200"}`}>&#9733;</span>
      ))}
    </div>
  );
}

function VisitorStoryDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);
  const [frame, setFrame] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 15 });
  const scrollRef = useRef(0);
  const cursorRef = useRef({ x: 50, y: 15 });
  const animRef = useRef<number>(0);

  const reviews = [
    { stars: 5, text: "Super comfortable right out of the box. Wore them for a half marathon with zero blisters." },
    { stars: 4, text: "Great cushioning and the carbon plate really helps on longer runs. Runs slightly narrow." },
    { stars: 4, text: "Fast delivery, solid build quality. Love the colorways they offer." },
  ];

  const story = [
    { cursor: { x: 50, y: 15 }, scroll: 0, log: "Visitor arrived from Facebook ad", logType: "info" as const },
    { cursor: { x: 55, y: 25 }, scroll: 0, log: "Searching for \"waterproof\" in title...", logType: "info" as const },
    { cursor: { x: 40, y: 40 }, scroll: 20, log: "Reading product description", logType: "info" as const },
    { cursor: { x: 45, y: 50 }, scroll: 40, log: "\"Waterproof\" not found in description", logType: "warn" as const },
    { cursor: { x: 50, y: 55 }, scroll: 60, log: "Scrolled past price. Did not react.", logType: "info" as const },
    { cursor: { x: 48, y: 70 }, scroll: 100, log: "Jumped to reviews looking for answers", logType: "warn" as const },
    { cursor: { x: 52, y: 78 }, scroll: 120, log: "Only 3 reviews. None mention waterproof.", logType: "warn" as const },
    { cursor: { x: 50, y: 82 }, scroll: 140, log: "Scrolled back up to description", logType: "warn" as const },
    { cursor: { x: 30, y: 20 }, scroll: 10, log: "Re-read description one more time", logType: "warn" as const },
    { cursor: { x: 10, y: 5 }, scroll: 0, log: "Visitor left. Could not find what they needed.", logType: "exit" as const },
  ];

  useEffect(() => {
    if (!vis) return;
    let i = 0;
    let pausing = false;
    const iv = setInterval(() => {
      if (pausing) return;
      i++;
      if (i >= story.length) {
        pausing = true;
        setTimeout(() => {
          i = 0;
          scrollRef.current = 0;
          cursorRef.current = { x: 50, y: 15 };
          setFrame(0);
          pausing = false;
        }, 3000);
        return;
      }
      setFrame(i);
    }, 1800);
    setFrame(0);
    return () => clearInterval(iv);
  }, [vis]);

  useEffect(() => {
    const target = story[frame];
    const targetScroll = target.scroll;
    const targetCursor = target.cursor;
    let startTime: number | null = null;
    const duration = 1400;
    const startScroll = scrollRef.current;
    const startCursor = { ...cursorRef.current };

    const easeInOut = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOut(progress);

      const jitterX = (Math.random() - 0.5) * 0.6;
      const jitterY = (Math.random() - 0.5) * 0.4;

      scrollRef.current = startScroll + (targetScroll - startScroll) * eased;
      cursorRef.current = {
        x: startCursor.x + (targetCursor.x - startCursor.x) * eased + (progress < 1 ? jitterX : 0),
        y: startCursor.y + (targetCursor.y - startCursor.y) * eased + (progress < 1 ? jitterY : 0),
      };

      setScrollY(scrollRef.current);
      setCursorPos({ x: cursorRef.current.x, y: cursorRef.current.y });

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [frame]);

  const logColors = { info: "text-gray-500", warn: "text-amber-600", exit: "text-red-500 font-semibold" };
  const dotColors = { info: "bg-gray-300", warn: "bg-amber-400", exit: "bg-red-500" };

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
      <div className="bg-gray-100 px-3 py-1.5 flex items-center gap-1.5 border-b border-gray-200">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 bg-white rounded px-2 py-0.5 text-[9px] text-gray-400 text-center font-mono">stepstore.com/air-runner-pro</div>
      </div>

      <div className="grid sm:grid-cols-2 divide-x divide-gray-100">
        {/* Left: Session replay */}
        <div className="flex flex-col" style={{ height: 380 }}>
          <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">Session Replay</span>
            </div>
            <span className="text-[9px] text-gray-400 font-mono">0:{String(Math.min(Math.floor((frame * 1.8) + 3), 18)).padStart(2, '0')}</span>
          </div>
        <div className="relative overflow-hidden flex-1">
          <div
            className="absolute inset-x-0 px-4 pt-3 space-y-3"
            style={{ transform: `translateY(-${scrollY}px)` }}
          >
            <div className="bg-gray-100 rounded-lg h-28 flex items-center justify-center">
              <span className="text-xs text-gray-400">Air Runner Pro</span>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Air Runner Pro</p>
              <p className="text-xs text-gray-500 mt-0.5">Lightweight running shoe built for speed</p>
            </div>
            <p className="text-base font-bold text-gray-900">$189.00</p>
            <div className="space-y-1.5">
              <p className="text-[11px] text-gray-600 leading-relaxed">Designed for serious runners. Features responsive cushioning, breathable mesh upper, and a carbon-fiber plate for energy return.</p>
              <p className="text-[11px] text-gray-400 leading-relaxed">Available in 6 colors. True to size.</p>
            </div>
            <div className="bg-gray-900 rounded-lg py-2.5 text-center">
              <span className="text-xs text-white font-semibold">Add to Cart</span>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-[11px] font-semibold text-gray-700 mb-2.5">Reviews (3)</p>
              <div className="space-y-2.5">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-2.5">
                    <StarRating count={r.stars} />
                    <p className="text-[10px] text-gray-500 leading-relaxed mt-1">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="absolute z-10 pointer-events-none"
            style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%`, transform: "translate(-50%, -50%)" }}
          >
            <svg width="16" height="20" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
              <path d="M1 1L1 18L6 13L11 22L14 21L9 12L16 12L1 1Z" fill="#111827" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>
        </div>
        </div>

        {/* Right: Grunt platform */}
        <div className="flex flex-col bg-gray-50/50" style={{ height: 380 }}>
          <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <img loading="lazy" decoding="async" src="/favicon.png" alt="" className="w-4 h-4" />
              <span className="text-xs font-semibold text-gray-900">Grunt</span>
              <span className="text-[9px] text-gray-400 font-mono bg-gray-100 px-1.5 py-0.5 rounded">Visitor #847</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-emerald-600 font-medium">Tracking</span>
            </div>
          </div>
          <div className="flex-1 px-4 py-3 overflow-hidden flex flex-col">
            <div className="flex-1 space-y-0 overflow-hidden">
              {story.slice(0, frame + 1).map((s, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 py-1.5 transition-all duration-300 ${i === frame ? "opacity-100" : i >= frame - 3 ? "opacity-40" : "opacity-15"}`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${dotColors[s.logType]}`} />
                  <p className={`text-[11px] leading-relaxed ${logColors[s.logType]}`}>{s.log}</p>
                </div>
              ))}
              {frame < story.length - 1 && (
                <div className="py-1.5 pl-4">
                  <span className="inline-block w-1 h-1 rounded-full bg-gray-300 animate-pulse" />
                </div>
              )}
            </div>
            {frame === story.length - 1 && (
              <div className="mt-auto pt-3">
                <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                  <p className="text-[11px] text-red-700 font-medium leading-relaxed">
                    This visitor wanted a waterproof running shoe. Your page never mentions it. Neither do your reviews. They left to find one that does.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DiagnosisDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!vis) return;
    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 1800),
      setTimeout(() => setStep(3), 3200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [vis]);

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">GRUNT DIAGNOSIS REPORT</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-mono">Live</span>
        </div>
      </div>
      <div className="p-4 sm:p-5 space-y-3" style={{ minHeight: 260 }}>
        <div className={`transition-all duration-500 ${step >= 1 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-200">
            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-red-700 mb-0.5">Problem #1: Price shown before value</p>
              <p className="text-xs text-gray-600">68% of visitors see the price within 3 seconds. Only 12% have scrolled past the product benefits by then. They leave before understanding why it costs what it costs.</p>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 2 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-amber-700 mb-0.5">Problem #2: Add to Cart hover-then-abandon</p>
              <p className="text-xs text-gray-600">23% of visitors move their cursor to Add to Cart and pull away. They want to buy but something is stopping them at the last moment. Likely missing trust signals near the button.</p>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 3 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-emerald-700 mb-0.5">Recommended fix</p>
              <p className="text-xs text-gray-600">Move value callouts above the price. Add "Free shipping" and "30-day returns" badges next to Add to Cart. Estimated impact: +18-24% conversion rate.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoFixDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);
  const [phase, setPhase] = useState<"before" | "fixing" | "after">("before");

  useEffect(() => {
    if (!vis) return;
    const cycle = () => {
      setPhase("before");
      const t1 = setTimeout(() => setPhase("fixing"), 2500);
      const t2 = setTimeout(() => setPhase("after"), 5000);
      const t3 = setTimeout(cycle, 9000);
      return [t1, t2, t3];
    };
    const timers = cycle();
    return () => timers.forEach(clearTimeout);
  }, [vis]);

  const codeLines = [
    "// grunt-fix: value-before-price",
    "moveSection('.product-benefits', { before: '.price-block' });",
    "addBadge('.add-to-cart', ['Free Shipping', '30-Day Returns']);",
    "deploying to store...",
  ];

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex gap-2">
          {(["before", "fixing", "after"] as const).map((p) => (
            <span key={p} className={`text-[10px] font-mono uppercase tracking-widest transition-colors ${phase === p ? "text-gray-900" : "text-gray-300"}`}>
              {p === "before" ? "Before" : p === "fixing" ? "Fixing..." : "After"}
            </span>
          ))}
        </div>
        {phase === "fixing" && (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] text-amber-600 font-mono">Deploying</span>
          </div>
        )}
        {phase === "after" && (
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] text-emerald-600 font-mono">Live</span>
          </div>
        )}
      </div>

      <div className="relative" style={{ height: 280 }}>
        {/* Before state */}
        <div className={`absolute inset-0 p-4 transition-opacity duration-500 ${phase === "before" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 space-y-2 h-full">
            <div className="bg-gray-200 rounded h-14 flex items-center justify-center">
              <span className="text-[9px] text-gray-400">Product Image</span>
            </div>
            <div className="bg-red-50 border border-red-200 rounded p-2 relative">
              <span className="absolute -top-1.5 -right-1 bg-red-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Issue</span>
              <p className="text-xs font-bold text-gray-900">$299.00</p>
              <p className="text-[9px] text-red-500">Price shown before benefits</p>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 bg-gray-200 rounded w-full" />
              <div className="h-1.5 bg-gray-200 rounded w-4/5" />
            </div>
            <div className="bg-red-50 border border-red-200 rounded p-2 relative">
              <span className="absolute -top-1.5 -right-1 bg-red-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Issue</span>
              <div className="bg-gray-300 rounded py-1.5 text-center">
                <span className="text-[10px] text-gray-600 font-medium">Add to Cart</span>
              </div>
              <p className="text-[9px] text-red-500 mt-1">No trust signals near button</p>
            </div>
          </div>
        </div>

        {/* Fixing state */}
        <div className={`absolute inset-0 p-4 transition-opacity duration-500 ${phase === "fixing" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <div className="bg-gray-900 rounded-xl p-4 h-full font-mono text-xs space-y-2 overflow-hidden">
            {codeLines.map((line, i) => (
              <div
                key={i}
                className="transition-all duration-500"
                style={{
                  opacity: phase === "fixing" ? 1 : 0,
                  transform: phase === "fixing" ? "none" : "translateY(8px)",
                  transitionDelay: `${i * 400}ms`,
                }}
              >
                <span className={`${i === 0 ? "text-gray-500" : i === 3 ? "text-emerald-400" : "text-amber-300"}`}>{line}</span>
              </div>
            ))}
            {phase === "fixing" && (
              <div className="mt-4 flex items-center gap-2" style={{ animationDelay: "1.2s" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-gray-500 text-[10px]">12.8 seconds total</span>
              </div>
            )}
          </div>
        </div>

        {/* After state */}
        <div className={`absolute inset-0 p-4 transition-opacity duration-500 ${phase === "after" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <div className="bg-gray-50 rounded-xl border border-emerald-200 p-3 space-y-2 h-full">
            <div className="bg-gray-200 rounded h-10 flex items-center justify-center">
              <span className="text-[9px] text-gray-400">Product Image</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded p-2 relative">
              <span className="absolute -top-1.5 -right-1 bg-emerald-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Fixed</span>
              <p className="text-[10px] font-bold text-gray-900 mb-0.5">Why customers love it</p>
              <div className="flex flex-wrap gap-x-2">
                <p className="text-[9px] text-gray-600 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-500" /> Noise cancellation</p>
                <p className="text-[9px] text-gray-600 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-500" /> 40hr battery</p>
              </div>
            </div>
            <p className="text-xs font-bold text-gray-900">$299.00</p>
            <div className="bg-emerald-600 rounded py-1.5 text-center relative">
              <span className="text-[10px] text-white font-medium">Add to Cart</span>
            </div>
            <div className="flex gap-2 justify-center">
              <span className="text-[8px] text-gray-500 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-400" /> Free Shipping</span>
              <span className="text-[8px] text-gray-500 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-400" /> 30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdFlyingBlind() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">
              AI Agents for E-Commerce
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-2">
              Stop Wasting $$
            </h1>
            <h1 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              On Ad Spend
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              Grunt watches and studies your visitors, figures out what they wanted, and restructures your page to turn them into paying customers.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <a
              href="#blind-spot"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition-colors text-sm"
            >
              Fix My Store <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="mt-10 sm:mt-12">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Trusted by e-commerce brands</p>
              <div className="flex items-center justify-center gap-8 flex-wrap">
                {_logos.map((src, i) => (
                  <div
                    key={i}
                    className="h-8 opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer"
                    style={{ backgroundImage: `url(${src})`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", width: 85 }}
                    role="presentation"
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Grunt's World First — The Visitor Story */}
      <section id="blind-spot" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              This is what Grunt sees
            </div>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              A visitor clicked your ad. They landed on your page.
            </h2>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-400 italic leading-tight mb-4">
              Grunt watched every second of what happened next.
            </h2>
          </FadeIn>

          <FadeIn delay={100}>
            <VisitorStoryDemo />
          </FadeIn>

          <FadeIn delay={200}>
            <p className="font-bold tracking-tight text-xl sm:text-2xl text-gray-900 text-center mt-12 leading-snug">
              No amount of heatmaps or traffic reports would have told you that.<br />
              <span className="text-emerald-600">Only Grunt.</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2 text-center">
              Grunt vs. what you're using now
            </h2>
            <p className="text-sm text-gray-500 text-center mb-8">
              Same goal: more sales. Very different results.
            </p>

            {(() => {
              const rows = [
                { feature: "Tells you why visitors aren't buying", hotjar: false, clarity: false, grunt: true },
                { feature: "Shows you exactly what to fix on your page", hotjar: false, clarity: false, grunt: true },
                { feature: "Fixes problems on your site for you", hotjar: false, clarity: false, grunt: true },
                { feature: "Makes changes without a developer", hotjar: false, clarity: false, grunt: true },
                { feature: "Helps you increase conversions", hotjar: false, clarity: false, grunt: true },
                { feature: "Tells you which products to push", hotjar: false, clarity: false, grunt: true },
              ];
              return (
                <>
                  <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider w-[40%]"></th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                            <div className="flex items-center justify-center gap-1.5"><SiHotjar className="w-3.5 h-3.5 text-orange-500" /> Hotjar</div>
                          </th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                            <div className="flex items-center justify-center gap-1.5"><Eye className="w-3.5 h-3.5 text-blue-500" /> Clarity</div>
                          </th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-emerald-600 uppercase tracking-wider bg-emerald-50/50">
                            <div className="flex items-center justify-center gap-1.5 font-semibold">Grunt</div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className={`border-b border-gray-100 last:border-0 ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                            <td className="py-3 px-4 text-sm text-gray-700 font-medium">{row.feature}</td>
                            <td className="py-3 px-3 text-center">{row.hotjar ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                            <td className="py-3 px-3 text-center">{row.clarity ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                            <td className="py-3 px-3 text-center bg-emerald-50/30">{row.grunt ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="md:hidden space-y-3">
                    {rows.map((row, i) => (
                      <div key={i} className="bg-white rounded-xl border border-gray-200 p-4">
                        <p className="text-sm text-gray-900 font-semibold mb-3">{row.feature}</p>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5">
                            <SiHotjar className="w-4 h-4 text-orange-500" />
                            <span className="text-[10px] text-gray-400 font-medium">Hotjar</span>
                            {row.hotjar ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                          <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5">
                            <Eye className="w-4 h-4 text-blue-500" />
                            <span className="text-[10px] text-gray-400 font-medium">Clarity</span>
                            {row.clarity ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                          <div className="flex flex-col items-center gap-1 bg-emerald-50 rounded-lg py-2.5 border border-emerald-100">
                            <span className="text-[10px] font-bold text-emerald-700">Grunt</span>
                            <span className="text-[10px] text-emerald-600">&nbsp;</span>
                            {row.grunt ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}

            <p className="text-sm text-gray-500 text-center mt-6">
              Hotjar and Clarity show you what happened. Grunt tells you why — and fixes it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Diagnosis Demo */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              What a real diagnosis looks like
            </div>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Not charts. Not dashboards.
            </h2>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
              Plain English answers.
            </h2>
          </FadeIn>

          <FadeIn delay={100}>
            <DiagnosisDemo />
          </FadeIn>
        </div>
      </section>

      {/* Auto Fix Demo */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              You do not have to figure out the fix yourself
            </div>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Grunt finds the problem.
            </h2>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
              Then it fixes it for you.
            </h2>
          </FadeIn>

          <FadeIn delay={100}>
            <AutoFixDemo />
          </FadeIn>

          <FadeIn delay={200}>
            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
                <p className="text-xs font-semibold text-gray-900">12.8s</p>
                <p className="text-[10px] text-gray-400 mt-0.5">To deployed fix</p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
                <p className="text-xs font-semibold text-gray-900">1 click</p>
                <p className="text-[10px] text-gray-400 mt-0.5">To rollback</p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-3 text-center">
                <p className="text-xs font-semibold text-gray-900">0 devs</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Needed</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Grunt */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl text-gray-900 leading-tight text-center mb-3">
              What changes when you stop guessing.
            </h2>
            <p className="text-sm text-gray-500 text-center mb-12">
              Every dollar you spend on ads deserves a page that converts. Here is what Grunt does with the traffic you are already paying for.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
            {[
              {
                icon: <Eye className="w-5 h-5 text-emerald-600" />,
                title: "See what they were looking for",
                desc: "Every visitor you pay for has a reason they came. Grunt tells you exactly what it was and where your page failed to show it.",
              },
              {
                icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
                title: "Find the words that are missing",
                desc: "You are spending money to drive traffic. Grunt tells you why that traffic is not converting, in plain English, not charts.",
              },
              {
                icon: <Zap className="w-5 h-5 text-emerald-600" />,
                title: "Fix it in one click",
                desc: "Grunt rewrites your product page and publishes it directly to your store. Every click that leaves without buying is money you already spent.",
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-emerald-600" />,
                title: "It never stops working",
                desc: "New visitors, new patterns, new fixes. Grunt keeps watching the traffic you are paying for so nothing goes to waste.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-6">
              Early access
            </div>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-tight mb-2">
              Your ads bring them in.
            </h2>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl md:text-4xl text-gray-400 italic leading-tight mb-6">
              Grunt turns them into buyers.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto mb-8">
              Free to install. First behavioral diagnosis in minutes. Works whether you have 50 visitors a day or 50,000.
            </p>
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition-colors text-sm"
            >
              Get Access <ArrowRight className="w-4 h-4" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
              {["30 second install", "No credit card", "Works with Shopify & WooCommerce"].map((text) => (
                <span key={text} className="text-xs text-gray-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  {text}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Free Analysis */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-xl mx-auto">
          <FadeIn>
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-10 text-center">
              <h3 className="font-bold tracking-tight text-xl sm:text-2xl text-gray-900 mb-2">
                Want proof before you install?
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Drop your store URL. We will analyze it and show you what we find. Free.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(SIGNUP_URL, '_blank');
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  placeholder="yourstore.myshopify.com"
                  className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors shrink-0"
                >
                  Analyze
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}