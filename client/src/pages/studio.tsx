import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, ArrowDown, Eye, Brain, Search, TrendingUp, CheckCircle2,
  AlertTriangle, BarChart3, Code2, Zap, Image, ShoppingCart, Globe,
  Target, MousePointerClick, Clock, Bot, Sparkles, RefreshCw, Wrench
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

function StepConnector() {
  return (
    <div className="flex justify-center py-6">
      <div className="flex flex-col items-center gap-1">
        <div className="w-px h-8 bg-gray-300" />
        <ArrowDown className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
}

function SceneLabel({ number, label }: { number: number; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
        {number}
      </div>
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

function PromptMockup() {
  const [typed, setTyped] = useState("");
  const fullText = "I just launched my car detailing business. Build me a website that gets customers.";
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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-3 py-1 text-center">Grunt Studio</div>
      </div>
      <div className="p-6">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="bg-gray-50 rounded-xl rounded-tl-sm px-4 py-3">
            <p className="text-sm text-gray-600">What kind of business are you building?</p>
          </div>
        </div>
        <div className="flex items-start gap-3 justify-end mb-5">
          <div className="bg-gray-900 rounded-xl rounded-tr-sm px-4 py-3 max-w-sm">
            <p className="text-sm text-white">
              {typed}
              {typed.length < fullText.length && <span className="inline-block w-0.5 h-4 bg-white ml-0.5 animate-pulse" />}
            </p>
          </div>
        </div>
        {done && (
          <div className="flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl rounded-tl-sm px-4 py-3">
              <p className="text-sm text-emerald-800 font-medium">On it. Building your website, branding, and service pages now...</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-emerald-600">Grunt AI is working</span>
              </div>
            </div>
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
      const t = setTimeout(() => setProgress(p => Math.min(p + 2, 100)), 60);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setBuilt(true), 400);
      return () => clearTimeout(t);
    }
  }, [progress]);

  const tasks = [
    { label: "Services page", pct: 20 },
    { label: "Booking form", pct: 40 },
    { label: "SEO optimization", pct: 60 },
    { label: "High-converting imagery", pct: 80 },
    { label: "Launch-ready branding", pct: 100 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-3 py-1 text-center">luxedetail.com</div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-medium">Building</span>
        </div>
      </div>
      {!built ? (
        <div className="p-6">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Building your business</span>
              <span className="text-xs font-mono text-gray-400">{progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className="bg-gray-900 h-2 rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="space-y-2">
            {tasks.map((task, i) => (
              <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${progress >= task.pct ? "bg-emerald-50" : "bg-gray-50"}`}>
                {progress >= task.pct
                  ? <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  : <div className={`w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0 ${progress >= task.pct - 15 ? "animate-pulse border-gray-400" : ""}`} />
                }
                <span className={`text-sm ${progress >= task.pct ? "text-emerald-800 font-medium" : "text-gray-500"}`}>{task.label}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-5 animate-in fade-in duration-500">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-semibold text-sm">Luxe Detail Co.</span>
            </div>
            <div className="bg-white/5 rounded-lg p-3 mb-3">
              <div className="bg-gray-700 rounded-lg h-20 flex items-center justify-center mb-2">
                <span className="text-gray-400 text-xs">Hero: Premium car detailing</span>
              </div>
              <p className="text-white/90 text-xs font-medium">Premium Car Detailing</p>
              <p className="text-white/50 text-[10px] mt-0.5">We make your car look better than the day you bought it.</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Exterior Detail", "Interior Clean", "Ceramic Coating"].map((s) => (
                <div key={s} className="bg-white/5 rounded-lg p-2 text-center">
                  <p className="text-white/70 text-[10px]">{s}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium text-emerald-700">Website built in 30 seconds</span>
          </div>
        </div>
      )}
    </div>
  );
}

function CompetitorAnalysisMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [2500, 2500, 2500];
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), timers[step]);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Competitive Intelligence</span>
        </div>
        <span className="text-xs text-gray-400">Car Detailing · Austin, TX</span>
      </div>
      <div className="p-5">
        <div className={`rounded-xl p-4 mb-4 transition-all duration-500 ${step === 0 ? "bg-blue-50 border border-blue-200" : "bg-gray-50 border border-gray-100"}`}>
          <div className="flex items-start gap-3">
            <Search className={`w-5 h-5 flex-shrink-0 mt-0.5 ${step === 0 ? "text-blue-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Scanning top 10 competitors</p>
              <p className="text-xs text-gray-500 mt-0.5">Analyzing pricing, services, imagery, and reviews</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-4 mb-4 transition-all duration-500 ${step === 1 ? "bg-amber-50 border border-amber-200" : "bg-gray-50 border border-gray-100"}`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${step === 1 ? "text-amber-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Critical insight found</p>
              <p className="text-xs text-gray-600 mt-1">Your top competitors specialize in luxury German cars. Your site shows American vehicles. This mismatch is costing you conversions.</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-4 transition-all duration-500 ${step === 2 ? "bg-emerald-50 border border-emerald-200" : "bg-gray-50 border border-gray-100"}`}>
          <div className="flex items-start gap-3">
            <Wrench className={`w-5 h-5 flex-shrink-0 mt-0.5 ${step === 2 ? "text-emerald-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Auto-fix triggered</p>
              <p className="text-xs text-gray-600 mt-1">Grunt Studio is updating your site imagery to match what your highest-earning competitors show.</p>
              {step === 2 && (
                <div className="flex items-center gap-2 mt-2 animate-in fade-in duration-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-emerald-700 font-medium">Imagery updated — site now converts 200% better</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SEOFixMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), 3000);
    return () => clearTimeout(t);
  }, [phase]);

  const searchResults = [
    { name: "AutoShine Pro", url: "autoshinepro.com", rank: 1 },
    { name: "DetailKing", url: "detailking.com", rank: 2 },
    { name: "SparkClean", url: "sparkclean.co", rank: 3 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-5 py-3 flex items-center gap-2 border-b border-gray-100">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-xs font-medium text-gray-500">2:00 AM — While you sleep</span>
      </div>
      <div className="p-5">
        {phase === 0 && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-900">Problem detected</p>
                  <p className="text-xs text-red-700 mt-1">Your competitors show up when customers search "car detailing near me" — but you don't.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-xs text-gray-400 mb-2">Search: "car detailing near me"</p>
              {searchResults.map((r) => (
                <div key={r.rank} className="flex items-center gap-2 py-1.5">
                  <span className="text-xs font-mono text-gray-400 w-4">#{r.rank}</span>
                  <span className="text-sm text-gray-700">{r.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">{r.url}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 py-1.5 opacity-40">
                <span className="text-xs font-mono text-gray-400 w-4">...</span>
                <span className="text-sm text-gray-400 italic">You're not listed</span>
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-[#1e1e2e] rounded-xl p-4 border border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-green-400" />
                  <span className="text-[10px] text-green-400 font-mono">Grunt Agent deploying fix</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="space-y-1 font-mono text-[11px]">
                <p className="text-green-400">+ Adding structured data markup...</p>
                <p className="text-green-400">+ Adding crawler-friendly meta tags...</p>
                <p className="text-green-400">+ Optimizing page load speed...</p>
                <p className="text-green-400">+ Submitting sitemap to search engines...</p>
                <p className="text-gray-500 mt-2">&#10003; All SEO fixes deployed</p>
              </div>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-emerald-900">One week later — ranked #1</p>
                  <p className="text-xs text-emerald-700 mt-1">Grunt rechecked and confirmed your ranking.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-xs text-gray-400 mb-2">Search: "car detailing near me"</p>
              <div className="flex items-center gap-2 py-1.5 bg-emerald-50 rounded-lg px-2 border border-emerald-200">
                <span className="text-xs font-mono text-emerald-600 w-4 font-bold">#1</span>
                <span className="text-sm text-emerald-900 font-semibold">Luxe Detail Co.</span>
                <span className="text-xs text-emerald-600 ml-auto font-medium">luxedetail.com</span>
              </div>
              {searchResults.map((r) => (
                <div key={r.rank} className="flex items-center gap-2 py-1.5 opacity-60">
                  <span className="text-xs font-mono text-gray-400 w-4">#{r.rank + 1}</span>
                  <span className="text-sm text-gray-500">{r.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">{r.url}</span>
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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-5 py-3 flex items-center gap-2 border-b border-gray-100">
        <BarChart3 className="w-4 h-4 text-emerald-600" />
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">30-Day Results</span>
        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium ml-auto">Live</span>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-emerald-50 rounded-xl p-3 text-center border border-emerald-100">
            <p className="text-2xl font-bold text-emerald-700">$12.4k</p>
            <p className="text-xs text-emerald-600">Revenue</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
            <p className="text-2xl font-bold text-blue-700">47</p>
            <p className="text-xs text-blue-600">Customers</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 text-center border border-purple-100">
            <p className="text-2xl font-bold text-purple-700">#1</p>
            <p className="text-xs text-purple-600">Local Rank</p>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { label: "Website built from scratch", icon: Globe },
            { label: "Competitor analysis completed", icon: Search },
            { label: "Site imagery optimized", icon: Image },
            { label: "SEO issues fixed automatically", icon: Target },
            { label: "Ranked #1 on search", icon: TrendingUp },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="flex items-center gap-2 flex-1">
                <item.icon className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Studio() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">Grunt Studio</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
              One prompt.
              <span className="block text-gray-400 italic">An entire business.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Tell Grunt what you're building. It creates your website, analyzes your competitors, fixes your SEO, and brings you paying customers — all while you sleep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Build My Business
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

      <section className="py-12 sm:py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <FadeIn>
                <SceneLabel number={1} label="You Describe It" />
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-3">
                  Tell Grunt what you want
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  One sentence is enough. Grunt understands your business type, creates your service pages, booking forms, imagery, and branding — optimized for the highest conversion rate.
                </p>
              </FadeIn>
            </div>
            <div className="lg:col-span-8">
              <FadeIn>
                <PromptMockup />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <StepConnector />

      <section className="py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 lg:order-1 order-2">
              <FadeIn>
                <WebsiteBuildMockup />
              </FadeIn>
            </div>
            <div className="lg:col-span-4 lg:order-2 order-1">
              <FadeIn>
                <SceneLabel number={2} label="Grunt Builds It" />
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-3">
                  30 seconds. Full website.
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  A beautifully designed, SEO-optimized website with full branding — ready to launch. Not a template. Built specifically for your business.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <StepConnector />

      <section className="py-12 sm:py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <FadeIn>
                <SceneLabel number={3} label="Competitor Intelligence" />
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-3">
                  It studies your competition
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Grunt analyzes your top competitors — their pricing, imagery, reviews, and positioning. When it finds a gap, it fixes your site automatically. No guesswork. Just data.
                </p>
              </FadeIn>
            </div>
            <div className="lg:col-span-8">
              <FadeIn>
                <CompetitorAnalysisMockup />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <StepConnector />

      <section className="py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 lg:order-1 order-2">
              <FadeIn>
                <SEOFixMockup />
              </FadeIn>
            </div>
            <div className="lg:col-span-4 lg:order-2 order-1">
              <FadeIn>
                <SceneLabel number={4} label="Works While You Sleep" />
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-3">
                  2 AM. Grunt finds a problem.
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Your competitors are showing up in search results — and you're not. Grunt adds the right code, optimizes your pages, and one week later you're ranked #1. All while you were asleep.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <StepConnector />

      <section className="py-12 sm:py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <FadeIn>
                <SceneLabel number={5} label="The Result" />
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight mb-3">
                  From zero to revenue
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  A live website. Paying customers. Top search ranking. Competitor-aware imagery. All from a single prompt. This is what Grunt Studio does.
                </p>
              </FadeIn>
            </div>
            <div className="lg:col-span-8">
              <FadeIn>
                <ResultsMockup />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8">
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
