import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight, Film, CheckCircle2, AlertTriangle, Brain } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SiGoogleanalytics, SiHotjar } from "react-icons/si";

import _a from "@assets/frank-body-logo-black-cmyk_1771389838353.png";
import _b from "@assets/Lush_logo_logotype_1771390160886.png";
import _c from "@assets/306-3062269_uniqlo-logo_1771390300984.png";
import _e from "@assets/Lululemon-Logo-PNG-Clipart_1771390492347.png";
import _f from "@assets/aritzia-logo-2017-_1771390520617.png";
import _g from "@assets/Luseta-logo_1771390523863.png";

const _logos = [_a, _b, _c, _e, _f, _g];

const SIGNUP_URL = "https://app.getgrunt.co/sign-up";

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

function GruntDashboardMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!vis) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1200),
      setTimeout(() => setStep(3), 2200),
      setTimeout(() => setStep(4), 3200),
      setTimeout(() => setStep(5), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [vis]);

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
      <div className="bg-gray-900 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[11px] text-gray-400 font-mono">grunt.ai / my-store / intelligence</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-400 font-mono">Watching 23 visitors now</span>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <div className={`transition-all duration-500 ${step >= 1 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-semibold text-gray-900">Grunt Intelligence Report</span>
            <span className="text-[10px] text-gray-400 font-mono ml-auto">Last 7 days</span>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-3">
            <p className="text-sm text-gray-900 font-medium leading-relaxed">
              "Your Wireless Headphones are not the problem. 142 people visited this page this week. <strong>38 of them were genuinely interested.</strong> They read everything, checked reviews, compared options. But your page never explained why these headphones are worth $299. So they left thinking they could find something cheaper."
            </p>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 2 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="text-[10px] font-mono uppercase tracking-widest text-red-500 mb-2 font-semibold">What your page is not communicating</div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-red-600">1</span>
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">"Visitors do not know these have active noise cancellation"</p>
                  <p className="text-xs text-gray-400 mt-0.5">Your best feature is buried in line 3 of a paragraph. 91% of visitors never scroll far enough to see it.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-red-600">2</span>
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">"They think $299 is expensive because they are comparing to basic headphones"</p>
                  <p className="text-xs text-gray-400 mt-0.5">Your page never positions the product against competitors. Visitors do not understand what makes yours different.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-amber-600">3</span>
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">"Your happiest customers rave about battery life but it is not mentioned until the specs table"</p>
                  <p className="text-xs text-gray-400 mt-0.5">14 five-star reviews mention "40 hour battery." Your product title and description say nothing about it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 3 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-lg font-bold text-red-500">38</p>
              <p className="text-[10px] text-gray-500">Interested but confused</p>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-lg font-bold text-amber-500">91%</p>
              <p className="text-[10px] text-gray-500">Never saw your best feature</p>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 text-center">
              <p className="text-lg font-bold text-emerald-500">+24%</p>
              <p className="text-[10px] text-gray-500">Estimated lift after fix</p>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 4 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-widest">Ready to fix</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              "I will rewrite your product description to lead with noise cancellation and 40-hour battery life, the two things your customers actually care about. I will add a comparison callout so visitors understand why yours is worth $299 versus a $49 pair. And I will pull your best review quotes right next to the price so they see social proof at the moment it matters most."
            </p>
            <div className="flex gap-2">
              <div className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer transition-colors inline-flex items-center gap-2">
                Fix It For Me <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="bg-white hover:bg-gray-50 text-gray-600 text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer transition-colors border border-gray-200">
                Preview Changes
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ${step >= 5 ? "opacity-100" : "opacity-0 translate-y-2"}`}>
          <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-gray-500">Grunt is watching your store 24/7. Next report in 6 hours.</span>
            </div>
            <span className="text-[10px] text-gray-400 font-mono">39 signals tracked</span>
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
              Struggling With Sales?
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-2">
              Stop Wasting $$
            </h1>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              On Ad Spend
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              Still do not know why people are seeing your ads but leaving without buying? Install Grunt AI within seconds to understand what your visitors want and turn them into paying customers.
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
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Over 10,000 stores using Grunt</p>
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

      {/* The Blind Spot */}
      <section id="blind-spot" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              Analytics Tools Is Not Enough
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Your tools can tell you <em>what</em> happened.
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-8">
              None of them can tell you why.
            </h2>

            <div className="space-y-3 mb-8">
              {[
                {
                  tool: "Google Analytics",
                  logo: <SiGoogleanalytics className="w-4 h-4 text-amber-500" />,
                  says: "\"73% bounced.\"",
                  missing: "Why? Were they confused? Unimpressed? Did the price scare them? Was the Buy button even visible?",
                },
                {
                  tool: "Heatmaps",
                  logo: <SiHotjar className="w-4 h-4 text-orange-500" />,
                  says: "\"People clicked here.\"",
                  missing: "What about the people who almost clicked and did not? What about the ones who hovered and pulled away?",
                },
                {
                  tool: "Session Replays",
                  logo: <Film className="w-4 h-4 text-blue-500" />,
                  says: "\"Watch this 4-minute recording.\"",
                  missing: "You would need to watch hundreds of these to spot a pattern. Nobody does that. The data sits there unused.",
                },
              ].map((item, i) => (
                <div key={i} className="rounded-xl border border-gray-200 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                        {item.logo}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{item.tool}</span>
                    </div>
                    <span className="text-xs text-gray-400 italic">{item.says}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-semibold text-gray-900">What it can not tell you: </span>{item.missing}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How Grunt Will Help */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              It is not your product
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Your product might not be the problem.
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
              Your customers just do not understand what you are selling.
            </h2>
          </FadeIn>

          <FadeIn delay={100}>
            <GruntDashboardMockup />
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
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Not charts. Not dashboards.
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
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
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              Grunt finds the problem.
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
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

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-4 rounded-2xl border border-gray-200 overflow-hidden">
              {[
                { n: "39", l: "Behavioral signals" },
                { n: "12", l: "Problems diagnosed" },
                { n: "5", l: "AI agents" },
                { n: "12.8s", l: "To deployed fix" },
              ].map((s, i) => (
                <div key={i} className={`p-4 sm:p-5 text-center ${i < 3 ? "border-r border-gray-200" : ""} ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                  <p className="font-serif text-xl sm:text-2xl text-gray-900">{s.n}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-1 leading-tight">{s.l}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-6">
              Early access
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-tight mb-2">
              Stop guessing.
            </h2>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-gray-400 italic leading-tight mb-6">
              Start knowing.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto mb-8">
              Free to install. First diagnosis in minutes. Works whether you have 5 visitors a day or 5,000.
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
              <h3 className="font-serif text-xl sm:text-2xl text-gray-900 mb-2">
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