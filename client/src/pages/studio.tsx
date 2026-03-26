import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, Search, TrendingUp, CheckCircle2,
  AlertTriangle, BarChart3, Globe,
  Target, Clock, Bot, Sparkles
} from "lucide-react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
      {children}
    </div>
  );
}


function CompetitorAnalysisMockup() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), 2500);
    return () => clearTimeout(t);
  }, [step]);

  const items = [
    { icon: Search, label: "Scanning competitors", detail: "Pricing, imagery, reviews", active: step === 0, activeBg: "bg-blue-50 border-blue-200", activeIcon: "text-blue-600" },
    { icon: AlertTriangle, label: "Insight found", detail: "Imagery mismatch costing conversions", active: step === 1, activeBg: "bg-amber-50 border-amber-200", activeIcon: "text-amber-600" },
    { icon: CheckCircle2, label: "Auto-fixed", detail: "Site updated to outperform rivals", active: step === 2, activeBg: "bg-emerald-50 border-emerald-200", activeIcon: "text-emerald-600" },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[9px] text-gray-400 uppercase tracking-wider">Competitive Intel</span>
        <span className="text-[9px] text-gray-300">Austin, TX</span>
      </div>
      <div className="p-2.5 space-y-1.5">
        {items.map((item, i) => (
          <div key={i} className={`rounded-lg px-2.5 py-2 border transition-all duration-500 ${item.active ? item.activeBg : "bg-gray-50 border-gray-100"}`}>
            <div className="flex items-center gap-2">
              <item.icon className={`w-3.5 h-3.5 flex-shrink-0 ${item.active ? item.activeIcon : "text-gray-300"}`} />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-900 leading-tight">{item.label}</p>
                <p className="text-[10px] text-gray-500 leading-tight">{item.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FindCustomersMockup() {
  const [visibleRows, setVisibleRows] = useState(0);
  const [loopKey, setLoopKey] = useState(0);

  const businesses = [
    { name: "The Harlow Estate",  type: "Lawn Maintenance",    city: "Austin, TX",   fit: "High" },
    { name: "Oakridge HOA",       type: "Garden Design",       city: "Dallas, TX",   fit: "High" },
    { name: "Vantage Properties", type: "Seasonal Cleanup",    city: "Houston, TX",  fit: "Mid"  },
  ];

  useEffect(() => {
    setVisibleRows(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    businesses.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleRows(i + 1), 500 + i * 600));
    });
    timers.push(setTimeout(() => setLoopKey((k) => k + 1), 500 + businesses.length * 600 + 2500));
    return () => timers.forEach(clearTimeout);
  }, [loopKey]);

  return (
    <div className="rounded-xl bg-white border border-gray-100 overflow-hidden shadow-sm">
      {/* Subtle top bar */}
      <div className="px-3 py-2 flex items-center gap-2 border-b border-gray-100">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse flex-shrink-0" />
        <span className="text-[10px] text-gray-400">800+ nearby leads ready for you</span>
      </div>
      {/* Column labels */}
      <div className="grid grid-cols-[1fr_1fr_44px] px-3 pt-2 pb-1">
        <span className="text-[9px] font-medium text-gray-300 uppercase tracking-wider">Business</span>
        <span className="text-[9px] font-medium text-gray-300 uppercase tracking-wider">Requirements</span>
        <span className="text-[9px] font-medium text-gray-300 uppercase tracking-wider text-right">Fit</span>
      </div>
      <div className="px-1 pb-2 space-y-0.5">
        {businesses.map((biz, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_1fr_44px] items-center px-2 py-2 rounded-lg transition-all duration-400 ${i < visibleRows ? "opacity-100 bg-gray-50/60" : "opacity-0"}`}
          >
            <div>
              <p className="text-[11px] font-semibold text-gray-800 leading-none">{biz.name}</p>
              <p className="text-[9px] text-gray-400 mt-0.5">{biz.city}</p>
            </div>
            <p className="text-[10px] text-gray-500">{biz.type}</p>
            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full text-right justify-self-end ${biz.fit === "High" ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}>
              {biz.fit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsMockup() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <BarChart3 className="w-3 h-3 text-emerald-600" />
          <span className="text-[9px] text-gray-400 uppercase tracking-wider">30-Day Results</span>
        </div>
        <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-medium">Live</span>
      </div>
      <div className="p-2.5">
        <div className="grid grid-cols-3 gap-1.5 mb-2.5">
          <div className="bg-emerald-50 rounded-lg p-2 text-center border border-emerald-100">
            <p className="text-lg font-bold text-emerald-700 leading-none">$12.4k</p>
            <p className="text-[9px] text-emerald-600 mt-0.5">Revenue</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
            <p className="text-lg font-bold text-blue-700 leading-none">47</p>
            <p className="text-[9px] text-blue-600 mt-0.5">Customers</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-2 text-center border border-purple-100">
            <p className="text-lg font-bold text-purple-700 leading-none">#1</p>
            <p className="text-[9px] text-purple-600 mt-0.5">Local Rank</p>
          </div>
        </div>
        <div className="space-y-1">
          {[
            { label: "Website built from scratch", icon: Globe },
            { label: "Competitor analysis done", icon: Search },
            { label: "SEO fixed automatically", icon: Target },
            { label: "Ranked #1 on search", icon: TrendingUp },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 py-0.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
              <span className="text-[10px] text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RevenuePlanMockup() {
  const [loopKey, setLoopKey] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [showPlan, setShowPlan] = useState(false);

  const fullQuery = "How do I make $10K in 30 days?";
  const checklistItems = [
    "Researching your market",
    "Identifying customer channels",
    "Building competitor analysis",
    "Drafting 30-day action plan",
  ];

  useEffect(() => {
    setTypedText("");
    setSubmitted(false);
    setProgress(0);
    setCheckedItems([]);
    setShowPlan(false);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let progInterval: ReturnType<typeof setInterval> | null = null;

    for (let i = 0; i < fullQuery.length; i++) {
      timers.push(setTimeout(() => {
        setTypedText(fullQuery.slice(0, i + 1));
      }, 400 + i * 55));
    }

    const submitAt = 400 + fullQuery.length * 55 + 400;
    timers.push(setTimeout(() => setSubmitted(true), submitAt));

    timers.push(setTimeout(() => {
      let prog = 0;
      progInterval = setInterval(() => {
        prog += 3;
        setProgress(Math.min(prog, 100));
        if (prog >= 100 && progInterval) clearInterval(progInterval);
      }, 60);
    }, submitAt + 300));

    checklistItems.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setCheckedItems((prev) => [...prev, i]);
      }, submitAt + 800 + i * 600));
    });

    const planAt = submitAt + 800 + checklistItems.length * 600 + 500;
    timers.push(setTimeout(() => setShowPlan(true), planAt));

    const loopAt = planAt + 6000;
    timers.push(setTimeout(() => setLoopKey((k) => k + 1), loopAt));

    return () => {
      timers.forEach(clearTimeout);
      if (progInterval) clearInterval(progInterval);
    };
  }, [loopKey]);

  return (
    <div className="mt-1 rounded-2xl bg-white shadow-sm overflow-hidden" style={{ height: 210 }}>
      <div className="relative w-full h-full px-4 py-4">

        {/* Query bubble — top right */}
        <div className="flex justify-end mb-3">
          <div className={`bg-gray-100 rounded-2xl rounded-tr-sm px-3 py-2 text-[12px] text-gray-700 max-w-[80%] transition-opacity duration-300 ${submitted ? "opacity-100" : "opacity-0"}`}>
            {fullQuery}
          </div>
        </div>

        {/* Checklist phase */}
        <div className={`transition-opacity duration-300 absolute left-4 right-4 top-[60px] ${submitted && !showPlan ? "opacity-100" : "opacity-0"}`}>
          <p className="text-[12px] font-semibold text-gray-800 mb-2">Building a revenue plan...</p>
          <div className="w-full h-[3px] bg-gray-100 rounded-full overflow-hidden mb-3">
            <div className="h-full bg-gray-800 rounded-full transition-all duration-75" style={{ width: `${progress}%` }} />
          </div>
          <div className="space-y-2">
            {checklistItems.map((item, i) => (
              <div key={i} className={`flex items-center gap-2 transition-opacity duration-300 ${checkedItems.includes(i) ? "opacity-100" : "opacity-0"}`}>
                <div className="w-4 h-4 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <svg width="7" height="5" viewBox="0 0 7 5" fill="none">
                    <path d="M1 2.5L2.8 4L6 1" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-[11px] text-gray-600">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plan result phase */}
        <div className={`transition-opacity duration-500 absolute left-4 right-4 top-[58px] ${showPlan ? "opacity-100" : "opacity-0"}`}>
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 mb-2">
            <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wide mb-0.5">Gap detected</p>
            <p className="text-[11px] text-amber-900 leading-snug">Your competitor targets luxury German cars — your site shows American vehicles.</p>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide mb-0.5">Your plan</p>
              <p className="text-[11px] font-semibold text-emerald-900">50 customers × $200 = $10K</p>
            </div>
            <div className="bg-emerald-600 text-white text-[10px] font-semibold rounded-lg px-2.5 py-1.5 whitespace-nowrap">
              Launch →
            </div>
          </div>
        </div>

        {/* Input box — bottom, fades out on submit */}
        <div className={`transition-opacity duration-300 absolute bottom-4 left-4 right-4 ${!submitted ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
            <span className="text-[11px] text-gray-600 flex-1 min-h-[16px]">
              {typedText}
              <span className="inline-block w-[1px] h-[12px] bg-gray-600 ml-[1px] align-middle animate-pulse" />
            </span>
            <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M4 7V1M4 1L1.5 3.5M4 1L6.5 3.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function BentoPromptInput() {
  const [value, setValue] = useState("");
  const placeholders = [
    "Car detailing business — get me customers.",
    "Local bakery — build my online store.",
    "Personal trainer — help me get clients.",
    "Pet grooming salon — build my website.",
  ];
  const [phIndex, setPhIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPhIndex(i => (i + 1) % placeholders.length), 3500);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = () => {
    const q = value.trim() || placeholders[phIndex];
    window.location.href = `https://app.getgrunt.co/?prompt=${encodeURIComponent(q)}`;
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSubmit()}
          placeholder={placeholders[phIndex]}
          className="flex-1 bg-white border border-gray-200 rounded-full px-5 py-3 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-gray-400 transition-colors shadow-sm"
        />
        <button
          onClick={handleSubmit}
          className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-full px-6 py-3 flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-sm"
        >
          Build it <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-5 leading-relaxed">
        No idea yet?{" "}
        <a
          href="/market-research"
          className="text-gray-600 font-medium underline underline-offset-2 hover:text-gray-900 transition-colors whitespace-normal"
        >
          Use Grunt Market Research to find profitable ideas →
        </a>
      </p>
    </div>
  );
}

const BUSINESS_THUMBS = [
  { name: "NanaMacs", revenue: "$240,000 Revenue", bg: "linear-gradient(135deg, #c9a96e 0%, #8b6f47 100%)" },
  { name: "BreakingT", revenue: "$993,686 Revenue", bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" },
  { name: "Daily Drills", revenue: "$2.2M Revenue", bg: "linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%)" },
  { name: "Oak + Tonic", revenue: "$20,376 Revenue", bg: "linear-gradient(135deg, #6b4c3b 0%, #3d2b1f 100%)" },
  { name: "Luxe Detail Co.", revenue: "$12,400 Revenue", bg: "linear-gradient(135deg, #374151 0%, #111827 100%)" },
  { name: "Verde Bakery", revenue: "$58,200 Revenue", bg: "linear-gradient(135deg, #4a7c59 0%, #2d5a3d 100%)" },
  { name: "Peak Fitness", revenue: "$34,900 Revenue", bg: "linear-gradient(135deg, #1e3a5f 0%, #0f1f3d 100%)" },
  { name: "Bloom Floral", revenue: "$19,800 Revenue", bg: "linear-gradient(135deg, #9d6b8a 0%, #6b3f5e 100%)" },
];

const EXAMPLE_PROMPTS = [
  "Car detailing business — build me a site that gets customers.",
  "Local bakery — I need a site that takes online orders.",
  "Personal trainer — help me get clients online.",
  "Pet grooming salon — build my online presence.",
];

function HeroPromptBox() {
  const [value, setValue] = useState("");
  const [placeholder, setPlaceholder] = useState(EXAMPLE_PROMPTS[0]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % EXAMPLE_PROMPTS.length;
      setPlaceholder(EXAMPLE_PROMPTS[i]);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    const query = value.trim() || placeholder;
    window.location.href = `https://app.getgrunt.co/?prompt=${encodeURIComponent(query)}`;
  };

  return (
    <div className="max-w-2xl mx-auto px-1">
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full shadow-sm px-3 sm:px-4 py-2 focus-within:border-gray-400 transition-colors">
        <Bot className="w-4 h-4 text-gray-400 flex-shrink-0 hidden sm:block" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none py-1 min-w-0 w-0"
        />
        <button
          onClick={handleSubmit}
          className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 flex items-center gap-1.5 flex-shrink-0 transition-colors whitespace-nowrap"
        >
          Build it
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-3 text-center">Free to start · No credit card required</p>

      <div className="mt-8">
        <p className="text-xs text-gray-400 text-center mb-3">Over 10,000 businesses launched with Grunt</p>
        <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
          <div className="flex gap-2 animate-marquee whitespace-nowrap">
            {[...BUSINESS_THUMBS, ...BUSINESS_THUMBS].map((b, i) => (
              <div key={i} className="inline-flex flex-col items-start bg-white border border-gray-100 rounded-lg overflow-hidden flex-shrink-0 w-28 shadow-sm">
                <div className="w-full h-14 overflow-hidden">
                  <div className="w-full h-full" style={{ background: b.bg }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-[9px] font-semibold text-white/80 px-1 text-center leading-tight">{b.name}</span>
                    </div>
                  </div>
                </div>
                <div className="px-2 py-1.5">
                  <p className="text-[10px] font-medium text-gray-800 truncate w-full">{b.name}</p>
                  <p className="text-[9px] text-emerald-600">{b.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Studio() {
  useSEO({ title: "AI Website Builder for Businesses | Grunt", description: "Build your business website in minutes. Grunt creates your logo, pages, and content from a single prompt — no designer or developer needed.", keywords: "AI website builder, build business website, logo creator AI, Grunt Studio, website from prompt", path: "/studio" });
  return (
    <div className="min-h-screen overflow-x-hidden" dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Grunt Studio
            </div>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            The complete AI
            <span className="block text-gray-400 italic">business builder</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Launch a website, get customers, and grow your business faster with AI. Get online in 30 seconds.
          </p>
          <HeroPromptBox />
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="pb-8">
            <p className="text-sm font-medium text-emerald-700 mb-3">All-in-one platform</p>
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight">
              Launch and grow<br className="hidden sm:block" /> your business
            </h2>
          </div>

          <FadeIn>
            <div className="bg-[#f0eeea] rounded-[20px] p-6 sm:p-10">
              <h3 className="font-semibold text-lg text-gray-900 mb-1">Tell it what you're building</h3>
              <p className="text-gray-500 text-sm mb-6">One sentence. Grunt builds your website, gets you customers, and ranks you #1.</p>
              <BentoPromptInput />
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-4">
            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full overflow-hidden relative min-h-[320px]">
                <h3 className="relative z-10 font-semibold text-base text-gray-900 mb-1">Website + Logo</h3>
                <p className="relative z-10 text-gray-500 text-sm mb-3">Grunt AI builds your branding, logo, and website — all within seconds.</p>
                <div className="absolute bottom-0 right-0 w-[80%] translate-y-4 translate-x-4 z-0">
                  <img loading="lazy" decoding="async"
                    src="/website-preview.png"
                    alt="Professional website example"
                    className="w-full drop-shadow-2xl"
                    style={{ transform: "rotate(-3deg) perspective(900px) rotateY(-6deg)" }}
                  />
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full">
                <h3 className="font-semibold text-base text-gray-900 mb-1">Find Customers</h3>
                <p className="text-gray-500 text-sm mb-3">Grunt helps you find customers and start making money — on autopilot.</p>
                <FindCustomersMockup />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full">
                <h3 className="font-semibold text-base text-gray-900 mb-1">Start Making Money</h3>
                <p className="text-gray-500 text-sm mb-3">Tell Grunt your goal. Get a step-by-step plan to hit it.</p>
                <RevenuePlanMockup />
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* Fewer tools section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="text-sm font-semibold text-purple-400 mb-4 tracking-wide">Everything included</p>
            <h2 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
              Fewer tools to<br />juggle together
            </h2>
            <p className="text-gray-400 text-lg mb-16">Replace 7 subscriptions with one simple plan.</p>

            {/* Scattered badges */}
            <div className="relative h-52 sm:h-56 mb-16 select-none">
              {[
                { label: "Website Builder", price: "$20", bg: "bg-purple-600",  style: { left: "2%",  top: "55%", transform: "rotate(-8deg)" } },
                { label: "SEO Tools",       price: "$249", bg: "bg-orange-500", style: { left: "22%", top: "10%", transform: "rotate(4deg)"  } },
                { label: "Logo Design",     price: "$13", bg: "bg-orange-400",  style: { left: "38%", top: "38%", transform: "rotate(-5deg)" } },
                { label: "AI Chat",         price: "$24", bg: "bg-emerald-600", style: { left: "30%", top: "62%", transform: "rotate(6deg)"  } },
                { label: "Lead Gen",        price: "$49", bg: "bg-red-500",     style: { left: "60%", top: "20%", transform: "rotate(-6deg)" } },
                { label: "Analytics",       price: "$19", bg: "bg-purple-500",  style: { left: "64%", top: "55%", transform: "rotate(8deg)"  } },
                { label: "Email Marketing", price: "$20", bg: "bg-orange-500",  style: { left: "82%", top: "38%", transform: "rotate(-4deg)" } },
              ].map(({ label, price, bg, style }) => (
                <span
                  key={label}
                  className={`absolute ${bg} text-white text-[13px] font-bold px-4 py-2 rounded-full whitespace-nowrap shadow-lg`}
                  style={style}
                >
                  {label} <span className="opacity-70 font-normal">{price}</span>
                </span>
              ))}
            </div>

            {/* Price comparison */}
            <div className="flex items-end justify-center gap-16 sm:gap-24">
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-1">Typical spend</p>
                <p className="text-3xl font-bold text-red-500 line-through opacity-80">$394/m</p>
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-sm mb-1">Grunt Studio</p>
                <p className="text-3xl font-bold text-white">$19.99/mo</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-10">Common questions</h2>
            <Accordion type="single" collapsible className="space-y-2">
              {[
                {
                  q: "Do I need to know how to code?",
                  a: "Not at all. You describe your business in plain English and Grunt Studio builds everything — website, logo, and customer strategy — automatically.",
                },
                {
                  q: "How long does it take to launch?",
                  a: "Most businesses are live in under 5 minutes. Type your prompt, review what Grunt builds, and hit publish. That's it.",
                },
                {
                  q: "What's included in Grunt Studio?",
                  a: "Website builder, logo generation, SEO setup, lead finder, revenue planning, and AI-powered marketing — all in one plan. No extra tools needed.",
                },
                {
                  q: "Can I use my own domain?",
                  a: "Yes. You can connect any custom domain you already own, or we can help you register one.",
                },
                {
                  q: "What if I already have a website?",
                  a: "Grunt Studio can rebuild it better or work alongside it. Many users keep their existing site and just use Grunt for lead gen and marketing.",
                },
                {
                  q: "Is there a free trial?",
                  a: "Yes — you can start building for free with no credit card required. Upgrade when you're ready to go live.",
                },
                {
                  q: "I need more than just a website for my business. Can Grunt help?",
                  a: "Absolutely. Grunt is designed as a complete business builder, not just a website tool. Beyond creating your site in seconds, you get integrated CRM, invoicing, marketing automation, AI assistance, and everything else you need to run your business from one platform.",
                },
                {
                  q: "How does Grunt help me run my business day-to-day?",
                  a: "Grunt goes far beyond building your website. It helps you write marketing content, respond to customer inquiries, automate repetitive tasks, optimize your SEO, generate invoices, and provides business insights - acting as your always-available business assistant.",
                },
                {
                  q: "Is Grunt only for established businesses, or can new businesses use it too?",
                  a: "Grunt works for both. Whether you're just starting out and need to get online quickly, or you're an established business looking to consolidate your tools and streamline operations, Grunt provides the complete toolkit you need. Not sure what kind of business to start? Grunt's Market Research tool can surface profitable ideas based on real demand in your area — so you can launch with confidence from day one.",
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border border-gray-100 rounded-2xl px-5 data-[state=open]:bg-gray-50 transition-colors">
                  <AccordionTrigger className="text-left text-base font-medium text-gray-900 py-4 hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-500 text-sm leading-relaxed pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
