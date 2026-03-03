import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Search, Loader2, FileBarChart, TrendingUp, DollarSign, Globe, Zap, BarChart3, ShieldCheck, Target } from "lucide-react";
import { SiShopify, SiInstagram, SiTiktok, SiFacebook, SiGoogle, SiOpenai } from "react-icons/si";

const SEARCH_TEXT = "trending skincare products Egypt";
const PLATFORMS = [
  {
    icon: SiShopify, label: "Shopify", color: "text-green-600",
    bg: "bg-green-50", borderColor: "border-green-200",
    glowColor: "shadow-green-200/50",
    finding: "2,847 stores", detail: "142 trending products found",
  },
  {
    icon: SiInstagram, label: "Instagram", color: "text-pink-500",
    bg: "bg-pink-50", borderColor: "border-pink-200",
    glowColor: "shadow-pink-200/50",
    finding: "18.2K posts", detail: "Top hashtags analyzed",
  },
  {
    icon: SiTiktok, label: "TikTok", color: "text-gray-800",
    bg: "bg-gray-50", borderColor: "border-gray-200",
    glowColor: "shadow-gray-200/50",
    finding: "5.1M views", detail: "324 viral products detected",
  },
  {
    icon: SiFacebook, label: "Facebook", color: "text-blue-600",
    bg: "bg-blue-50", borderColor: "border-blue-200",
    glowColor: "shadow-blue-200/50",
    finding: "847 ads", detail: "Ad spend patterns mapped",
  },
  {
    icon: SiGoogle, label: "Google", color: "text-yellow-600",
    bg: "bg-yellow-50", borderColor: "border-yellow-200",
    glowColor: "shadow-yellow-200/50",
    finding: "12.4K searches", detail: "Demand trends captured",
  },
  {
    icon: SiOpenai, label: "ChatGPT", color: "text-emerald-600",
    bg: "bg-emerald-50", borderColor: "border-emerald-200",
    glowColor: "shadow-emerald-200/50",
    finding: "3.2K mentions", detail: "AI purchase insights gathered",
  },
];
const RESULTS = [
  { name: "Vitamin C Serum 30ml", retail: "EGP 150", cost: "EGP 45", margin: "62%", profit: "EGP 105" },
  { name: "Snail Mucin Moisturizer", retail: "EGP 130", cost: "EGP 60", margin: "55%", profit: "EGP 70" },
  { name: "Retinol Night Cream", retail: "EGP 175", cost: "EGP 85", margin: "48%", profit: "EGP 90" },
];

function MarketResearchAnimation() {
  const [phase, setPhase] = useState<"typing" | "analyzing" | "scanning" | "results">("typing");
  const [typedText, setTypedText] = useState("");
  const [activePlatform, setActivePlatform] = useState(-1);
  const [swooshedPlatforms, setSwooshedPlatforms] = useState<Set<number>>(new Set());
  const [scanProgress, setScanProgress] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];
    const runCycle = () => {
      if (cancelled) return;
      setPhase("typing");
      setTypedText("");
      setActivePlatform(-1);
      setSwooshedPlatforms(new Set());
      setScanProgress(0);
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (cancelled) return;
        charIndex++;
        setTypedText(SEARCH_TEXT.slice(0, charIndex));
        if (charIndex >= SEARCH_TEXT.length) {
          clearInterval(typeInterval);
          timers.push(setTimeout(() => { if (!cancelled) setPhase("analyzing"); }, 400));
          timers.push(setTimeout(() => {
            if (cancelled) return;
            setPhase("scanning");
            startPlatformScan();
          }, 2800));
        }
      }, 55);
      intervals.push(typeInterval);
    };
    const startPlatformScan = () => {
      PLATFORMS.forEach((_, i) => {
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setActivePlatform(i);
          setScanProgress(0);
          const progressInterval = setInterval(() => {
            if (cancelled) { clearInterval(progressInterval); return; }
            setScanProgress((p) => {
              if (p >= 100) { clearInterval(progressInterval); return 100; }
              return p + 4 + Math.random() * 8;
            });
          }, 60);
          intervals.push(progressInterval);
          timers.push(setTimeout(() => {
            if (!cancelled) setSwooshedPlatforms((prev) => new Set([...prev, i]));
          }, 1600));
        }, i * 1900));
      });
      timers.push(setTimeout(() => {
        if (!cancelled) setPhase("results");
      }, PLATFORMS.length * 1900 + 400));
    };
    runCycle();
    const cycleTimer = setInterval(runCycle, 24000);
    intervals.push(cycleTimer);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, []);
  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm" style={{ minHeight: 380 }}>
        <div className="px-6 pt-6 pb-3">
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-sm text-gray-800 flex-1">
              {typedText}
              {phase === "typing" && <span className="inline-block w-0.5 h-4 bg-blue-600 align-middle animate-pulse ml-0.5" />}
            </span>
            <div className={`transition-all duration-300 ${typedText.length > 10 ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
              <div className="flex items-center gap-1 bg-blue-600 text-white rounded-full px-3 py-1 text-xs font-medium">
                <Search className="w-3 h-3" />
                Search
              </div>
            </div>
          </div>
        </div>
        {phase === "analyzing" && (
          <div className="px-6 py-8 flex items-center justify-center gap-2.5" style={{ animation: "mra-fadeInUp 0.5s ease-out both" }}>
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-600 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
            </span>
            <p className="text-sm text-gray-500">Our AI agent will begin analyzing +1 million data sources.</p>
          </div>
        )}
        {phase === "scanning" && (
          <div className="px-6 pb-4">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              {PLATFORMS.map((p, i) => {
                const PIco = p.icon;
                const isDone = swooshedPlatforms.has(i);
                const isActive = activePlatform === i && !isDone;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition-all duration-300 ${
                      isActive ? `${p.bg} ${p.borderColor} ${p.color} scale-105`
                      : isDone ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                      : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <PIco className="w-3 h-3" />
                    )}
                    <span className="hidden sm:inline">{p.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="relative" style={{ height: 220 }}>
              {PLATFORMS.map((p, i) => {
                const PIco = p.icon;
                const isActive = activePlatform === i;
                const isSwooshed = swooshedPlatforms.has(i);
                if (!isActive && !isSwooshed) return null;
                let cardClass = isSwooshed ? "mra-card-swoosh" : "mra-card-active";
                return (
                  <div key={i} className={`absolute inset-0 flex items-center justify-center ${cardClass}`}>
                    <div className={`w-full max-w-sm rounded-xl border-2 ${p.borderColor} ${p.bg} p-5 shadow-lg ${p.glowColor}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-12 h-12 rounded-xl ${p.bg} flex items-center justify-center border ${p.borderColor}`}>
                          <PIco className={`w-6 h-6 ${p.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold">{p.label}</p>
                          <p className="text-xs text-gray-500">
                            {isActive && !isSwooshed ? (
                              <span className="inline-flex items-center gap-1">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                Scanning...
                              </span>
                            ) : p.detail}
                          </p>
                        </div>
                        {isActive && !isSwooshed && (
                          <div className="text-xs font-bold text-blue-600 tabular-nums">
                            {Math.min(100, Math.round(scanProgress))}%
                          </div>
                        )}
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-100 ease-linear"
                          style={{ width: `${isActive && !isSwooshed ? Math.min(100, scanProgress) : 100}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "FOUND", value: p.finding },
                          { label: "RELEVANCE", value: `${75 + i * 4}%` },
                          { label: "TREND", value: i < 3 ? "Rising ↑" : "Stable →" },
                        ].map((stat) => (
                          <div key={stat.label} className="text-center rounded-lg bg-white/50 p-1.5">
                            <p className="text-[9px] text-gray-500 uppercase tracking-wide">{stat.label}</p>
                            <p className="text-[11px] font-bold mt-0.5">{stat.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {phase === "results" && (
          <div className="px-6 pb-5" style={{ animation: "mra-slideUpFade 0.5s ease-out both" }}>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 mb-3">
                <FileBarChart className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-semibold text-emerald-600">Get Your Report</span>
                <div className="flex items-center gap-1 ml-auto">
                  {PLATFORMS.map((p, i) => {
                    const PIco = p.icon;
                    return <PIco key={i} className={`w-3 h-3 ${p.color} opacity-60`} />;
                  })}
                  <span className="text-[10px] text-gray-500 ml-1">6/6</span>
                </div>
              </div>
              {RESULTS.map((item, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-2.5"
                  style={{ animation: `mra-fadeInUp 0.35s ease-out ${i * 0.15}s both` }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs font-semibold truncate">{item.name}</p>
                    <span className="text-xs font-bold text-emerald-600 tabular-nums">{item.profit}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-gray-500">
                    <span>Retail {item.retail}</span>
                    <span>Cost {item.cost}</span>
                    <span className="px-1.5 py-0.5 rounded border border-emerald-300 text-emerald-600 font-medium">Margin {item.margin}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes mra-fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes mra-slideUpFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mra-card-active {
          animation: mra-cardSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .mra-card-swoosh {
          animation: mra-cardSwooshOut 0.5s cubic-bezier(0.55, 0, 1, 0.45) both;
          pointer-events: none;
        }
        @keyframes mra-cardSlideIn {
          0% { opacity: 0; transform: translateX(80px) scale(0.9) rotate(2deg); }
          100% { opacity: 1; transform: translateX(0) scale(1) rotate(0deg); }
        }
        @keyframes mra-cardSwooshOut {
          0% { opacity: 1; transform: translateX(0) scale(1) rotate(0deg); }
          40% { opacity: 0.9; transform: translateX(-20px) scale(1.02) rotate(-1deg); }
          100% { opacity: 0; transform: translateX(-120%) scale(0.85) rotate(-8deg); }
        }
      `}</style>
    </div>
  );
}

const benefits = [
  {
    icon: TrendingUp,
    title: "Find what's selling right now",
    desc: "See real-time trending products across Shopify, TikTok, Instagram, and more — before your competitors do.",
  },
  {
    icon: DollarSign,
    title: "Know your margins before you buy",
    desc: "Every product comes with retail price, cost to produce, and profit margin — so you never stock something that loses money.",
  },
  {
    icon: Globe,
    title: "Search any market, any niche",
    desc: "Type a product, category, or trend — Grunt scans millions of data points across 6 platforms in seconds.",
  },
  {
    icon: Zap,
    title: "Skip weeks of manual research",
    desc: "No more scrolling through TikTok, browsing competitor stores, or guessing what'll sell. One search. Done.",
  },
  {
    icon: BarChart3,
    title: "See where the demand is",
    desc: "Grunt shows you search volume, social engagement, and ad activity — so you stock what people are actually looking for.",
  },
  {
    icon: ShieldCheck,
    title: "Validate before you invest",
    desc: "See competition levels, trend direction, and profit potential — so you make decisions with data, not gut feelings.",
  },
];

const steps = [
  {
    num: "01",
    title: "Type what you're looking for",
    desc: "Enter a product, niche, or category — like \"skincare\" or \"phone accessories.\"",
  },
  {
    num: "02",
    title: "Grunt scans 6 platforms",
    desc: "Shopify stores, TikTok, Instagram, Facebook Ads, Google Trends, and ChatGPT — all at once.",
  },
  {
    num: "03",
    title: "Get a full report",
    desc: "Trending products, margins, competition level, and where the demand is coming from.",
  },
  {
    num: "04",
    title: "Pick winners and start selling",
    desc: "Sort by margin, trend score, or competition — then add to your store with confidence.",
  },
];

const faqs = [
  {
    q: "What platforms does Market Research scan?",
    a: "We scan Shopify stores, Instagram, TikTok, Facebook Ads, Google search trends, and ChatGPT recommendations — all in one search. That's over a million data points analyzed in seconds.",
  },
  {
    q: "How accurate are the margin estimates?",
    a: "We pull real retail prices from active stores and cross-reference with supplier costs. Margins are estimates based on current market data — they give you a strong starting point before you negotiate with suppliers.",
  },
  {
    q: "Can I search for products in my specific country?",
    a: "Yes. You can filter by region so you see what's trending and selling in your market — not just globally.",
  },
  {
    q: "How is this different from Google Trends?",
    a: "Google Trends shows you search interest. Grunt shows you search interest PLUS what's actually selling, at what margins, on which platforms, and how much competition there is. It's the full picture.",
  },
  {
    q: "Do I need any technical skills to use this?",
    a: "None at all. Type what you're looking for, hit search, and read the results. If you can use Google, you can use Market Research.",
  },
  {
    q: "Is this included in my Grunt subscription?",
    a: "Yes — Market Research is available on all paid plans. Free plan users get a limited number of searches per month.",
  },
];

export default function MarketResearch() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">Market Research</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-4">
            Stop guessing what to sell.
          </h1>
          <p className="text-gray-400 italic text-lg mb-6">Find products that are already selling — before you spend a dime.</p>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Grunt scans Shopify, TikTok, Instagram, Facebook, Google, and ChatGPT to find trending products with real margins — so you stock winners, not guesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Try Market Research
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const el = document.getElementById('how-it-works');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white"
            >
              See how it works
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 px-8">
        <div className="max-w-3xl mx-auto">
          <MarketResearchAnimation />
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
              Everything you need to pick winners.
            </h2>
            <p className="text-gray-400 italic text-lg">No spreadsheets. No guesswork. Just data.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                  <b.icon className="w-5 h-5 text-gray-700" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
              It's easy to use.
            </h2>
            <p className="text-gray-400 italic text-lg">Seriously, just 4 steps.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">Step {s.num}</span>
                <h3 className="font-semibold text-gray-900 text-lg mt-2 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Most store owners pick products based on gut feeling.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                They scroll TikTok, copy competitors, or stock what they personally like. Then they wonder why it doesn't sell.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Grunt shows you what's actually trending, what margins look like, and where the demand is — so every product you add to your store has a real chance of selling.
              </p>
              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Find Winning Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5 space-y-3">
                <span className="text-sm font-semibold text-red-400">Without Grunt</span>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Scrolling TikTok for "ideas"</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Copying competitor products</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> No idea about real margins</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Stocking products that don't sell</li>
                </ul>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 space-y-3">
                <span className="text-sm font-semibold text-emerald-600">With Grunt</span>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Data from 6 platforms</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Real margins before you buy</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Trend direction visible</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Stock what's actually selling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">6</p>
              <p className="text-gray-400">platforms scanned<br /><span className="text-sm">(in one search)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">1M+</p>
              <p className="text-gray-400">data points analyzed<br /><span className="text-sm">(per search query)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">30s</p>
              <p className="text-gray-400">to your first report<br /><span className="text-sm">(vs days of manual research)</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
              Common questions.
            </h2>
            <p className="text-gray-400 italic text-lg">Quick answers.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-lg font-medium text-gray-900 hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Find your next bestseller.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Stop guessing what to stock. Let Grunt show you what's already working — across every platform that matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Try Market Research Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}