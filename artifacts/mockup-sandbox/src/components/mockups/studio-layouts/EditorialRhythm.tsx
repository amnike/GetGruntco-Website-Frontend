import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight, ArrowDown, Search, TrendingUp, CheckCircle2,
  AlertTriangle, BarChart3, Code2, Globe, Image, Target,
  Clock, Bot, Sparkles, Wrench
} from "lucide-react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { 
      if (entry.isIntersecting) { 
        setTimeout(() => setVisible(true), delay); 
        obs.disconnect(); 
      } 
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

function SceneLabel({ number, label }: { number: number; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
        {number}
      </div>
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{label}</span>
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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
      <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded-md text-[11px] font-medium text-gray-400 px-3 py-1.5 text-center shadow-sm">Grunt Studio</div>
      </div>
      <div className="p-8 sm:p-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="bg-gray-50 rounded-2xl rounded-tl-sm px-5 py-4 border border-gray-100 shadow-sm">
            <p className="text-base text-gray-600">What kind of business are you building?</p>
          </div>
        </div>
        <div className="flex items-start gap-4 justify-end mb-6">
          <div className="bg-gray-900 rounded-2xl rounded-tr-sm px-5 py-4 max-w-md shadow-md">
            <p className="text-base text-white leading-relaxed">
              {typed}
              {typed.length < fullText.length && <span className="inline-block w-0.5 h-5 bg-white ml-0.5 animate-pulse translate-y-1" />}
            </p>
          </div>
        </div>
        {done && (
          <div className="flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
              <p className="text-base text-emerald-800 font-medium">On it. Building your website, branding, and service pages now...</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-emerald-600">Grunt AI is working</span>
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
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg shadow-gray-200/40 overflow-hidden h-full flex flex-col">
      <div className="bg-gray-100 px-4 py-2.5 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] font-medium text-gray-400 px-3 py-1 text-center shadow-sm">luxedetail.com</div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-medium tracking-wide">BUILDING</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-6">
        {!built ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Building business</span>
                <span className="text-sm font-mono font-medium text-gray-600">{progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-gray-900 h-2.5 rounded-full transition-all duration-200 ease-out" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div className="space-y-2.5">
              {tasks.map((task, i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${progress >= task.pct ? "bg-emerald-50 border border-emerald-100" : "bg-gray-50 border border-transparent"}`}>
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
          <div className="flex-1 flex flex-col justify-center animate-in fade-in duration-700">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-5 shadow-inner">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold text-base">Luxe Detail Co.</span>
              </div>
              <div className="bg-white/10 rounded-xl p-4 mb-4 backdrop-blur-sm border border-white/5">
                <div className="bg-gray-800/80 rounded-lg h-24 flex items-center justify-center mb-3">
                  <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Hero Section</span>
                </div>
                <p className="text-white/90 text-sm font-medium">Premium Car Detailing</p>
                <p className="text-white/60 text-xs mt-1">We make your car look better than the day you bought it.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Exterior", "Interior", "Ceramic"].map((s) => (
                  <div key={s} className="bg-white/10 rounded-lg p-2.5 text-center backdrop-blur-sm border border-white/5">
                    <p className="text-white/80 text-[11px] font-medium">{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 justify-center bg-emerald-50 text-emerald-700 py-2.5 rounded-lg border border-emerald-100">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-semibold">Website built in 30 seconds</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CompetitorAnalysisMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [2500, 3000, 2500];
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), timers[step]);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg shadow-gray-200/40 overflow-hidden h-full flex flex-col">
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Live Intel</span>
        </div>
        <span className="text-xs font-medium text-gray-400 bg-white px-2 py-0.5 rounded-md border border-gray-100">Austin, TX</span>
      </div>
      <div className="flex-1 p-6 flex flex-col justify-center space-y-4">
        <div className={`rounded-xl p-5 transition-all duration-700 ${step === 0 ? "bg-blue-50 border border-blue-200 shadow-sm scale-100 opacity-100" : "bg-gray-50 border border-gray-100 scale-95 opacity-50 grayscale-[50%]"}`}>
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step === 0 ? "bg-blue-100 text-blue-600" : "bg-gray-200 text-gray-400"}`}>
              <Search className="w-4 h-4" />
            </div>
            <div>
              <p className={`text-sm font-semibold ${step === 0 ? "text-blue-900" : "text-gray-600"}`}>Scanning top 10 competitors</p>
              <p className={`text-xs mt-1 ${step === 0 ? "text-blue-700" : "text-gray-500"}`}>Analyzing pricing, services, imagery, and reviews</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-5 transition-all duration-700 ${step === 1 ? "bg-amber-50 border border-amber-200 shadow-sm scale-100 opacity-100" : "bg-gray-50 border border-gray-100 scale-95 opacity-50 grayscale-[50%]"}`}>
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step === 1 ? "bg-amber-100 text-amber-600" : "bg-gray-200 text-gray-400"}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className={`text-sm font-semibold ${step === 1 ? "text-amber-900" : "text-gray-600"}`}>Critical insight found</p>
              <p className={`text-xs mt-1 ${step === 1 ? "text-amber-700" : "text-gray-500"}`}>Top competitors specialize in luxury German cars. Your site shows American vehicles. Mismatch is costing conversions.</p>
            </div>
          </div>
        </div>

        <div className={`rounded-xl p-5 transition-all duration-700 ${step === 2 ? "bg-emerald-50 border border-emerald-200 shadow-sm scale-100 opacity-100" : "bg-gray-50 border border-gray-100 scale-95 opacity-50 grayscale-[50%]"}`}>
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step === 2 ? "bg-emerald-100 text-emerald-600" : "bg-gray-200 text-gray-400"}`}>
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <p className={`text-sm font-semibold ${step === 2 ? "text-emerald-900" : "text-gray-600"}`}>Auto-fix triggered</p>
              <p className={`text-xs mt-1 ${step === 2 ? "text-emerald-700" : "text-gray-500"}`}>Updating site imagery to match highest-earning competitors.</p>
              {step === 2 && (
                <div className="flex items-center gap-2 mt-3 bg-white px-3 py-1.5 rounded border border-emerald-100 animate-in fade-in zoom-in duration-500">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wide">Conversions +200%</span>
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
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), 3500);
    return () => clearTimeout(t);
  }, [phase]);

  const searchResults = [
    { name: "AutoShine Pro", url: "autoshinepro.com", rank: 1 },
    { name: "DetailKing", url: "detailking.com", rank: 2 },
    { name: "SparkClean", url: "sparkclean.co", rank: 3 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
      <div className="px-6 py-4 flex items-center gap-3 border-b border-gray-100 bg-gray-50">
        <Clock className="w-5 h-5 text-gray-400" />
        <span className="text-sm font-semibold text-gray-600 tracking-wide">2:00 AM — While you sleep</span>
      </div>
      <div className="p-8 sm:p-10 min-h-[360px] flex flex-col justify-center">
        {phase === 0 && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-red-100 p-2 rounded-full flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-red-900 mb-1">Problem detected</p>
                  <p className="text-sm text-red-700 leading-relaxed">Your competitors show up when customers search "car detailing near me" — but you don't. You are losing 40+ clicks per month.</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-400" />
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 pl-2">Search: "car detailing near me"</p>
              <div className="space-y-1">
                {searchResults.map((r) => (
                  <div key={r.rank} className="flex items-center gap-3 py-2 px-2 hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="text-sm font-mono text-gray-400 w-5 text-right">#{r.rank}</span>
                    <span className="text-sm font-medium text-gray-800">{r.name}</span>
                    <span className="text-xs text-gray-400 ml-auto hidden sm:block">{r.url}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 py-2 px-2 bg-gray-50 rounded-lg border border-dashed border-gray-300 mt-2">
                  <span className="text-sm font-mono text-gray-400 w-5 text-right">...</span>
                  <span className="text-sm font-medium text-gray-500 italic">Luxe Detail Co. (Not listed)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#1e1e2e] rounded-2xl p-6 border border-gray-700 shadow-2xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700">
                <div className="flex items-center gap-3">
                  <Code2 className="w-5 h-5 text-green-400" />
                  <span className="text-xs text-green-400 font-mono tracking-wider uppercase">Grunt Agent deployed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400 font-mono">FIXING SEO</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                </div>
              </div>
              <div className="space-y-3 font-mono text-sm">
                <p className="text-green-400 animate-in fade-in slide-in-from-left-2 duration-300 delay-100 fill-mode-both">&gt; Adding local structured data markup...</p>
                <p className="text-green-400 animate-in fade-in slide-in-from-left-2 duration-300 delay-500 fill-mode-both">&gt; Rewriting meta titles for high CTR...</p>
                <p className="text-green-400 animate-in fade-in slide-in-from-left-2 duration-300 delay-1000 fill-mode-both">&gt; Compressing images for 99/100 speed score...</p>
                <p className="text-green-400 animate-in fade-in slide-in-from-left-2 duration-300 delay-1500 fill-mode-both">&gt; Submitting XML sitemap to Google...</p>
                <div className="pt-4 mt-2 border-t border-gray-800 animate-in fade-in duration-300 delay-2000 fill-mode-both">
                  <p className="text-emerald-300 font-bold">&#10003; SEO fixes deployed successfully.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-2 rounded-full flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-emerald-900 mb-1">One week later — Ranked #1</p>
                  <p className="text-sm text-emerald-700 leading-relaxed">Grunt rechecked your rankings and confirmed the fix. You are now capturing all local traffic for car detailing.</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 pl-2">Search: "car detailing near me"</p>
              <div className="space-y-1">
                <div className="flex items-center gap-3 py-3 px-3 bg-emerald-50 rounded-xl border border-emerald-200 shadow-sm transform scale-[1.02] z-10 relative">
                  <span className="text-sm font-mono text-emerald-600 w-5 text-right font-bold">#1</span>
                  <span className="text-base text-emerald-900 font-bold">Luxe Detail Co.</span>
                  <span className="text-xs text-emerald-600 ml-auto font-medium hidden sm:block">luxedetail.com</span>
                </div>
                {searchResults.map((r) => (
                  <div key={r.rank} className="flex items-center gap-3 py-2 px-3 opacity-50">
                    <span className="text-sm font-mono text-gray-400 w-5 text-right">#{r.rank + 1}</span>
                    <span className="text-sm font-medium text-gray-600">{r.name}</span>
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

function ResultsMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row items-center h-full">
      <div className="p-6 md:p-8 md:w-1/3 bg-gray-50/50 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-center h-full">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-emerald-600" />
          <span className="text-sm font-bold text-gray-800 uppercase tracking-wider">30-Day Results</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-bold ml-auto uppercase tracking-wide flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 border border-emerald-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-bl-full -mr-8 -mt-8" />
            <p className="text-sm font-semibold text-gray-500 mb-1">New Revenue</p>
            <p className="text-3xl font-bold text-emerald-700 tracking-tight">$12.4k</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 mb-1">Customers</p>
              <p className="text-xl font-bold text-blue-700">47</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 mb-1">Local Rank</p>
              <p className="text-xl font-bold text-purple-700">#1</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6 md:p-8 md:w-2/3 w-full">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Completed Actions</p>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
          {[
            { label: "Website built & launched", icon: Globe },
            { label: "Competitor gap analysis", icon: Search },
            { label: "Site imagery auto-optimized", icon: Image },
            { label: "SEO technical fixes deployed", icon: Target },
            { label: "Ranked #1 on local search", icon: TrendingUp },
            { label: "Booking system integrated", icon: CheckCircle2 },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EditorialRhythm() {
  return (
    <div className="min-h-screen font-sans pb-24 overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }}>
      {/* Navbar Placeholder (Not imported per instructions, just simple header if needed, but instructions say DO NOT import Navbar, so I will skip or create a basic inline one) */}
      <header className="p-6 sm:px-8 flex justify-between items-center absolute top-0 w-full">
        <div className="font-serif text-2xl font-bold tracking-tight text-gray-900">Grunt.</div>
        <button 
          onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
          className="bg-gray-900 text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-gray-800 transition-colors hidden sm:block"
        >
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-8 text-center max-w-4xl mx-auto">
        <FadeIn delay={100}>
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-6 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Grunt Studio
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-gray-900 leading-[1.1] mb-8 tracking-tight">
            One prompt.
            <span className="block text-gray-400 italic font-light mt-2">An entire business.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Tell Grunt what you're building. It creates your website, analyzes competitors, fixes SEO, and drives revenue. All while you sleep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-4 text-lg font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Build My Business
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => window.location.href = 'https://calendly.com/nick-getgrunt/schedule-demo'}
              className="bg-white border border-gray-300 text-gray-800 rounded-full px-8 py-4 text-lg font-medium hover:bg-gray-50 transition-all w-full sm:w-auto justify-center"
            >
              Book a Demo
            </button>
          </div>
        </FadeIn>
      </section>

      {/* Step 1: Full-width Hero Moment */}
      <section className="px-4 sm:px-8 mb-32 max-w-6xl mx-auto">
        <FadeIn delay={200}>
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">1</div>
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">You Describe It</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 leading-tight mb-4">
              Tell Grunt what you want.
            </h2>
            <p className="text-lg text-gray-600">
              One sentence is enough. Grunt understands your business type, creating service pages, booking forms, and branding instantly.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <PromptMockup />
          </div>
        </FadeIn>
      </section>

      {/* Steps 2 & 3: 2-Column Grid */}
      <section className="px-4 sm:px-8 mb-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Step 2 */}
          <FadeIn delay={100} className="flex flex-col h-full">
            <div className="mb-8">
              <SceneLabel number={2} label="Grunt Builds It" />
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight mb-3">
                30 seconds.<br/>Full website.
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                A beautifully designed, SEO-optimized website with full branding. Not a template. Built specifically for your business.
              </p>
            </div>
            <div className="flex-1">
              <WebsiteBuildMockup />
            </div>
          </FadeIn>

          {/* Step 3 */}
          <FadeIn delay={300} className="flex flex-col h-full mt-16 md:mt-0">
            <div className="mb-8">
              <SceneLabel number={3} label="Competitor Intelligence" />
              <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight mb-3">
                It studies your<br/>competition.
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Grunt analyzes your top competitors. When it finds a gap in pricing, imagery, or positioning, it fixes your site automatically.
              </p>
            </div>
            <div className="flex-1">
              <CompetitorAnalysisMockup />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Step 4: Full-width Hero Moment Again */}
      <section className="px-4 sm:px-8 mb-32 max-w-6xl mx-auto">
        <FadeIn delay={100}>
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-semibold">4</div>
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Works While You Sleep</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 leading-tight mb-4">
              2 AM. Grunt finds a problem.
            </h2>
            <p className="text-lg text-gray-600">
              Competitors beating you in search? Grunt optimizes your pages and deploys fixes. One week later, you're ranked #1. All while you were asleep.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <SEOFixMockup />
          </div>
        </FadeIn>
      </section>

      {/* Step 5: Compact Summary Strip */}
      <section className="px-4 sm:px-8 mb-32 max-w-5xl mx-auto">
        <FadeIn delay={100}>
          <div className="mb-8 pl-2 border-l-4 border-gray-900">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Step 5 — The Result</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight">
              From zero to revenue.
            </h2>
          </div>
          <ResultsMockup />
        </FadeIn>
      </section>

      {/* Closing CTA */}
      <section className="py-20 px-4 sm:px-8 bg-gray-900 text-center">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6">
              Other companies use AI to replace you.
              <span className="block text-gray-400 italic mt-2 font-light">We use AI to make you the owner.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light">
              One prompt. One agent. Your entire business — built, optimized, and growing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-8 py-4 text-lg font-bold transition-all shadow-lg flex items-center gap-2 group justify-center"
              >
                Start Building — Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => window.location.href = 'https://calendly.com/nick-getgrunt/schedule-demo'}
                className="bg-transparent border border-gray-600 text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-all justify-center"
              >
                Book a Demo
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
