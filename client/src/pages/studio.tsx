import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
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

function PromptMockup() {
  const [typed, setTyped] = useState("");
  const fullText = "Build me a car detailing website that gets customers.";
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typed.length < fullText.length) {
      const t = setTimeout(() => setTyped(fullText.slice(0, typed.length + 1)), 35);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [typed]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 flex items-center gap-1.5">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-300" />
        </div>
        <span className="text-[9px] text-gray-400 ml-1">Grunt Studio</span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-xs text-gray-500">What are you building?</span>
        </div>
        <div className="flex justify-end">
          <div className="bg-gray-900 rounded-lg px-3 py-1.5 max-w-[85%]">
            <p className="text-xs text-white">
              {typed}
              {typed.length < fullText.length && <span className="inline-block w-0.5 h-3 bg-white ml-0.5 animate-pulse" />}
            </p>
          </div>
        </div>
        {done && (
          <div className="flex items-center gap-2 animate-in fade-in duration-300">
            <Bot className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="text-xs text-emerald-700 font-medium">Building now...</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}

function WebsiteBuildMockup() {
  const [progress, setProgress] = useState(0);
  const [built, setBuilt] = useState(false);

  useEffect(() => {
    if (progress < 100) {
      const t = setTimeout(() => setProgress(p => Math.min(p + 3, 100)), 50);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setBuilt(true), 400);
      return () => clearTimeout(t);
    }
  }, [progress]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[9px] text-gray-400">luxedetail.com</span>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] text-emerald-600">{built ? "Live" : "Building"}</span>
        </div>
      </div>
      {!built ? (
        <div className="p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-gray-400">Building your site</span>
            <span className="text-[10px] font-mono text-gray-400">{progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
            <div className="bg-gray-900 h-1.5 rounded-full transition-all duration-150" style={{ width: `${progress}%` }} />
          </div>
          <div className="space-y-1">
            {["Pages", "Branding", "SEO", "Launch"].map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                {progress >= (i + 1) * 25
                  ? <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  : <div className="w-3 h-3 rounded-full border border-gray-300" />
                }
                <span className={`text-[11px] ${progress >= (i + 1) * 25 ? "text-emerald-700" : "text-gray-400"}`}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-3 animate-in fade-in duration-500">
          <div className="bg-gray-900 rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3 h-3 text-white" />
              <span className="text-white text-[11px] font-semibold">Luxe Detail Co.</span>
            </div>
            <div className="bg-white/10 rounded p-2 mb-2">
              <p className="text-white/80 text-[10px] font-medium">Premium Car Detailing</p>
              <p className="text-white/40 text-[9px]">We make your car look brand new.</p>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {["Exterior", "Interior", "Ceramic"].map((s) => (
                <div key={s} className="bg-white/5 rounded px-1.5 py-1 text-center">
                  <span className="text-white/60 text-[9px]">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5 justify-center mt-2">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            <span className="text-[11px] font-medium text-emerald-700">Built in 30 seconds</span>
          </div>
        </div>
      )}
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

function SEOFixMockup() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), 2500);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 flex items-center gap-1.5">
        <Clock className="w-3 h-3 text-gray-400" />
        <span className="text-[9px] text-gray-400">2:00 AM — While you sleep</span>
      </div>
      <div className="p-2.5">
        {phase === 0 && (
          <div className="animate-in fade-in duration-200 space-y-1.5">
            <div className="bg-red-50 border border-red-200 rounded-lg px-2.5 py-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                <p className="text-[11px] font-medium text-red-800">Not showing in search results</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100 space-y-0.5">
              {["AutoShine Pro", "DetailKing", "SparkClean"].map((n, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="text-[9px] font-mono text-gray-400">#{i + 1}</span>
                  <span className="text-[10px] text-gray-600">{n}</span>
                </div>
              ))}
              <p className="text-[9px] text-gray-400 italic">You're not listed</p>
            </div>
          </div>
        )}
        {phase === 1 && (
          <div className="animate-in fade-in duration-200">
            <div className="bg-[#1e1e2e] rounded-lg px-2.5 py-2 border border-gray-700">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[9px] text-green-400 font-mono">Deploying fixes</span>
              </div>
              <div className="space-y-0.5 font-mono text-[9px] text-green-400">
                <p>+ Structured data markup</p>
                <p>+ Meta tags optimized</p>
                <p>+ Sitemap submitted</p>
                <p className="text-gray-500">✓ All fixes live</p>
              </div>
            </div>
          </div>
        )}
        {phase === 2 && (
          <div className="animate-in fade-in duration-200 space-y-1.5">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <p className="text-[11px] font-medium text-emerald-800">Ranked #1 in one week</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
              <div className="flex items-center gap-1.5 bg-emerald-50 rounded px-1.5 py-1 border border-emerald-200 mb-0.5">
                <span className="text-[9px] font-mono text-emerald-600 font-bold">#1</span>
                <span className="text-[10px] text-emerald-800 font-semibold">Luxe Detail Co.</span>
              </div>
              {["AutoShine Pro", "DetailKing"].map((n, i) => (
                <div key={i} className="flex items-center gap-1.5 opacity-50 py-0.5">
                  <span className="text-[9px] font-mono text-gray-400">#{i + 2}</span>
                  <span className="text-[10px] text-gray-500">{n}</span>
                </div>
              ))}
            </div>
          </div>
        )}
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
    window.location.href = `https://app.getgrunt.co/sign-up?prompt=${encodeURIComponent(query)}`;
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
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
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
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight">
              Launch and grow<br className="hidden sm:block" /> your business
            </h2>
          </div>

          <FadeIn>
            <div className="bg-[#f0eeea] rounded-[20px] p-5 sm:p-7">
              <div className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-start">
                <div>
                  <h3 className="font-semibold text-base text-gray-900 mb-1">Tell it what you're building</h3>
                  <p className="text-gray-500 text-sm mb-4">One sentence. Grunt handles the rest.</p>
                  <PromptMockup />
                </div>
                <div>
                  <h3 className="font-semibold text-base text-gray-900 mb-1">30 seconds. Full website.</h3>
                  <p className="text-gray-500 text-sm mb-4">SEO-optimized, branded, ready to launch.</p>
                  <WebsiteBuildMockup />
                </div>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-4">
            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full">
                <h3 className="font-semibold text-base text-gray-900 mb-1">Competitor intelligence</h3>
                <p className="text-gray-500 text-sm mb-3">Scans your rivals. Fixes your site to win.</p>
                <CompetitorAnalysisMockup />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full">
                <h3 className="font-semibold text-base text-gray-900 mb-1">Works while you sleep</h3>
                <p className="text-gray-500 text-sm mb-3">Finds SEO problems at 2 AM. Fixes them.</p>
                <SEOFixMockup />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="bg-[#f0eeea] rounded-[20px] p-5 h-full">
                <h3 className="font-semibold text-base text-gray-900 mb-1">From zero to revenue</h3>
                <p className="text-gray-500 text-sm mb-3">Website, customers, #1 ranking. One prompt.</p>
                <ResultsMockup />
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight mb-4">
              Other companies use AI to replace you.
              <span className="block text-gray-400 italic mt-1">We use AI to make you the business owner.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
              One prompt. One agent. Your entire business — built, optimized, and growing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start Building — Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.location.href = 'https://calendly.com/nick-getgrunt/schedule-demo'}
                className="border-gray-300 text-gray-700 rounded-full px-8 bg-white"
              >
                Book a Demo
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
