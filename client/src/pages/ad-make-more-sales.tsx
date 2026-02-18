import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, TrendingDown, Eye, BarChart3, MousePointerClick, Brain, Search, AlertTriangle, CheckCircle2, DollarSign, Clock, Zap, ShoppingCart, Users, Target, Undo2 } from "lucide-react";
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

function BehaviorAnalysisMockup() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { time: "0:00 - 0:03", action: "Landed on product page", detail: "Scrolled past hero image quickly", color: "bg-gray-100", icon: Eye },
    { time: "0:03 - 0:11", action: "Hovered on price for 8 seconds", detail: "Mouse lingered on $299, price concern signal", color: "bg-amber-50", icon: DollarSign },
    { time: "0:11 - 0:22", action: "Scrolled to reviews, re-read twice", detail: "Looking for social proof to justify purchase", color: "bg-blue-50", icon: Search },
    { time: "0:22 - 0:25", action: "Mouse shot to top, bounced", detail: "Didn't find enough conviction to buy", color: "bg-red-50", icon: AlertTriangle },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Live Session Analysis</span>
        </div>
        <span className="text-xs text-gray-400">Visitor #4,291</span>
      </div>

      <div className="space-y-3">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`rounded-xl p-3.5 transition-all duration-500 border ${
              i === activeStep ? `${step.color} border-gray-300 shadow-sm` : 'bg-gray-50/50 border-transparent opacity-60'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                i === activeStep ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                <step.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs text-gray-400 font-mono">{step.time}</span>
                </div>
                <p className="font-medium text-sm text-gray-900">{step.action}</p>
                <p className="text-xs text-gray-500 mt-0.5">{step.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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

function CursorDriftDemo() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 5);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const positions = [
    { x: 20, y: 70, label: "Browsing content", intent: 12 },
    { x: 45, y: 50, label: "Attention locked", intent: 47 },
    { x: 72, y: 38, label: "Approaching CTA", intent: 82 },
    { x: 68, y: 42, label: "Micro-retreat detected", intent: 61 },
    { x: 30, y: 75, label: "Disengaged, lost", intent: 8 },
  ];

  const pos = positions[phase];

  return (
    <div className="space-y-3">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-400">CURSOR VECTOR ANALYSIS</span>
            <span className="text-[10px] font-mono text-gray-300">|</span>
            <span className="text-[10px] font-mono text-gray-400">sampling @ 60fps</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-emerald-600 font-mono">Live</span>
          </div>
        </div>
        <div className="relative h-56 bg-gray-50/50 overflow-hidden">
          <div className="absolute top-4 left-4 right-4">
            <div className="h-2.5 bg-gray-200 rounded w-2/3 mb-2" />
            <div className="h-2 bg-gray-100 rounded w-full mb-1" />
            <div className="h-2 bg-gray-100 rounded w-5/6" />
          </div>

          <div className="absolute right-6 top-8 bg-emerald-600 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-lg">
            Add to Cart
          </div>

          <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
            <defs>
              <linearGradient id="pathGradAd" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d1d5db" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path
              d="M 60 200 Q 120 170 180 140 Q 230 110 280 95 Q 270 105 120 210"
              fill="none"
              stroke="url(#pathGradAd)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              className="opacity-70"
            />
            {phase >= 2 && phase <= 3 && (
              <circle cx="280" cy="95" r="18" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5">
                <animate attributeName="r" values="18;24;18" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.2;0.5" dur="1.5s" repeatCount="indefinite" />
              </circle>
            )}
          </svg>

          <div
            className="absolute transition-all duration-[1500ms] ease-in-out"
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
              <path d="M1 1L1 18L6 13L11 22L14 21L9 12L16 12L1 1Z" fill="#111827" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>

          <div
            className="absolute transition-all duration-[1500ms] ease-in-out"
            style={{ left: `${pos.x}%`, top: `calc(${pos.y}% + 30px)`, transform: 'translateX(-50%)' }}
          >
            <div className={`px-2.5 py-1 rounded-lg text-[10px] font-mono whitespace-nowrap border ${phase >= 3 ? 'bg-red-50 text-red-700 border-red-200' : phase >= 1 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
              {pos.label}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-3 mt-2">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${phase >= 3 ? 'bg-red-500 animate-pulse' : phase >= 1 ? 'bg-emerald-500' : 'bg-gray-300'}`} />
            <span className="text-[10px] font-semibold text-gray-700">Tracking visitor movement to predict purchase likelihood</span>
          </div>
          <span className={`text-xs font-bold font-mono ${pos.intent > 60 ? 'text-emerald-600' : pos.intent > 30 ? 'text-amber-600' : 'text-red-600'}`}>
            {pos.intent}%
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-[1500ms] ${pos.intent > 60 ? 'bg-emerald-400' : pos.intent > 30 ? 'bg-amber-400' : 'bg-red-400'}`}
            style={{ width: `${pos.intent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[8px] text-gray-400 font-mono">Just looking</span>
          <span className="text-[8px] text-gray-400 font-mono">Ready to buy</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-white rounded-xl border border-gray-200 p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center">
              <BarChart3 className="w-2.5 h-2.5 text-gray-400" />
            </div>
            <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">Your analytics tool</p>
          </div>
          <p className="text-xs text-gray-500 italic">"Bounce rate: 47%. Session ended."</p>
        </div>
        <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
              <Brain className="w-2.5 h-2.5 text-emerald-600" />
            </div>
            <p className="text-[9px] font-mono text-emerald-600 uppercase tracking-widest">What Grunt decodes</p>
          </div>
          <p className="text-xs text-gray-900 font-medium">"They wanted to buy. The price scared them. Show value first, price second."</p>
        </div>
      </div>
    </div>
  );
}

function StoreMockupBefore() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="bg-gray-100 px-2 py-1 flex items-center gap-1.5 border-b border-gray-200">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 bg-white rounded px-2 py-0.5 text-[8px] text-gray-400 text-center font-mono">mystore.com/products/premium-headphones</div>
      </div>
      <div className="p-2 space-y-1.5">
        <div className="bg-gray-100 rounded h-10 flex items-center justify-center">
          <span className="text-[9px] text-gray-400">Product Image</span>
        </div>
        <div className="relative bg-red-50 border border-red-200 rounded p-2">
          <span className="absolute -top-1.5 -right-1 bg-red-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Issue</span>
          <p className="text-xs font-bold text-gray-900">$299.00</p>
          <p className="text-[9px] text-red-500">Price shown before value proposition</p>
        </div>
        <div className="space-y-0.5">
          <div className="h-1 bg-gray-200 rounded w-full" />
          <div className="h-1 bg-gray-200 rounded w-5/6" />
        </div>
        <div className="relative bg-red-50 border border-red-200 rounded p-2">
          <span className="absolute -top-1.5 -right-1 bg-red-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Issue</span>
          <div className="flex items-center gap-0.5">
            <span className="text-amber-400 text-[10px]">★★★</span><span className="text-gray-300 text-[10px]">★★</span>
            <span className="text-[9px] text-red-500 ml-1">Only 3 reviews</span>
          </div>
        </div>
        <div className="bg-gray-200 rounded py-1.5 text-center">
          <span className="text-[10px] text-gray-500 font-medium">Add to Cart</span>
        </div>
      </div>
    </div>
  );
}

function StoreMockupAfter() {
  return (
    <div className="bg-white rounded-xl border border-emerald-200 overflow-hidden shadow-sm">
      <div className="bg-gray-100 px-2 py-1 flex items-center gap-1.5 border-b border-gray-200">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 bg-white rounded px-2 py-0.5 text-[8px] text-gray-400 text-center font-mono">mystore.com/products/premium-headphones</div>
      </div>
      <div className="p-2 space-y-1.5">
        <div className="bg-gray-100 rounded h-10 flex items-center justify-center">
          <span className="text-[9px] text-gray-400">Product Image</span>
        </div>
        <div className="relative bg-emerald-50 border border-emerald-200 rounded p-2">
          <span className="absolute -top-1.5 -right-1 bg-emerald-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Fixed</span>
          <p className="text-[10px] font-bold text-gray-900 mb-0.5">Why customers love it</p>
          <div className="flex flex-wrap gap-x-2 gap-y-0">
            <p className="text-[9px] text-gray-600 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-500" /> Noise cancellation</p>
            <p className="text-[9px] text-gray-600 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-500" /> 40hr battery</p>
            <p className="text-[9px] text-gray-600 flex items-center gap-0.5"><CheckCircle2 className="w-2 h-2 text-emerald-500" /> Premium comfort</p>
          </div>
        </div>
        <div className="text-center py-0.5">
          <p className="text-xs font-bold text-gray-900">$299.00</p>
          <p className="text-[8px] text-emerald-600">Price now shown after value</p>
        </div>
        <div className="relative bg-emerald-50 border border-emerald-200 rounded p-2">
          <span className="absolute -top-1.5 -right-1 bg-emerald-500 text-white text-[7px] font-bold px-1 py-0.5 rounded">Fixed</span>
          <div className="flex items-center gap-1">
            <span className="text-amber-400 text-[10px]">★★★★★</span>
            <span className="text-[10px] text-gray-700 font-medium">4.8/5 (18 verified)</span>
          </div>
        </div>
        <div className="bg-emerald-600 rounded py-1.5 text-center">
          <span className="text-[10px] text-white font-semibold">Add to Cart</span>
        </div>
      </div>
    </div>
  );
}

function AutoFixDemo() {
  const [step, setStep] = useState(0);
  const [codeLines, setCodeLines] = useState(0);

  useEffect(() => {
    const durations = [4000, 3000, 4000, 4500];
    const timer = setTimeout(() => {
      setStep((prev) => (prev + 1) % 4);
      setCodeLines(0);
    }, durations[step]);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    if (step === 2 && codeLines < 8) {
      const t = setTimeout(() => setCodeLines(c => c + 1), 350);
      return () => clearTimeout(t);
    }
  }, [step, codeLines]);

  const codeContent = [
    { text: '> Reading product layout for /premium-headphones', color: 'text-blue-400' },
    { text: '> Issue 1: price_block renders before value_props', color: 'text-red-400' },
    { text: '> Fix: moving value_props section above price_block', color: 'text-emerald-400' },
    { text: '> Issue 2: reviews_count = 3, stars = 3.0 (low trust)', color: 'text-red-400' },
    { text: '> Fix: surfacing 18 verified_reviews, avg 4.8 stars', color: 'text-emerald-400' },
    { text: '> Reordering: benefits -> price -> reviews -> CTA', color: 'text-amber-400' },
    { text: '> Compiling optimized layout...', color: 'text-amber-400' },
    { text: '> Deployed to live store. 2 issues fixed.', color: 'text-emerald-300' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">GRUNT AUTO-FIX ENGINE</span>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${step === 3 ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse`} />
          <span className={`text-[10px] font-mono ${step === 3 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {['Scanning', 'Connecting', 'Writing code', 'Deployed'][step]}
          </span>
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-center gap-1 mb-3">
          {['Before', 'Connect', 'Code', 'After'].map((label, s) => (
            <div key={s} className="flex-1 flex items-center gap-1">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 transition-all duration-500 ${
                s < step ? 'bg-emerald-500 text-white' : s === step ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                {s < step ? '✓' : s + 1}
              </div>
              <span className={`text-[8px] font-mono hidden sm:inline ${s <= step ? 'text-gray-600' : 'text-gray-300'}`}>{label}</span>
              {s < 3 && <div className={`flex-1 h-0.5 rounded transition-all duration-500 ${s < step ? 'bg-emerald-400' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="h-[280px] overflow-hidden relative">
          {step === 0 && (
            <div className="animate-fadeIn absolute inset-0">
              <StoreMockupBefore />
            </div>
          )}

          {step === 1 && (
            <div className="animate-fadeIn absolute inset-0 space-y-2">
              <div className="flex items-center justify-center gap-3 py-3">
                <div className="w-10 h-10 bg-white rounded-xl border-2 border-gray-200 flex items-center justify-center shadow-sm">
                  <ShoppingCart className="w-5 h-5 text-gray-700" />
                </div>
                <div className="flex-1 max-w-[100px] relative">
                  <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full animate-connectPulse" />
                  </div>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                  </div>
                </div>
                <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center shadow-sm">
                  <Brain className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded p-2.5 space-y-1.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="text-[10px] text-gray-700">Store API connected securely</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="text-[10px] text-gray-700">Product pages scanned (24 pages)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span className="text-[10px] text-gray-700">2 conversion blockers identified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-blue-400 border-t-transparent animate-spin shrink-0" />
                  <span className="text-[10px] text-blue-700">Generating fix...</span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn absolute inset-0">
              <div className="bg-gray-900 rounded-xl p-2.5 font-mono text-[10px] h-full">
                <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-gray-700">
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span className="text-amber-400 text-[9px]">grunt-agent is writing code...</span>
                  <div className="ml-auto w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                </div>
                <div className="space-y-1">
                  {codeContent.slice(0, codeLines).map((line, i) => (
                    <p key={i} className={`${line.color} leading-snug`}>{line.text}</p>
                  ))}
                  {codeLines < 8 && (
                    <span className="inline-block w-1.5 h-3 bg-emerald-400 animate-pulse" />
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn absolute inset-0">
              <StoreMockupAfter />
              <div className="mt-1.5 bg-emerald-50 border border-emerald-200 rounded p-1.5 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span className="text-[9px] font-semibold text-emerald-800">Live on your store</span>
                </div>
                <span className="text-[9px] font-mono text-emerald-700">12 sec</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GruntDiagnosisMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2.5 mb-1">
        <img src="/favicon.png" alt="" className="w-6 h-6" />
        <span className="text-sm font-bold text-gray-900">AI Diagnosis Report</span>
      </div>
      <p className="text-xs text-gray-500 mb-4 ml-[34px]">Here's what Grunt found</p>

      <div className="bg-purple-50 border-l-3 border-purple-400 rounded-r-lg p-3 mb-5">
        <p className="text-xs font-bold text-gray-900 mb-1">Primary Finding</p>
        <p className="text-xs text-purple-700 leading-relaxed">
          Price is showing before your value proposition. Visitors see $299 before understanding why it's worth it.
        </p>
      </div>

      <div className="mb-5">
        <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1">Conversion Blockers</p>
        <p className="text-[10px] text-gray-500 mb-3">What is stopping visitors from buying</p>
        <div className="space-y-2.5">
          {[
            { label: "Price concern", pct: 78, color: "bg-red-500" },
            { label: "Low social proof", pct: 62, color: "bg-amber-500" },
            { label: "Unclear value prop", pct: 41, color: "bg-blue-500" },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
                <span className="text-xs text-gray-600 whitespace-nowrap">{item.label} {item.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-3">Recommended Fixes</p>
        <div className="space-y-2">
          {[
            "Move price below benefits section",
            "Add 15+ reviews (3 is not enough for $299)",
            "Add comparison table vs. competitors",
          ].map((fix, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              <span className="text-sm text-gray-700">{fix}</span>
            </div>
          ))}
        </div>
        <a
          href="https://app.getgrunt.co/sign-up"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2.5 rounded-xl text-center transition-colors"
        >
          Fix It For Me
        </a>
      </div>
    </div>
  );
}

function BeforeAfterDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const t1 = setTimeout(() => setPhase(1), 1000);
    const t2 = setTimeout(() => setPhase(2), 3000);
    const t3 = setTimeout(() => setPhase(3), 5000);
    const t4 = setTimeout(() => {
      setPhase(0);
      setTimeout(() => setPhase(1), 1000);
      setTimeout(() => setPhase(2), 3000);
      setTimeout(() => setPhase(3), 5000);
    }, 9000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [visible]);

  useEffect(() => {
    if (!visible || phase < 3) return;
    const loop = setTimeout(() => {
      setPhase(0);
      setTimeout(() => setPhase(1), 1000);
      setTimeout(() => setPhase(2), 3000);
      setTimeout(() => setPhase(3), 5000);
    }, 4000);
    return () => clearTimeout(loop);
  }, [visible, phase]);

  return (
    <div ref={ref} className="space-y-3 max-w-2xl mx-auto">
      <div className={`bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm transition-all duration-500 ${phase >= 0 ? "opacity-100" : "opacity-30"}`}>
        <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Before Grunt</div>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          47 visitors this week. 0 sales. You check Google Analytics, 78% bounce rate. You check Shopify, sessions are averaging 1 minute. You look at the numbers and think: <span className="text-gray-400 italic">"Something is wrong but I have no idea what."</span>
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-400">Changed price ✕</span>
          <span className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-400">New photos ✕</span>
          <span className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-400">Ran a sale ✕</span>
        </div>
      </div>

      {phase >= 1 && (
        <div className="bg-[#f8f6f1] rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-mono uppercase tracking-wider text-gray-900 font-semibold">Grunt finds the problem</span>
          </div>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            "8 of your 47 visitors were genuinely interested. They read everything, went back to the price multiple times, and one even moved their cursor to Add to Cart. <strong className="text-gray-900">Your product description does not sell the value at this price point.</strong> They want to buy. They are just not convinced."
          </p>
        </div>
      )}

      {phase >= 2 && (
        <div className="bg-[#f8f6f1] rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm animate-fade-in">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-semibold mb-3">
            Grunt applies the fix. 12 seconds.
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Rewrites product description to lead with value. Pulls strongest customer review quotes next to the price. Adds a size comparison visual. Deploys to your live store via API.
          </p>
        </div>
      )}

      {phase >= 3 && (
        <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 sm:p-6 shadow-sm animate-fade-in">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 font-semibold mb-3">After</div>
          <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
            Next week: 52 visitors. 4 sales. Same traffic source. Same product. Same price. The only thing that changed was what visitors saw when they landed on the page, because now the page actually sells the product.
          </p>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white rounded-xl p-3 text-center border border-emerald-100">
              <p className="text-lg font-bold text-emerald-600">52</p>
              <p className="text-[10px] text-gray-500">Visitors</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-emerald-100">
              <p className="text-lg font-bold text-emerald-600">4</p>
              <p className="text-[10px] text-gray-500">Sales</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-emerald-100">
              <p className="text-lg font-bold text-emerald-600">7.7%</p>
              <p className="text-[10px] text-gray-500">Conv. Rate</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ThreeThingsMockup({ step }: { step: 1 | 2 | 3 }) {
  if (step === 1) {
    const [activeSignal, setActiveSignal] = useState(0);
    useEffect(() => {
      const timer = setInterval(() => setActiveSignal((p) => (p + 1) % 4), 2200);
      return () => clearInterval(timer);
    }, []);

    const signals = [
      { action: "Scrolled past price quickly", intent: "Low interest signal", icon: Eye, color: "bg-gray-100" },
      { action: "Hovered on price for 6 seconds", intent: "Price concern detected", icon: DollarSign, color: "bg-amber-50" },
      { action: "Re-read reviews twice", intent: "Seeking social proof", icon: Search, color: "bg-blue-50" },
      { action: "Cursor approached Buy button, retreated", intent: "Almost converted, not convinced", icon: MousePointerClick, color: "bg-red-50" },
    ];

    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Behavior Tracking</span>
        </div>
        <div className="space-y-2">
          {signals.map((signal, i) => (
            <div
              key={i}
              className={`rounded-xl p-3 border transition-all duration-500 ${
                i === activeSignal ? `${signal.color} border-gray-300 shadow-sm` : "bg-gray-50/50 border-transparent opacity-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <signal.icon className={`w-4 h-4 flex-shrink-0 ${i === activeSignal ? "text-gray-900" : "text-gray-400"}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{signal.action}</p>
                  <p className="text-xs text-gray-500">{signal.intent}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-semibold text-gray-900">Grunt Diagnosis</span>
        </div>
        <div className="space-y-3">
          <div className="bg-red-50 rounded-xl p-3 border border-red-100">
            <p className="text-xs text-gray-400 mb-1">Old tools say:</p>
            <p className="text-sm text-gray-500 italic">"Bounce rate 78%"</p>
          </div>
          <div className="flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-gray-300 rotate-90" />
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <p className="text-xs text-emerald-600 mb-1">Grunt says:</p>
            <p className="text-sm text-gray-900 font-medium">
              "Visitors on your hoodie page are interested in the product but do not see enough value at this price. They are reading reviews looking for justification and not finding it."
            </p>
          </div>
        </div>
      </div>
    );
  }

  const [deployed, setDeployed] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setDeployed((p) => !p), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-amber-500" />
        <span className="text-sm font-semibold text-gray-900">Auto-Deploy</span>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-500 ${deployed ? "bg-emerald-100" : "bg-gray-100"}`}>
            <CheckCircle2 className={`w-4 h-4 transition-colors duration-500 ${deployed ? "text-emerald-600" : "text-gray-400"}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Product copy rewritten</p>
            <p className="text-xs text-gray-500">Value-first approach</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-700 ${deployed ? "bg-emerald-100" : "bg-gray-100"}`}>
            <CheckCircle2 className={`w-4 h-4 transition-colors duration-700 ${deployed ? "text-emerald-600" : "text-gray-400"}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Reviews repositioned</p>
            <p className="text-xs text-gray-500">Strongest quotes next to price</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-1000 ${deployed ? "bg-emerald-100" : "bg-gray-100"}`}>
            <CheckCircle2 className={`w-4 h-4 transition-colors duration-1000 ${deployed ? "text-emerald-600" : "text-gray-400"}`} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Deployed via API</p>
            <p className="text-xs text-gray-500">12 seconds. Live on your store.</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
        <Undo2 className="w-3 h-3" />
        <span>One-click undo. No developer needed.</span>
      </div>
    </div>
  );
}

export default function AdMakeMoreSales() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">
              For E-Commerce Stores
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-2">
              Turn Visitors
            </h1>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              Into Paying Customers
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              People are visiting your store but not buying, and you have no idea why. Grunt finds the exact reason and fixes it for you, automatically.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => window.location.href = SIGNUP_URL}
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-base rounded-xl"
              >
                Fix My Store
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => window.location.href = '/the-difference'}
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400 font-semibold px-8 py-6 text-base rounded-xl"
              >
                See How It Works
              </Button>
            </div>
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

      {/* Section 1 - The Real Problem */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <CursorDriftDemo />
              </div>
              <div className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                    Don't know why customers aren't buying?
                  </h2>
                  <p className="text-gray-600">
                    Grunt helps you understand why your visitors aren't buying and fixes the issue. Unlike analytics tools that just show basic data and still leave you guessing.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Hover duration on price elements</p>
                      <p className="text-gray-600 text-sm">8 seconds on price = price concern. 2 seconds = just scanning.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Scroll-to-review patterns</p>
                      <p className="text-gray-600 text-sm">Jumping straight to reviews means they need social proof to justify the purchase.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Exit velocity tracking</p>
                      <p className="text-gray-600 text-sm">A slow scroll-up means losing interest. A mouse shot to the top means a decision was made.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a href={SIGNUP_URL}>
                    <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
                      Try FREE
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section - Auto Fix */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                    Grunt will fix it for you.
                  </h2>
                  <h2 className="font-serif text-2xl md:text-3xl text-gray-400 italic mb-5">
                    No developer needed.
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Our AI agents connect directly to your store, find the problem, make the changes, and deploy the fix. All in seconds. No developer. No waiting. No guessing.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-sm text-gray-700">Connects to Shopify, WooCommerce, and more</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-sm text-gray-700">Makes layout and content changes automatically</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-sm text-gray-700">Deploys to your live store in seconds</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-sm text-gray-700">Runs on our cloud servers, not yours</p>
                  </div>
                </div>

                <div className="pt-2">
                  <a href={SIGNUP_URL}>
                    <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
                      Fix My Store
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
              <div>
                <AutoFixDemo />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 2 - The Difference */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-2 md:order-1">
                <GruntDiagnosisMockup />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3">Other tools show you numbers. Grunt shows you what to fix.</h2>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">Grunt was built to help you sell. Not just measure.</p>
                <div className="space-y-4">
                  {[
                    {
                      name: "Google Analytics",
                      logo: <SiGoogleanalytics className="w-4 h-4 text-amber-500" />,
                      problem: "Counts visitors. Can not tell you why they left without buying.",
                    },
                    {
                      name: "Shopify Analytics",
                      logo: <SiShopify className="w-4 h-4 text-green-600" />,
                      problem: "Shows your conversion rate. Does not tell you what is causing it.",
                    },
                    {
                      name: "Hotjar / Lucky Orange",
                      logo: <SiHotjar className="w-4 h-4 text-orange-500" />,
                      problem: "Colored blobs and recordings. Watch 50+ to maybe find a pattern.",
                    },
                  ].map((tool, i) => (
                    <div key={i} className="flex items-start gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0 mt-0.5">
                        {tool.logo}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{tool.name}</p>
                        <p className="text-sm text-gray-500">{tool.problem}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 bg-gray-50 rounded-xl border border-gray-200 p-3 text-center">
                  <p className="text-sm text-gray-700 font-medium">
                    These tools measure your store. They do not grow it.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 3 - Install In Seconds */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3">
                Install In Seconds
              </h2>
              <p className="text-gray-500 text-sm">No developers. No code. No waiting.</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  step: "1",
                  title: "Connect your store",
                  desc: "Paste your store URL. Grunt connects through the official Shopify, WooCommerce, or platform API.",
                  icon: <ShoppingCart className="w-5 h-5 text-emerald-600" />,
                },
                {
                  step: "2",
                  title: "Grunt scans your pages",
                  desc: "The AI analyzes every product page, watches visitor behavior, and identifies conversion blockers.",
                  icon: <Search className="w-5 h-5 text-emerald-600" />,
                },
                {
                  step: "3",
                  title: "Get your diagnosis report",
                  desc: "See exactly what is stopping visitors from buying, with recommended fixes ranked by impact.",
                  icon: <Brain className="w-5 h-5 text-emerald-600" />,
                },
                {
                  step: "4",
                  title: "Click Fix It For Me",
                  desc: "Grunt writes the code and deploys the changes to your live store. You do not touch anything.",
                  icon: <Zap className="w-5 h-5 text-emerald-600" />,
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Step {item.step}</span>
                      <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a
                href="https://app.getgrunt.co/sign-up"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition-colors text-sm"
              >
                Start Free <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-xs text-gray-400 mt-2">Takes less than 60 seconds</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 4 - Three Things */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-10 sm:mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">
                Three things. That is it.
              </div>
            </div>
          </FadeIn>

          {/* Step 1 - Left text, right visual */}
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 sm:mb-16">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-semibold text-gray-500">1</div>
                  <h3 className="font-serif text-xl md:text-2xl text-gray-900">Finds the problem</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Grunt watches how every visitor behaves. Where they pause, what they go back to, whether they approach the Buy button, how they interact with the price. Then it connects the dots across all visitors and identifies the specific thing that is stopping people from buying on each page.
                </p>
              </div>
              <div>
                <ThreeThingsMockup step={1} />
              </div>
            </div>
          </FadeIn>

          {/* Step 2 - Right text, left visual */}
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 sm:mb-16">
              <div className="order-2 md:order-1">
                <ThreeThingsMockup step={2} />
              </div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-semibold text-gray-500">2</div>
                  <h3 className="font-serif text-xl md:text-2xl text-gray-900">Explains it in plain English</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Not "your bounce rate is 78%." Instead: "Visitors on your hoodie page are interested in the product but do not see enough value at this price. They are reading reviews looking for justification and not finding it." Now you know exactly what is wrong.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Step 3 - Left text, right visual */}
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-semibold text-gray-500">3</div>
                  <h3 className="font-serif text-xl md:text-2xl text-gray-900">Fixes it on your store</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Grunt has AI that writes the actual fix. New product copy, repositioned reviews, stronger value callouts. It deploys to your live store via Shopify or WooCommerce API. Takes about 12 seconds. You can undo it with one click if you do not like it. No developer needed. No freelancer. No waiting.
                </p>
              </div>
              <div>
                <ThreeThingsMockup step={3} />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 5 - Simple Math */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-5">
                Simple Math
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Say you get 50 visitors a week. Right now, maybe 1 of them buys.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                That does not mean the other 49 hated your product. Some were just browsing. But some of them, maybe 5 or 10, were genuinely interested. They read your page. They looked at the price. They thought about it.
              </p>
              <p className="text-gray-900 leading-relaxed font-medium mb-4">
                If you could turn just one more of those into a sale every week, that is double your sales. Same traffic. Same ads. Same product.
              </p>
              <p className="text-gray-600 leading-relaxed">
                That is what Grunt does. It finds the visitors who almost bought, figures out what stopped them, and fixes the thing that would have gotten them over the line.
              </p>

              <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                <Button
                  onClick={() => window.location.href = SIGNUP_URL}
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-5 rounded-xl"
                >
                  Start Selling More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 6 - Works at Any Size */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 text-center mb-8 sm:mb-10">
              This works at any size.
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Target,
                stage: "Just launched, no sales yet?",
                answer: "Perfect. Grunt will help you understand why your first visitors are not converting, so you are not guessing from day one.",
              },
              {
                icon: TrendingUp,
                stage: "A few sales but can not grow?",
                answer: "Grunt will find the specific thing that is capping your growth. Not a vague suggestion. The exact problem on the exact page.",
              },
              {
                icon: DollarSign,
                stage: "Spending on ads but not making it back?",
                answer: "Your ads might be fine. The problem might be what happens after the click. Grunt shows you what visitors do on your store and why they are not converting.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm h-full">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <p className="text-base font-semibold text-gray-900 mb-2">{item.stage}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.answer}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 - VS Alternatives */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 text-center">
                <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Hire someone</div>
                <p className="font-serif text-xl sm:text-2xl text-gray-900 mb-2">$1,500+</p>
                <p className="text-xs text-gray-400">Weeks. They guess too.</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 text-center">
                <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">More ad spend</div>
                <p className="font-serif text-xl sm:text-2xl text-gray-900 mb-2">$$$</p>
                <p className="text-xs text-gray-400">More traffic, same problem.</p>
              </div>
              <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-4 sm:p-6 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-3">
                  <Brain className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-600">Grunt</span>
                </div>
                <p className="font-serif text-xl sm:text-2xl text-gray-900 mb-2">Free</p>
                <p className="text-xs text-emerald-600">Minutes. Based on evidence.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 8 - Final CTA */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight mb-2">
              Get more sales.
            </h2>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              Without spending more on ads.
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-lg mx-auto mb-8 sm:mb-10">
              Install Grunt in 30 seconds. It starts watching your visitors immediately. Your first diagnosis is free. Works whether you get 5 visitors a day or 5,000.
            </p>
            <Button
              onClick={() => window.location.href = SIGNUP_URL}
              size="lg"
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-base rounded-xl"
            >
              Try Grunt Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-5">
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

      <FooterGeneral />
    </div>
  );
}
