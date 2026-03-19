import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Bot,
  Sparkles,
  CheckCircle2,
  Search,
  AlertTriangle,
  Wrench,
  Clock,
  Code2,
  BarChart3,
  Globe,
  Image as ImageIcon,
  Target,
  TrendingUp,
} from "lucide-react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionLabel({ number, label, inverted = false }: { number: number; label: string, inverted?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 mb-8">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${inverted ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'}`}>
        0{number}
      </div>
      <span className={`text-sm font-bold uppercase tracking-[0.2em] ${inverted ? 'text-white/70' : 'text-gray-500'}`}>{label}</span>
    </div>
  );
}

function PromptMockup() {
  const [typed, setTyped] = useState("");
  const fullText = "I just launched my car detailing business. Build me a website that gets customers.";
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typed.length < fullText.length) {
      const t = setTimeout(() => setTyped(fullText.slice(0, typed.length + 1)), 40);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [typed]);

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-800 bg-[#0f1115]">
      <div className="bg-[#181a1f] px-6 py-4 flex items-center gap-3 border-b border-gray-800">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 bg-[#0f1115] rounded-md text-xs font-mono text-gray-500 px-4 py-2 text-center">
          Terminal — Grunt Studio
        </div>
      </div>
      <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="pt-2">
            <p className="text-xl md:text-2xl text-gray-300 font-medium">What kind of business are you building?</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4 justify-end mb-8">
          <div className="pt-2 max-w-2xl text-right">
            <p className="text-2xl md:text-4xl text-white font-serif leading-tight">
              {typed}
              {typed.length < fullText.length && <span className="inline-block w-1 h-8 bg-blue-500 ml-1 translate-y-1 animate-pulse" />}
            </p>
          </div>
        </div>

        {done && (
          <div className="flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="pt-2">
              <p className="text-xl md:text-2xl text-emerald-400 font-medium">On it. Building your website, branding, and service pages now...</p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-mono text-emerald-500/70 uppercase tracking-widest">Grunt AI is working</span>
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
      const t = setTimeout(() => setProgress(p => Math.min(p + 1.5, 100)), 50);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setBuilt(true), 500);
      return () => clearTimeout(t);
    }
  }, [progress]);

  const tasks = [
    { label: "Generating Services & Copy", pct: 20 },
    { label: "Designing Booking Flow", pct: 40 },
    { label: "Optimizing for Local SEO", pct: 60 },
    { label: "Sourcing High-Converting Imagery", pct: 80 },
    { label: "Finalizing Launch-Ready Branding", pct: 100 },
  ];

  return (
    <div className="w-full h-full min-h-[600px] flex items-center justify-center relative overflow-hidden bg-white">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ 
          background: 'radial-gradient(circle at center, #f8f6f1 0%, #ffffff 100%)',
          opacity: built ? 1 : 0 
        }} 
      />
      
      <div className="w-full max-w-6xl mx-auto px-4 relative z-10">
        {!built ? (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-50 border border-gray-200 mb-6">
                 <span className="text-4xl font-mono font-light text-gray-400">{Math.floor(progress)}<span className="text-2xl text-gray-300">%</span></span>
              </div>
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Assembling your business</h3>
              <p className="text-gray-500 uppercase tracking-widest text-sm">Please wait...</p>
            </div>
            
            <div className="space-y-4">
              {tasks.map((task, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-500 ${progress >= task.pct ? "bg-gray-900 text-white shadow-xl scale-105" : "bg-gray-50 text-gray-400"}`}>
                  {progress >= task.pct ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <div className={`w-6 h-6 rounded-full border-2 border-current flex-shrink-0 ${progress >= task.pct - 20 ? "animate-pulse border-gray-400" : "border-gray-200"}`} />
                  )}
                  <span className={`text-lg font-medium ${progress >= task.pct ? "text-white" : ""}`}>{task.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-in zoom-in-95 duration-1000">
            <div className="bg-[#111] rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-800">
              {/* Browser Header */}
              <div className="bg-[#1a1a1a] px-6 py-4 flex items-center gap-4 border-b border-gray-800">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-gray-700" />
                  <div className="w-3.5 h-3.5 rounded-full bg-gray-700" />
                  <div className="w-3.5 h-3.5 rounded-full bg-gray-700" />
                </div>
                <div className="flex-1 bg-[#0a0a0a] rounded-lg text-sm text-gray-500 px-4 py-2.5 text-center flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4" /> luxedetail.com
                </div>
              </div>
              {/* Website Preview */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none" />
                <div className="h-[500px] bg-[url('https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center flex flex-col justify-center items-center text-center p-12 relative z-0">
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="relative z-20">
                    <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-sm font-medium tracking-widest mb-6 backdrop-blur-md">LUXE DETAIL CO.</span>
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">Better than the day<br/>you bought it.</h1>
                    <div className="flex gap-4 justify-center">
                      <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">Book a Detail</button>
                      <button className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">View Services</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-center">
               <div className="inline-flex items-center gap-3 bg-emerald-50 border border-emerald-100 px-6 py-3 rounded-full">
                 <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                 <span className="text-emerald-800 font-medium tracking-wide uppercase text-sm">Site deployed in 30 seconds</span>
               </div>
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
    const timers = [3000, 3000, 3000];
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), timers[step]);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
      <div className="order-2 md:order-1 relative h-[500px]">
         {/* Layered Cards representing competitors */}
         <div className={`absolute inset-0 bg-white rounded-3xl p-8 shadow-2xl border transition-all duration-1000 origin-bottom-left ${step === 0 ? 'scale-100 z-30 border-blue-200 rotate-0' : 'scale-90 z-10 border-gray-200 -rotate-6 opacity-40 translate-x-12'}`}>
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-serif">Competitor A</h4>
              <span className="text-blue-500 font-mono text-sm uppercase">Scanning</span>
            </div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-100 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-gray-100 rounded w-full animate-pulse" />
              <div className="h-4 bg-gray-100 rounded w-5/6 animate-pulse" />
            </div>
            <div className="mt-12 h-40 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
               <ImageIcon className="w-8 h-8 text-gray-300" />
            </div>
         </div>

         <div className={`absolute inset-0 bg-white rounded-3xl p-8 shadow-2xl border transition-all duration-1000 origin-bottom-left ${step === 1 ? 'scale-100 z-30 border-amber-200 rotate-0' : step === 0 ? 'scale-95 z-20 border-gray-200 rotate-3 opacity-60 translate-x-6' : 'scale-95 z-20 border-gray-200 rotate-3 opacity-60 translate-x-6'}`}>
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-serif">Insight Engine</h4>
              <span className="text-amber-500 font-mono text-sm uppercase">Found Mismatch</span>
            </div>
            <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
              <AlertTriangle className="w-8 h-8 text-amber-500 mb-4" />
              <p className="text-amber-900 text-lg font-medium mb-2">High-end vehicles missing</p>
              <p className="text-amber-700/80">Top competitors are converting at 2x your rate by showing luxury German cars. Your site only shows standard sedans.</p>
            </div>
         </div>

         <div className={`absolute inset-0 bg-gray-900 text-white rounded-3xl p-8 shadow-2xl border transition-all duration-1000 origin-bottom-left ${step === 2 ? 'scale-100 z-30 border-emerald-500/50 rotate-0' : 'scale-110 z-0 opacity-0 translate-y-12'}`}>
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-2xl font-serif">Your Site (Updated)</h4>
              <span className="text-emerald-400 font-mono text-sm uppercase flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Live
              </span>
            </div>
            <div className="h-64 rounded-xl bg-[url('https://images.unsplash.com/photo-1555626906-fcf10d6851b4?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center border border-gray-700 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                 <p className="text-white text-lg font-medium">Premium European Detailing</p>
               </div>
            </div>
            <div className="mt-6 flex items-center gap-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <p className="text-emerald-300 font-medium">Conversion rate increased by 200%</p>
            </div>
         </div>
      </div>

      <div className="order-1 md:order-2 space-y-8">
        <div className={`transition-all duration-500 ${step === 0 ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-4'}`}>
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step === 0 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-serif">1. Scan</h3>
          </div>
          <p className="text-gray-500 ml-16">Continuously analyzing the top 10 competitors in your local market for pricing, services, and visual trends.</p>
        </div>

        <div className={`transition-all duration-500 ${step === 1 ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-4'}`}>
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step === 1 ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-serif">2. Extract Insight</h3>
          </div>
          <p className="text-gray-500 ml-16">Identifies exactly why competitors are outperforming you—down to the specific images they use.</p>
        </div>

        <div className={`transition-all duration-500 ${step === 2 ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-4'}`}>
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step === 2 ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-serif">3. Auto-Fix</h3>
          </div>
          <p className="text-gray-500 ml-16">Automatically swaps your generic imagery with high-converting premium photos, no coding required.</p>
        </div>
      </div>
    </div>
  );
}

function SEOFixMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), 4000);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="w-full max-w-5xl mx-auto">
       <div className="text-center mb-16">
         <div className="inline-flex items-center gap-3 bg-white/10 px-6 py-2 rounded-full border border-white/20 mb-8 backdrop-blur-sm">
           <Clock className="w-5 h-5 text-gray-300" />
           <span className="text-gray-200 font-mono tracking-wider">2:00 AM — While you sleep</span>
         </div>
         <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Invisible optimization.</h2>
       </div>

       <div className="relative h-[400px]">
          {/* Phase 0: Problem */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${phase === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
             <div className="bg-red-500/10 border border-red-500/30 rounded-3xl p-8 md:p-12 w-full max-w-2xl text-center backdrop-blur-md">
                <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-6" />
                <h3 className="text-2xl text-white font-medium mb-4">You're losing to inferior shops</h3>
                <p className="text-red-200/70 text-lg">Your site ranks #14 for "car detailing near me". Customers are clicking competitors with worse reviews just because they rank higher.</p>
             </div>
          </div>

          {/* Phase 1: Fixing */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${phase === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
             <div className="bg-[#0f1115] border border-gray-800 rounded-3xl p-8 md:p-12 w-full max-w-3xl shadow-2xl">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-800">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white font-medium">Grunt AI Agent</h3>
                    <p className="text-gray-500 font-mono text-sm">Deploying SEO patches to production</p>
                  </div>
                  <div className="ml-auto w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                </div>
                <div className="font-mono text-sm space-y-4">
                  <p className="text-blue-400 flex items-center gap-3"><span className="text-gray-600">01</span> injecting localized structured data schema...</p>
                  <p className="text-blue-400 flex items-center gap-3"><span className="text-gray-600">02</span> rewriting H1/H2 tags for long-tail keywords...</p>
                  <p className="text-blue-400 flex items-center gap-3"><span className="text-gray-600">03</span> optimizing Core Web Vitals (LCP &lt; 1.2s)...</p>
                  <p className="text-blue-400 flex items-center gap-3 opacity-50"><span className="text-gray-600">04</span> rebuilding sitemap.xml...</p>
                </div>
             </div>
          </div>

          {/* Phase 2: Ranked 1 */}
          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${phase === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
             <div className="w-full max-w-3xl">
                <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
                   <div className="p-6 border-b border-gray-100 flex items-center gap-4">
                     <div className="bg-gray-100 rounded-full px-4 py-2 flex-1 flex items-center gap-3">
                       <Search className="w-4 h-4 text-gray-400" />
                       <span className="text-gray-600 font-medium">car detailing near me</span>
                     </div>
                   </div>
                   <div className="p-8">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-6 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg relative z-10">
                        <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Your Site</div>
                        <div className="flex gap-4 items-start">
                          <span className="text-3xl font-bold text-emerald-600">#1</span>
                          <div>
                            <h4 className="text-xl font-medium text-emerald-900 mb-1">Luxe Detail Co. - Premium Auto Detailing</h4>
                            <p className="text-emerald-700/80 text-sm mb-2">luxedetail.com</p>
                            <p className="text-gray-600 text-sm">Top-rated premium car detailing services. Ceramic coating, interior restoration, and paint correction. Book your appointment online today.</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="pl-6 border-l-2 border-gray-100 ml-4 space-y-6 opacity-60">
                        <div>
                          <p className="text-gray-400 text-xs mb-1">autoshinepro.com</p>
                          <h4 className="text-lg text-blue-800 font-medium">AutoShine Pro - Wash & Detail</h4>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-1">detailking.com</p>
                          <h4 className="text-lg text-blue-800 font-medium">DetailKing Austin TX</h4>
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}

function ResultsMockup() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-6 mb-12">
         <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100 flex flex-col justify-between h-64 hover:scale-105 transition-transform duration-500">
           <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
             <TrendingUp className="w-6 h-6" />
           </div>
           <div>
             <p className="text-gray-500 text-sm uppercase tracking-widest font-semibold mb-2">30-Day Revenue</p>
             <p className="text-6xl font-serif text-gray-900">$12.4k</p>
           </div>
         </div>

         <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100 flex flex-col justify-between h-64 hover:scale-105 transition-transform duration-500 delay-100">
           <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
             <Target className="w-6 h-6" />
           </div>
           <div>
             <p className="text-gray-500 text-sm uppercase tracking-widest font-semibold mb-2">New Customers</p>
             <p className="text-6xl font-serif text-gray-900">47</p>
           </div>
         </div>

         <div className="bg-gray-900 text-white rounded-[2rem] p-8 shadow-xl border border-gray-800 flex flex-col justify-between h-64 hover:scale-105 transition-transform duration-500 delay-200">
           <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
             <Search className="w-6 h-6" />
           </div>
           <div>
             <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-2">Local Search Rank</p>
             <p className="text-6xl font-serif text-white">#1</p>
           </div>
         </div>
      </div>

      <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-white/80 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-10 border-b border-gray-200">
           <div className="flex items-center gap-4 mb-6 md:mb-0">
             <BarChart3 className="w-8 h-8 text-gray-900" />
             <h3 className="text-3xl font-serif text-gray-900">Autopilot Dashboard</h3>
           </div>
           <div className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium text-sm flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             System Active & Generating ROI
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
           {[
             "Built complete optimized website",
             "Analyzed 12 local competitors",
             "Swapped imagery to premium tier",
             "Injected local SEO structured data",
             "Achieved #1 ranking in 7 days",
             "Captured 47 new leads"
           ].map((item, i) => (
             <div key={i} className="flex items-center gap-4">
               <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                 <CheckCircle2 className="w-4 h-4 text-white" />
               </div>
               <span className="text-xl text-gray-700 font-medium">{item}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

export default function ImmersiveStacked() {
  return (
    <div className="min-h-screen bg-[#f8f6f1] text-gray-900 font-sans selection:bg-gray-900 selection:text-white pb-32">
      {/* Immersive Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-200/50 via-[#f8f6f1] to-[#f8f6f1] -z-10" />
        <FadeIn className="text-center max-w-5xl mx-auto mt-20 z-10">
          <div className="inline-block border border-gray-300 rounded-full px-6 py-2 mb-8 bg-white/50 backdrop-blur-sm">
            <span className="text-sm font-bold uppercase tracking-widest text-gray-600">Grunt Studio</span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.9] tracking-tight mb-8">
            One prompt.
            <br />
            <span className="text-gray-400 italic">Whole business.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed">
            Stop assembling software. Tell Grunt what you're building, and it creates your site, outsmarts competitors, and drives revenue—while you sleep.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-black text-white px-10 py-5 rounded-full text-lg font-bold flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              Build My Business <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => window.location.href = 'https://calendly.com/nick-getgrunt/schedule-demo'}
              className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-10 py-5 rounded-full text-lg font-bold transition-colors"
            >
              Book a Demo
            </button>
          </div>
        </FadeIn>
      </section>

      {/* Step 1: Prompt */}
      <section className="py-32 px-6">
        <FadeIn>
          <SectionLabel number={1} label="You Describe It" />
          <h2 className="text-center text-4xl md:text-5xl font-serif mb-16 max-w-4xl mx-auto leading-tight">Just type what you want to build. Grunt understands the nuance.</h2>
          <PromptMockup />
        </FadeIn>
      </section>

      {/* Step 2: Build */}
      <section className="py-32 px-0 bg-gray-100/50">
        <FadeIn>
          <SectionLabel number={2} label="Grunt Builds It" />
          <h2 className="text-center text-4xl md:text-5xl font-serif mb-16 max-w-4xl mx-auto px-6 leading-tight">30 seconds later, you have a beautiful, bespoke, ready-to-launch website.</h2>
          <WebsiteBuildMockup />
        </FadeIn>
      </section>

      {/* Step 3: Intelligence */}
      <section className="py-32 px-6 bg-white border-y border-gray-200">
        <FadeIn>
          <SectionLabel number={3} label="Competitor Intel" />
          <h2 className="text-center text-4xl md:text-5xl font-serif mb-16 max-w-4xl mx-auto leading-tight">It actively analyzes your top competitors and self-corrects to win.</h2>
          <CompetitorAnalysisMockup />
        </FadeIn>
      </section>

      {/* Step 4: SEO */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <FadeIn>
          <SectionLabel number={4} label="Nightly SEO" inverted />
          <h2 className="text-center text-4xl md:text-5xl font-serif mb-16 max-w-4xl mx-auto leading-tight text-white">Code deployed automatically to fix rankings. You don't lift a finger.</h2>
          <SEOFixMockup />
        </FadeIn>
      </section>

      {/* Step 5: Results */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#f8f6f1] to-white">
        <FadeIn>
          <SectionLabel number={5} label="The Results" />
          <h2 className="text-center text-4xl md:text-5xl font-serif mb-16 max-w-4xl mx-auto leading-tight">Sit back and watch the dashboard grow.</h2>
          <ResultsMockup />
        </FadeIn>
      </section>

      {/* Closing CTA */}
      <section className="py-32 px-6 text-center">
        <FadeIn>
          <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl md:text-7xl font-serif mb-8 max-w-3xl mx-auto leading-tight">Ready to stop building and start earning?</h2>
          <button 
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-gray-900 hover:bg-black text-white px-12 py-6 rounded-full text-xl font-bold flex items-center justify-center gap-3 mx-auto transition-transform hover:scale-105 shadow-xl"
          >
            Build My Business <ArrowRight className="w-6 h-6" />
          </button>
        </FadeIn>
      </section>
    </div>
  );
}
