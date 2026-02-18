import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight, BarChart3, Eye, Film, Brain, Zap, CheckCircle2, Search, ShoppingCart, Target, DollarSign, TrendingUp, Rocket } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SiGoogleanalytics, SiShopify, SiHotjar } from "react-icons/si";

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

function TwoVisitors() {
  const [active, setActive] = useState<null | "a" | "both">(null);
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);

  useEffect(() => {
    if (!vis) return;
    const t1 = setTimeout(() => setActive("a"), 600);
    const t2 = setTimeout(() => setActive("both"), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [vis]);

  return (
    <div ref={ref}>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className={`p-5 rounded-2xl border transition-all duration-500 ${
          active === "a" || active === "both" ? "border-gray-200 bg-white opacity-100" : "border-gray-100 bg-gray-50/50 opacity-40"
        }`}>
          <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-3">Visitor A</div>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Lands on product page.<br />
            Scrolls to price.<br />
            Leaves in <span className="font-semibold text-gray-900">11 seconds</span>.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-xs font-semibold text-red-600 mb-0.5">Price Shock</p>
            <p className="text-xs text-gray-500">Saw the price, immediately left. Did not read anything else.</p>
          </div>
        </div>

        <div className={`p-5 rounded-2xl border transition-all duration-500 ${
          active === "both" ? "border-gray-200 bg-white opacity-100" : "border-gray-100 bg-gray-50/50 opacity-40"
        }`}>
          <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-3">Visitor B</div>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Lands on product page.<br />
            Reads everything. Scrolls to price.<br />
            Leaves after <span className="font-semibold text-gray-900">4 minutes</span>.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs font-semibold text-amber-600 mb-0.5">Value Gap</p>
            <p className="text-xs text-gray-500">Interested but unconvinced. Read reviews looking for justification.</p>
          </div>
        </div>
      </div>

      {active === "both" && (
        <div className="mt-3 p-4 rounded-xl bg-gray-50 border border-gray-200 text-center animate-fadeIn">
          <p className="text-sm font-medium text-gray-900 mb-1">Same product. Same exit point. Completely different problems.</p>
          <p className="text-sm text-gray-500">Visitor A needs a lower price or a discount. Visitor B needs better copy. If you treat them the same, you fix neither.</p>
        </div>
      )}
    </div>
  );
}

export default function AdFlyingBlind() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-6">
              Something every store owner needs to see
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight mb-2">
              Every e-commerce tool you own
            </h1>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-400 italic leading-tight mb-8">
              is missing the same thing.
            </h1>
            <p className="text-gray-600 leading-relaxed max-w-xl mx-auto mb-8">
              Your analytics, your heatmaps, your session recordings. They all have the same blind spot. And it is the reason you do not know why people are not buying.
            </p>
            <a
              href="#blind-spot"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition-colors text-sm"
            >
              Show Me <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap opacity-40">
              {_logos.map((logo, i) => (
                <div
                  key={i}
                  className="h-5 w-16 sm:w-20"
                  style={{
                    backgroundImage: `url(${logo})`,
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                  }}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Blind Spot */}
      <section id="blind-spot" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              The Blind Spot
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

            <p className="text-sm text-gray-900 font-medium leading-relaxed">
              Every tool gives you data. None of them give you the answer. So you end up doing the only thing you can: guessing. Changing your price. Swapping photos. Trying a discount. Hoping one of them sticks.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* We Built The Thing That Fills The Gap */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <img src="/favicon.png" alt="" className="w-12 h-12 mx-auto mb-4" />
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              We built the thing
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-6">
              that fills the gap.
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
              Grunt does not show you charts. It watches how every visitor behaves. The micro-movements, the hesitations, the patterns that reveal what they were thinking. Then it tells you, in plain English, what went wrong and what to do about it. Then it does it for you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Two Visitors Demo */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              This is the part people screenshot
            </div>
            <h2 className="font-serif text-xl md:text-2xl text-gray-900 leading-tight mb-2">
              Two visitors leave from the same page.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Every tool you own will show you the same thing: two bounces. Grunt sees two completely different stories.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <TwoVisitors />
          </FadeIn>

          <FadeIn delay={200}>
            <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
              <p className="text-sm font-medium text-gray-900 mb-1">
                This is what "conversion intelligence" actually means.
              </p>
              <p className="text-sm text-gray-500">
                Not "here is a chart." Not "watch this recording." Understanding <em>why</em> each visitor made the decision they made, and knowing exactly how to change it.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* And Then It Fixes It */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              The part that makes agencies nervous
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              After diagnosis, Grunt deploys the fix.
            </h2>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic leading-tight mb-8">
              Automatically. In under 13 seconds.
            </h2>

            <div className="grid grid-cols-5 gap-2 mb-6">
              {[
                { step: "Research", time: "3.2s" },
                { step: "Plan", time: "2.1s" },
                { step: "Write", time: "4.6s" },
                { step: "Review", time: "1.8s" },
                { step: "Deploy", time: "1.1s" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-3 text-center">
                  <p className="text-xs font-semibold text-gray-900">{s.step}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{s.time}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Five AI agents. Each one specialized. The Research agent analyzes your product and what is going wrong. The Plan agent creates the strategy. The Write agent generates production-ready code. The Review agent runs 14 checks. Then it deploys via the official platform API.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Do not like the change? One-click rollback. Your store is saved exactly as it was before. No risk.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* This Is For Everyone */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 text-center mb-8">
              It does not matter where you are.
            </h2>
            <div className="space-y-3">
              {[
                { icon: Target, stage: "Zero sales?", answer: "Grunt will show you exactly why your first visitors are not converting, so your next ad dollar actually means something." },
                { icon: DollarSign, stage: "Burning money on ads?", answer: "Grunt will show you what happens after the click. Your ads might be fine. Your store might be the problem. Now you will know." },
                { icon: TrendingUp, stage: "Making some sales but stuck?", answer: "Grunt will find the friction that is capping your growth. The specific pages, the specific moments, the specific reasons people drop off." },
                { icon: Rocket, stage: "Doing well but want to scale?", answer: "Grunt will find the problems you did not know you had. The conversions you are leaving behind because you could not see the behavioral evidence." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">{item.stage}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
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
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-6">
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
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 text-center">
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
                  className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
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