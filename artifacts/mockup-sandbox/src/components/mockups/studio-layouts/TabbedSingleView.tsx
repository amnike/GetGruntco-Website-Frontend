import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  AlertTriangle,
  Code2,
  BarChart3,
  Globe,
  Search,
  Image as ImageIcon,
  Target,
  TrendingUp,
  Clock,
  Sparkles,
  Wrench
} from "lucide-react";

// --- MOCKUP COMPONENTS ---

function PromptMockup({ isActive }: { active?: boolean; isActive: boolean }) {
  const [typed, setTyped] = useState("");
  const fullText = "I just launched my car detailing business. Build me a website that gets customers.";
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setTyped("");
      setDone(false);
      return;
    }
    
    if (typed.length < fullText.length) {
      const t = setTimeout(() => setTyped(fullText.slice(0, typed.length + 1)), 35);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [typed, isActive]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden w-full max-w-lg mx-auto">
      <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-3 py-1 text-center">Grunt Studio</div>
      </div>
      <div className="p-6 h-64 flex flex-col justify-end">
        <div className="flex items-start gap-3 mb-5 mt-auto">
          <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="bg-gray-50 rounded-xl rounded-tl-sm px-4 py-3">
            <p className="text-sm text-gray-600">What kind of business are you building?</p>
          </div>
        </div>
        
        {typed.length > 0 && (
          <div className="flex items-start gap-3 justify-end mb-5">
            <div className="bg-gray-900 rounded-xl rounded-tr-sm px-4 py-3 max-w-sm">
              <p className="text-sm text-white">
                {typed}
                {typed.length < fullText.length && <span className="inline-block w-0.5 h-4 bg-white ml-0.5 animate-pulse" />}
              </p>
            </div>
          </div>
        )}
        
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

function WebsiteBuildMockup({ isActive }: { isActive: boolean }) {
  const [progress, setProgress] = useState(0);
  const [built, setBuilt] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setProgress(0);
      setBuilt(false);
      return;
    }
    
    if (progress < 100) {
      const t = setTimeout(() => setProgress(p => Math.min(p + 2, 100)), 40);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setBuilt(true), 400);
      return () => clearTimeout(t);
    }
  }, [progress, isActive]);

  const tasks = [
    { label: "Services page", pct: 20 },
    { label: "Booking form", pct: 40 },
    { label: "SEO optimization", pct: 60 },
    { label: "High-converting imagery", pct: 80 },
    { label: "Launch-ready branding", pct: 100 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden w-full max-w-lg mx-auto">
      <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-3 py-1 text-center">luxedetail.com</div>
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${built ? 'bg-gray-300' : 'bg-emerald-400 animate-pulse'}`} />
          <span className={`text-[10px] ${built ? 'text-gray-400' : 'text-emerald-600 font-medium'}`}>
            {built ? 'Live' : 'Building'}
          </span>
        </div>
      </div>
      
      <div className="h-[320px] flex flex-col justify-center">
        {!built ? (
          <div className="p-6">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Building your business</span>
                <span className="text-xs font-mono text-gray-400">{progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-gray-900 h-2 rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div className="space-y-3">
              {tasks.map((task, i) => (
                <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 ${progress >= task.pct ? "bg-emerald-50" : "bg-gray-50"}`}>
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
          <div className="p-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 mb-4 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold">Luxe Detail Co.</span>
              </div>
              <div className="bg-white/5 rounded-lg p-4 mb-4">
                <div className="bg-gray-700/50 rounded-lg h-24 flex items-center justify-center mb-3">
                  <span className="text-gray-400 text-sm">Hero Image: Premium Car</span>
                </div>
                <p className="text-white/90 text-sm font-medium">Premium Car Detailing</p>
                <p className="text-white/50 text-xs mt-1">We make your car look better than the day you bought it.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Exterior Detail", "Interior Clean", "Ceramic Coating"].map((s) => (
                  <div key={s} className="bg-white/5 rounded-lg p-2 text-center">
                    <p className="text-white/70 text-[10px] leading-tight">{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-emerald-700">Website built and live</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CompetitorAnalysisMockup({ isActive }: { isActive: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setStep(0);
      return;
    }
    
    const timers = [2500, 2500, 2500];
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), timers[step]);
    return () => clearTimeout(t);
  }, [step, isActive]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden w-full max-w-lg mx-auto">
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Competitive Intelligence</span>
        </div>
        <span className="text-xs text-gray-400">Car Detailing · Austin, TX</span>
      </div>
      <div className="p-6 h-[320px] flex flex-col justify-center">
        <div className={`rounded-xl p-5 mb-4 transition-all duration-500 ${step === 0 ? "bg-blue-50 border border-blue-200 scale-105 shadow-sm" : "bg-gray-50 border border-gray-100 opacity-60 scale-100"}`}>
          <div className="flex items-start gap-4">
            <Search className={`w-6 h-6 flex-shrink-0 mt-0.5 ${step === 0 ? "text-blue-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Scanning top 10 competitors</p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">Analyzing pricing, services, imagery, and reviews to find gaps in the market.</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-5 mb-4 transition-all duration-500 ${step === 1 ? "bg-amber-50 border border-amber-200 scale-105 shadow-sm" : "bg-gray-50 border border-gray-100 opacity-60 scale-100"}`}>
          <div className="flex items-start gap-4">
            <AlertTriangle className={`w-6 h-6 flex-shrink-0 mt-0.5 ${step === 1 ? "text-amber-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Critical insight found</p>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">Your top competitors specialize in luxury German cars. Your site shows American vehicles. This mismatch is costing you conversions.</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-5 transition-all duration-500 ${step === 2 ? "bg-emerald-50 border border-emerald-200 scale-105 shadow-sm" : "bg-gray-50 border border-gray-100 opacity-60 scale-100"}`}>
          <div className="flex items-start gap-4">
            <Wrench className={`w-6 h-6 flex-shrink-0 mt-0.5 ${step === 2 ? "text-emerald-600" : "text-gray-400"}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">Auto-fix triggered</p>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">Grunt Studio is updating your site imagery to match what your highest-earning competitors show.</p>
              {step === 2 && (
                <div className="flex items-center gap-2 mt-3 animate-in fade-in duration-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-emerald-700 font-medium">Imagery updated — conversion probability +42%</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SEOFixMockup({ isActive }: { isActive: boolean }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setPhase(0);
      return;
    }
    
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), 3000);
    return () => clearTimeout(t);
  }, [phase, isActive]);

  const searchResults = [
    { name: "AutoShine Pro", url: "autoshinepro.com", rank: 1 },
    { name: "DetailKing", url: "detailking.com", rank: 2 },
    { name: "SparkClean", url: "sparkclean.co", rank: 3 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden w-full max-w-lg mx-auto">
      <div className="px-5 py-3 flex items-center gap-2 border-b border-gray-100">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-xs font-medium text-gray-500">2:00 AM — While you sleep</span>
      </div>
      <div className="p-6 h-[320px] flex flex-col justify-center">
        {phase === 0 && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-5 shadow-sm">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-900">Problem detected</p>
                  <p className="text-xs text-red-700 mt-1 leading-relaxed">Your competitors show up when customers search "car detailing near me" — but you don't.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Search: "car detailing near me"</p>
              <div className="space-y-2">
                {searchResults.map((r) => (
                  <div key={r.rank} className="flex items-center gap-3 py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs font-mono text-gray-400 w-4">#{r.rank}</span>
                    <span className="text-sm font-medium text-gray-700">{r.name}</span>
                    <span className="text-xs text-gray-400 ml-auto">{r.url}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 py-2 mt-2 bg-gray-100 rounded-lg px-2 opacity-60">
                  <span className="text-xs font-mono text-gray-400 w-4">...</span>
                  <span className="text-sm text-gray-500 italic">You're not listed on page 1</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="animate-in fade-in zoom-in-95 duration-300 h-full flex flex-col justify-center">
            <div className="bg-[#1e1e2e] rounded-xl p-6 border border-gray-700 shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-green-400" />
                  <span className="text-xs text-green-400 font-mono tracking-wider">Grunt Agent deploying fix</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
              </div>
              <div className="space-y-2.5 font-mono text-xs">
                <p className="text-green-400 opacity-90">+ Adding structured data markup...</p>
                <p className="text-green-400 opacity-80">+ Adding crawler-friendly meta tags...</p>
                <p className="text-green-400 opacity-70">+ Optimizing page load speed...</p>
                <p className="text-green-400 opacity-60">+ Submitting sitemap to search engines...</p>
                <div className="pt-3 mt-3 border-t border-gray-700">
                  <p className="text-gray-400 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" /> All SEO fixes deployed
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-5 shadow-sm">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-emerald-900">One week later — ranked #1</p>
                  <p className="text-xs text-emerald-700 mt-1 leading-relaxed">Grunt rechecked and confirmed your ranking. You are now dominating local search.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Search: "car detailing near me"</p>
              <div className="space-y-1">
                <div className="flex items-center gap-3 py-2 bg-emerald-100/50 rounded-lg px-3 border border-emerald-200 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
                  <span className="text-sm font-mono text-emerald-600 w-4 font-bold">#1</span>
                  <span className="text-sm text-emerald-900 font-bold">Luxe Detail Co.</span>
                  <span className="text-xs text-emerald-600 ml-auto font-medium">luxedetail.com</span>
                </div>
                {searchResults.slice(0, 2).map((r) => (
                  <div key={r.rank} className="flex items-center gap-3 py-2 px-3 opacity-60">
                    <span className="text-xs font-mono text-gray-400 w-4">#{r.rank + 1}</span>
                    <span className="text-sm text-gray-500">{r.name}</span>
                    <span className="text-xs text-gray-400 ml-auto">{r.url}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultsMockup({ isActive }: { isActive: boolean }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden w-full max-w-lg mx-auto transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      <div className="px-5 py-4 flex items-center gap-2 border-b border-gray-100">
        <BarChart3 className="w-4 h-4 text-emerald-600" />
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">30-Day Results</span>
        <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-medium ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Live
        </span>
      </div>
      <div className="p-6 h-[320px] flex flex-col justify-center">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100 shadow-sm">
            <p className="text-3xl font-bold text-emerald-700 mb-1">$12.4k</p>
            <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Revenue</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100 shadow-sm">
            <p className="text-3xl font-bold text-blue-700 mb-1">47</p>
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">Customers</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100 shadow-sm">
            <p className="text-3xl font-bold text-purple-700 mb-1">#1</p>
            <p className="text-xs font-medium text-purple-600 uppercase tracking-wider">Local Rank</p>
          </div>
        </div>
        <div className="space-y-2.5">
          {[
            { label: "Website built from scratch", icon: Globe },
            { label: "Competitor analysis completed", icon: Search },
            { label: "Site imagery optimized", icon: ImageIcon },
            { label: "SEO issues fixed automatically", icon: Target },
            { label: "Ranked #1 on search", icon: TrendingUp },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="flex items-center gap-2.5 flex-1">
                <item.icon className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- MAIN COMPONENT ---

export default function TabbedSingleView() {
  const [activeTab, setActiveTab] = useState(1);
  
  const steps = [
    {
      id: 1,
      title: "You Describe It",
      heading: "Tell Grunt what you want",
      desc: "One sentence is enough. Grunt understands your business type, creates your service pages, booking forms, imagery, and branding — optimized for the highest conversion rate.",
      Mockup: PromptMockup
    },
    {
      id: 2,
      title: "Grunt Builds It",
      heading: "30 seconds. Full website.",
      desc: "A beautifully designed, SEO-optimized website with full branding — ready to launch. Not a template. Built specifically for your business.",
      Mockup: WebsiteBuildMockup
    },
    {
      id: 3,
      title: "Competitor Insight",
      heading: "Smarter than your rivals",
      desc: "Grunt constantly scans your top competitors. If it finds a gap in their offering or an opportunity for yours, it automatically updates your site to capitalize on it.",
      Mockup: CompetitorAnalysisMockup
    },
    {
      id: 4,
      title: "Auto-Fix",
      heading: "It works while you sleep",
      desc: "If Grunt detects your ranking is slipping or an issue is costing you conversions, it deploys code to fix it automatically. No agencies required.",
      Mockup: SEOFixMockup
    },
    {
      id: 5,
      title: "Results",
      heading: "The only metric that matters",
      desc: "Watch your revenue grow. Grunt doesn't just build software — it builds your business.",
      Mockup: ResultsMockup
    }
  ];

  const currentStep = steps.find(s => s.id === activeTab) || steps[0];
  const CurrentMockup = currentStep.Mockup;

  return (
    <div className="min-h-screen text-gray-900 font-sans" style={{ backgroundColor: "#f8f6f1" }}>
      
      {/* Compact Hero */}
      <section className="pt-24 pb-12 px-6 sm:px-8 text-center max-w-4xl mx-auto">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-4 font-semibold">Grunt Studio</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-5">
          One prompt.<br/>
          <span className="text-gray-400 italic">An entire business.</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Tell Grunt what you're building. It creates your website, analyzes your competitors, fixes your SEO, and brings you paying customers.
        </p>
      </section>

      {/* Sticky Tab Bar */}
      <div className="sticky top-0 z-50 py-4 px-4 border-b border-gray-200/50 backdrop-blur-xl bg-[#f8f6f1]/80 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200 -z-10 transform -translate-y-1/2 hidden sm:block" />
            
            {steps.map((step) => {
              const isActive = activeTab === step.id;
              const isPast = activeTab > step.id;
              
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveTab(step.id)}
                  className="relative group flex flex-col items-center gap-2 focus:outline-none"
                >
                  <div 
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300
                      ${isActive 
                        ? 'bg-gray-900 text-white ring-4 ring-gray-900/10 scale-110' 
                        : isPast 
                          ? 'bg-gray-800 text-white' 
                          : 'bg-white border-2 border-gray-200 text-gray-400 hover:border-gray-400'
                      }
                    `}
                  >
                    {isPast && !isActive ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" /> : step.id}
                  </div>
                  <span 
                    className={`text-[10px] sm:text-xs font-medium uppercase tracking-wider transition-colors duration-300 hidden sm:block
                      ${isActive ? 'text-gray-900' : 'text-gray-400'}
                    `}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <section className="py-12 sm:py-20 px-6 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-gray-200/50 border border-gray-100 min-h-[500px] flex items-center">
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
              
              {/* Text Side */}
              <div className="order-2 lg:order-1">
                <div 
                  key={`text-${activeTab}`} 
                  className="animate-in slide-in-from-bottom-4 fade-in duration-500"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center text-sm font-bold">
                      {currentStep.id}
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {currentStep.title}
                    </span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight mb-5">
                    {currentStep.heading}
                  </h2>
                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {currentStep.desc}
                  </p>
                  
                  {activeTab < steps.length ? (
                    <button 
                      onClick={() => setActiveTab(activeTab + 1)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors group"
                    >
                      Next: {steps[activeTab].title}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                        className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6 py-3 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                      >
                        Build My Business
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Mockup Side */}
              <div className="order-1 lg:order-2 w-full flex justify-center">
                <div key={`mockup-${activeTab}`} className="w-full animate-in zoom-in-95 fade-in duration-500">
                  <CurrentMockup isActive={true} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 px-6 sm:px-8 bg-gray-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl mb-6 leading-tight">
            Stop building websites.<br />
            <span className="text-gray-400 italic">Start building a business.</span>
          </h2>
          <p className="text-lg text-gray-400 mb-10">
            Join thousands of founders who are letting Grunt handle the tech while they focus on their customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8 py-4 font-semibold transition-colors text-lg"
            >
              Build My Business
            </button>
            <button
              onClick={() => window.location.href = 'https://calendly.com/nick-getgrunt/schedule-demo'}
              className="bg-transparent border border-gray-700 hover:border-gray-500 text-white rounded-full px-8 py-4 font-semibold transition-colors text-lg"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
