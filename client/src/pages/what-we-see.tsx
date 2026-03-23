import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function SignalHeader({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">Signal {number}</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 leading-relaxed">{subtitle}</p>
    </div>
  );
}

function CursorDriftDemo() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 5);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const positions = [
    { x: 20, y: 70, label: "Browsing..." },
    { x: 45, y: 50, label: "Getting interested..." },
    { x: 72, y: 38, label: "Moving toward CTA..." },
    { x: 68, y: 42, label: "Hesitating..." },
    { x: 30, y: 75, label: "Pulled away" },
  ];

  const pos = positions[phase];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">LIVE CURSOR TRACKING</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-mono">Recording</span>
        </div>
      </div>
      <div ref={canvasRef} className="relative h-72 md:h-80 bg-gray-50/50 overflow-hidden">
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
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d1d5db" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            d="M 60 200 Q 120 170 180 140 Q 230 110 280 95 Q 270 105 120 210"
            fill="none"
            stroke="url(#pathGrad)"
            strokeWidth="2"
            strokeDasharray="6 4"
            className="opacity-60"
          />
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
          style={{ left: `${pos.x}%`, top: `calc(${pos.y}% + 28px)`, transform: 'translateX(-50%)' }}
        >
          <div className={`px-2 py-1 rounded text-[10px] font-mono whitespace-nowrap ${phase >= 3 ? 'bg-red-100 text-red-700' : phase >= 1 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>
            {pos.label}
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${phase >= 3 ? 'bg-red-500' : phase >= 1 ? 'bg-amber-500' : 'bg-gray-300'}`} />
              <span className="text-[11px] font-semibold text-gray-700">
                {phase < 1 ? 'Observing...' : phase < 3 ? 'High purchase intent detected' : 'Abandonment signal — intent lost'}
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-[1500ms] ${phase >= 3 ? 'bg-red-400' : 'bg-emerald-400'}`}
                style={{ width: `${phase < 3 ? Math.min((phase + 1) * 30, 90) : 20}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollVelocityDemo() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => (t + 1) % 60);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const generateScrollData = () => {
    const points = [];
    for (let i = 0; i < 40; i++) {
      const t = (i + tick) % 40;
      let y;
      if (t < 10) y = t * 8;
      else if (t < 15) y = 80 - (t - 10) * 12;
      else if (t < 22) y = 20 + (t - 15) * 10;
      else if (t < 28) y = 90 - (t - 22) * 8;
      else if (t < 35) y = 42 + (t - 28) * 6;
      else y = 84 - (t - 35) * 4;
      points.push({ x: i * 10, y: Math.max(5, Math.min(95, y)) });
    }
    return points;
  };

  const points = generateScrollData();
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">SCROLL VELOCITY MAP</span>
        <span className="text-[10px] font-mono text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Abnormal pattern</span>
      </div>
      <div className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <svg viewBox="0 0 400 100" className="w-full h-40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="scrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect x="80" y="0" width="80" height="100" fill="#fef3c7" opacity="0.5" rx="4" />
              <text x="120" y="12" fontSize="6" fill="#d97706" textAnchor="middle" fontFamily="monospace">HESITATION ZONE</text>
              <rect x="220" y="0" width="60" height="100" fill="#fee2e2" opacity="0.5" rx="4" />
              <text x="250" y="12" fontSize="6" fill="#dc2626" textAnchor="middle" fontFamily="monospace">RE-READ</text>
              <path d={pathD} fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
              {points.filter((_, i) => i % 5 === 0).map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="2" fill="#f59e0b" opacity="0.6" />
              ))}
            </svg>
          </div>
          <div className="w-32 flex-shrink-0 space-y-2">
            <div className="bg-amber-50 rounded-lg p-2.5">
              <p className="text-[10px] text-gray-500">Direction changes</p>
              <p className="text-lg font-bold text-amber-600">14</p>
            </div>
            <div className="bg-red-50 rounded-lg p-2.5">
              <p className="text-[10px] text-gray-500">Re-reads</p>
              <p className="text-lg font-bold text-red-600">4</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <p className="text-[10px] text-gray-500">Avg velocity</p>
              <p className="text-lg font-bold text-gray-700">Erratic</p>
            </div>
          </div>
        </div>
        <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3">
          <p className="text-sm text-amber-800">
            <span className="font-semibold">Grunt interpretation:</span> This visitor scrolled back to the pricing section 4 times. They're not confused about the product — they're trying to justify the price. The value proposition isn't landing.
          </p>
        </div>
      </div>
    </div>
  );
}

function ExitSignalDemo() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const stages = [
    { cursorY: 60, speed: "Normal", zone: "Content", alert: false },
    { cursorY: 30, speed: "Accelerating", zone: "Above fold", alert: false },
    { cursorY: 8, speed: "Fast", zone: "Browser bar", alert: true },
    { cursorY: 2, speed: "Exit velocity", zone: "Leaving page", alert: true },
  ];

  const stage = stages[phase];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">EXIT INTENT DETECTION</span>
        {stage.alert && (
          <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full animate-pulse">EXIT SIGNAL</span>
        )}
      </div>
      <div className="relative h-56">
        <div className="absolute top-0 left-0 right-0 h-8 bg-gray-100 border-b border-gray-200 flex items-center px-3">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-300" />
            <div className="w-2 h-2 rounded-full bg-yellow-300" />
            <div className="w-2 h-2 rounded-full bg-green-300" />
          </div>
          <div className="flex-1 bg-white rounded text-[9px] text-gray-400 px-2 py-0.5 text-center mx-3">mystore.com/products/headphones</div>
        </div>

        <div className={`absolute left-0 right-0 transition-all duration-500 ${phase >= 2 ? 'bg-red-50/30' : ''}`} style={{ top: 0, height: '32px' }}>
          {phase >= 2 && (
            <div className="absolute right-2 top-1 text-[8px] font-mono text-red-500">DANGER ZONE</div>
          )}
        </div>

        <div className="absolute top-12 left-4 right-4 space-y-2">
          <div className="h-2 bg-gray-100 rounded w-3/4" />
          <div className="h-2 bg-gray-100 rounded w-full" />
          <div className="h-2 bg-gray-100 rounded w-5/6" />
          <div className="mt-3 h-2 bg-gray-100 rounded w-2/3" />
          <div className="h-2 bg-gray-100 rounded w-full" />
        </div>

        <div
          className="absolute left-1/2 transition-all duration-[1500ms] ease-in-out"
          style={{ top: `${stage.cursorY}%`, transform: 'translate(-50%, -50%)' }}
        >
          <svg width="16" height="20" viewBox="0 0 20 24" fill="none">
            <path d="M1 1L1 18L6 13L11 22L14 21L9 12L16 12L1 1Z" fill={phase >= 2 ? '#ef4444' : '#111827'} stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <div className={`rounded-lg p-2.5 border transition-colors duration-500 ${phase >= 2 ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[9px] text-gray-500">Cursor speed</p>
                <p className={`text-xs font-bold ${phase >= 2 ? 'text-red-600' : 'text-gray-700'}`}>{stage.speed}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500">Zone</p>
                <p className={`text-xs font-bold ${phase >= 2 ? 'text-red-600' : 'text-gray-700'}`}>{stage.zone}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500">Action</p>
                <p className={`text-xs font-bold ${phase >= 3 ? 'text-red-600 animate-pulse' : phase >= 2 ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {phase >= 3 ? 'Intercept NOW' : phase >= 2 ? 'Prepare offer' : 'Watching'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoverHesitationDemo() {
  const [activeZone, setActiveZone] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveZone(z => (z + 1) % 4);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const zones = [
    { label: "Product title", time: "0.3s", meaning: "Skimmed", color: "bg-gray-200", ring: "ring-gray-300" },
    { label: "Price", time: "1.1s", meaning: "Noticed", color: "bg-amber-100", ring: "ring-amber-300" },
    { label: "Shipping info", time: "6.4s", meaning: "Concerned", color: "bg-red-100", ring: "ring-red-400" },
    { label: "Return policy", time: "8.2s", meaning: "Anxious", color: "bg-red-200", ring: "ring-red-500" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">HOVER DURATION HEATMAP</span>
        <span className="text-[10px] font-mono text-gray-500">Threshold: 3s = concern signal</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          {zones.map((zone, i) => (
            <div
              key={i}
              className={`relative p-4 rounded-xl border-2 transition-all duration-500 ${i === activeZone ? `${zone.color} ${zone.ring} ring-2 scale-[1.02]` : 'bg-gray-50 border-gray-100'}`}
            >
              <p className="text-sm font-medium text-gray-900 mb-1">{zone.label}</p>
              <div className="flex items-center gap-2">
                <div className={`h-1.5 rounded-full transition-all duration-500 ${i === activeZone ? (parseFloat(zone.time) > 3 ? 'bg-red-400' : parseFloat(zone.time) > 1 ? 'bg-amber-400' : 'bg-gray-300') : 'bg-gray-200'}`}
                  style={{ width: `${Math.min(parseFloat(zone.time) * 10, 100)}%` }}
                />
                <span className={`text-xs font-mono flex-shrink-0 ${i === activeZone ? (parseFloat(zone.time) > 3 ? 'text-red-600 font-bold' : 'text-gray-600') : 'text-gray-400'}`}>
                  {zone.time}
                </span>
              </div>
              {i === activeZone && (
                <p className={`text-[10px] mt-1.5 font-semibold ${parseFloat(zone.time) > 3 ? 'text-red-600' : parseFloat(zone.time) > 1 ? 'text-amber-600' : 'text-gray-500'}`}>
                  {zone.meaning}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-800">
            <span className="font-semibold">Grunt interpretation:</span> 8.2 seconds on the return policy means they want to buy but are afraid of getting stuck. A prominent money-back guarantee would close this sale.
          </p>
        </div>
      </div>
    </div>
  );
}

function EngagementDepthDemo() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p + 1) % 100);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const sections = [
    { name: "Hero / headline", start: 0, end: 15, engagement: "high", color: "bg-emerald-400" },
    { name: "Product images", start: 15, end: 30, engagement: "high", color: "bg-emerald-400" },
    { name: "Description", start: 30, end: 50, engagement: "skipped", color: "bg-gray-300" },
    { name: "Specifications", start: 50, end: 65, engagement: "skipped", color: "bg-gray-300" },
    { name: "Reviews", start: 65, end: 80, engagement: "medium", color: "bg-amber-400" },
    { name: "Related products", start: 80, end: 100, engagement: "none", color: "bg-gray-200" },
  ];

  const scrollPosition = progress;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-mono text-gray-400">ENGAGEMENT DEPTH ANALYSIS</span>
        <span className="text-[10px] font-mono text-gray-500">Page scroll: {scrollPosition}%</span>
      </div>
      <div className="p-4">
        <div className="flex gap-4">
          <div className="flex-1 space-y-1.5">
            {sections.map((section, i) => {
              const isActive = scrollPosition >= section.start && scrollPosition < section.end;
              return (
                <div key={i} className={`relative rounded-lg p-3 transition-all duration-300 ${isActive ? 'ring-2 ring-gray-900 bg-gray-50' : ''}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-gray-700">{section.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                      section.engagement === 'high' ? 'bg-emerald-100 text-emerald-700' :
                      section.engagement === 'medium' ? 'bg-amber-100 text-amber-700' :
                      section.engagement === 'skipped' ? 'bg-gray-100 text-gray-500' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {section.engagement}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${section.color}`} style={{ width: `${section.engagement === 'high' ? 90 : section.engagement === 'medium' ? 50 : section.engagement === 'skipped' ? 10 : 0}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w-4 flex-shrink-0 relative">
            <div className="absolute inset-0 bg-gray-100 rounded-full" />
            <div
              className="absolute left-0 right-0 h-6 bg-gray-900 rounded-full transition-all duration-200"
              style={{ top: `${scrollPosition}%`, transform: 'translateY(-50%)' }}
            />
          </div>
        </div>
        <div className="mt-3 bg-gray-900 rounded-lg p-3">
          <p className="text-sm text-gray-300">
            <span className="font-semibold text-white">Grunt interpretation:</span> They skipped your product description entirely but spent time on reviews. Your copy isn't working — but social proof is. Lead with customer stories, not feature lists.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WhatWeSee() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-10 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">The Technology</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
            What we see
            <span className="block text-gray-400 italic mt-1">that others can't.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed mb-6">
            Every visitor tells you exactly why they didn't buy. Not with words — with behavior. 
            Grunt reads five invisible signals that analytics tools were never built to detect.
          </p>
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full">
            <Shield className="w-4 h-4" />
            <span>Patent-pending behavioral intelligence technology</span>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-3xl mx-auto space-y-20">

          <div>
            <SignalHeader number="01" title="Cursor Drift Analysis" subtitle="We track exactly where the cursor goes — and more importantly, where it almost goes." />
            <p className="text-gray-600 mb-6 leading-relaxed">
              When a cursor drifts toward your "Add to Cart" button and then pulls back, that's not random movement. That's a person who wanted to buy and something stopped them. Analytics tools see a bounce. We see an almost-customer — and we can tell you what held them back.
            </p>
            <CursorDriftDemo />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <p className="text-xs text-gray-500 mb-1">What analytics says</p>
                <p className="text-sm font-medium text-gray-900">"Visitor bounced"</p>
              </div>
              <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4">
                <p className="text-xs text-emerald-600 mb-1">What Grunt sees</p>
                <p className="text-sm font-medium text-gray-900">"Visitor reached 82% purchase intent, then encountered friction at the CTA"</p>
              </div>
            </div>
          </div>

          <div>
            <SignalHeader number="02" title="Scroll Velocity Patterns" subtitle="The speed and direction of scrolling reveals what a visitor is actually thinking." />
            <p className="text-gray-600 mb-6 leading-relaxed">
              Fast scrolling means scanning. Slow scrolling means reading. Scrolling back up to a section they already passed? That's re-evaluation — they're weighing a decision. When someone scrolls between your price and your features four times, they're not confused. They're unconvinced.
            </p>
            <ScrollVelocityDemo />
          </div>

          <div>
            <SignalHeader number="03" title="Exit Trajectory Prediction" subtitle="We detect when a visitor is about to leave — before they actually do." />
            <p className="text-gray-600 mb-6 leading-relaxed">
              The cursor doesn't lie. When it accelerates toward the browser's back button or address bar, the visitor has made their decision. But there's a 400-millisecond window between "I'm leaving" and actually leaving. Grunt detects this trajectory in real time — giving you one last chance to change the outcome.
            </p>
            <ExitSignalDemo />
            <div className="mt-4 bg-gray-900 rounded-xl p-4">
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-white">Why this matters:</span> Traditional exit-intent popups fire too late and feel intrusive. Grunt's trajectory prediction triggers interventions that feel helpful, not desperate — because they're based on what the visitor actually struggled with, not just the fact that they're leaving.
              </p>
            </div>
          </div>

          <div>
            <SignalHeader number="04" title="Hover Duration Mapping" subtitle="How long someone hovers on an element tells you exactly how they feel about it." />
            <p className="text-gray-600 mb-6 leading-relaxed">
              A 0.3-second hover on your product title means they read it and moved on. A 6-second hover on your shipping info means they have a concern. An 8-second hover on your return policy means they want to buy but they're scared. Every hesitation is a signal — and we measure them all.
            </p>
            <HoverHesitationDemo />
          </div>

          <div>
            <SignalHeader number="05" title="Engagement Depth Scoring" subtitle="Not all page views are created equal. We measure how deeply someone actually engaged." />
            <p className="text-gray-600 mb-6 leading-relaxed">
              Two visitors can both "view" your product page. One scrolled through in 3 seconds. The other spent 45 seconds reading reviews, hovering on size guides, and comparing colors. They're not the same visitor — but your analytics treats them identically. Grunt scores every visit by actual engagement, revealing which parts of your page work and which get ignored.
            </p>
            <EngagementDepthDemo />
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 md:p-10">
            <div className="text-center">
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">The bottom line</p>
              <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-white mb-4">
                Every lost sale leaves a trail.
                <span className="block text-emerald-400 mt-1">We follow it.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                These five signals combine to paint a picture that no analytics dashboard, heatmap, or session recording can show you. This is what your visitors are really doing — and it's been invisible until now.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                  className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-10 font-semibold"
                >
                  Try FREE
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => window.location.href = '/how-it-works'}
                  className="border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 rounded-full px-8"
                >
                  See it in action
                </Button>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-gray-500 text-sm">
                <Shield className="w-4 h-4" />
                <span>Patent-pending technology</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}