import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, FlaskConical, Brain, Fingerprint } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function ResearchCallout({ stat, label, source }: { stat: string; label: string; source: string }) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
      <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat}</p>
      <p className="text-sm text-gray-600 mb-1.5">{label}</p>
      <p className="text-[10px] text-gray-400 font-mono">{source}</p>
    </div>
  );
}

function SignalHeader({ number, title, subtitle, classification }: { number: string; title: string; subtitle: string; classification: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">Signal {number}</span>
        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">{classification}</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 leading-relaxed">{subtitle}</p>
    </div>
  );
}

function TheScienceBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-900 rounded-xl p-4 mt-4">
      <div className="flex items-center gap-2 mb-2">
        <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">The Science</span>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed">{children}</p>
    </div>
  );
}

function InvisibleVsVisible({ invisible, visible }: { invisible: string; visible: string }) {
  return (
    <div className="grid md:grid-cols-2 gap-3 mt-4">
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-[10px]">👁️</span>
          </div>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">What you see</p>
        </div>
        <p className="text-sm text-gray-500 italic">"{invisible}"</p>
      </div>
      <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
            <Brain className="w-3 h-3 text-emerald-600" />
          </div>
          <p className="text-[10px] font-mono text-emerald-600 uppercase tracking-widest">What Grunt decodes</p>
        </div>
        <p className="text-sm text-gray-900 font-medium">"{visible}"</p>
      </div>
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
    { x: 20, y: 70, label: "Browsing content", intent: 12 },
    { x: 45, y: 50, label: "Attention locked", intent: 47 },
    { x: 72, y: 38, label: "Approaching CTA", intent: 82 },
    { x: 68, y: 42, label: "Micro-retreat detected", intent: 61 },
    { x: 30, y: 75, label: "Disengaged — lost", intent: 8 },
  ];

  const pos = positions[phase];

  return (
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
            <linearGradient id="pathGradV2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d1d5db" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            d="M 60 200 Q 120 170 180 140 Q 230 110 280 95 Q 270 105 120 210"
            fill="none"
            stroke="url(#pathGradV2)"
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

        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${phase >= 3 ? 'bg-red-500 animate-pulse' : phase >= 1 ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                <span className="text-[11px] font-semibold text-gray-700">
                  Purchase Intent Score
                </span>
              </div>
              <span className={`text-sm font-bold font-mono ${pos.intent > 60 ? 'text-emerald-600' : pos.intent > 30 ? 'text-amber-600' : 'text-red-600'}`}>
                {pos.intent}%
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-[1500ms] ${pos.intent > 60 ? 'bg-emerald-400' : pos.intent > 30 ? 'bg-amber-400' : 'bg-red-400'}`}
                style={{ width: `${pos.intent}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[9px] text-gray-400 font-mono">0% — browsing</span>
              <span className="text-[9px] text-gray-400 font-mono">100% — ready to buy</span>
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
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">KINETIC SCROLL ANALYSIS</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">px/ms velocity tracking</span>
        </div>
        <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Cognitive friction detected</span>
      </div>
      <div className="p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <svg viewBox="0 0 400 100" className="w-full h-40" preserveAspectRatio="none">
              <rect x="60" y="0" width="100" height="100" fill="#fef3c7" opacity="0.4" rx="4" />
              <text x="110" y="10" fontSize="5" fill="#d97706" textAnchor="middle" fontFamily="monospace">PRICE-VALUE LOOP</text>
              <rect x="200" y="0" width="70" height="100" fill="#fee2e2" opacity="0.4" rx="4" />
              <text x="235" y="10" fontSize="5" fill="#dc2626" textAnchor="middle" fontFamily="monospace">ANXIETY ZONE</text>
              <rect x="310" y="0" width="60" height="100" fill="#ecfdf5" opacity="0.4" rx="4" />
              <text x="340" y="10" fontSize="5" fill="#059669" textAnchor="middle" fontFamily="monospace">REVIEW SCAN</text>
              <path d={pathD} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              {points.filter((_, i) => i % 5 === 0).map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#f59e0b" opacity="0.7" />
              ))}
            </svg>
          </div>
          <div className="w-36 flex-shrink-0 space-y-2">
            <div className="bg-amber-50 rounded-lg p-2.5 border border-amber-100">
              <p className="text-[10px] text-gray-500">Direction reversals</p>
              <p className="text-lg font-bold text-amber-600">14</p>
              <p className="text-[9px] text-amber-500 font-mono">avg: 2.3 for buyers</p>
            </div>
            <div className="bg-red-50 rounded-lg p-2.5 border border-red-100">
              <p className="text-[10px] text-gray-500">Section re-reads</p>
              <p className="text-lg font-bold text-red-600">4</p>
              <p className="text-[9px] text-red-500 font-mono">price ↔ features</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
              <p className="text-[10px] text-gray-500">Scroll entropy</p>
              <p className="text-lg font-bold text-gray-700">0.87</p>
              <p className="text-[9px] text-gray-400 font-mono">threshold: 0.40</p>
            </div>
          </div>
        </div>
        <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
          <p className="text-sm text-amber-900">
            <span className="font-bold">Diagnosis:</span> This visitor scrolled between your pricing and your feature list 4 times in 18 seconds. That's not browsing. That's a mental cost-benefit analysis happening in real time — and your page is losing the argument.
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
    { cursorY: 60, speed: "142", velocity: "Normal", zone: "Content area", alert: false, angle: "—" },
    { cursorY: 30, speed: "380", velocity: "Accelerating", zone: "Header region", alert: false, angle: "342°" },
    { cursorY: 8, speed: "610", velocity: "Critical", zone: "Browser chrome", alert: true, angle: "355°" },
    { cursorY: 2, speed: "890+", velocity: "Terminal", zone: "Exit boundary", alert: true, angle: "359°" },
  ];

  const stage = stages[phase];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">TRAJECTORY PREDICTION ENGINE</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">400ms lookahead</span>
        </div>
        {stage.alert && (
          <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full animate-pulse">INTERCEPT WINDOW OPEN</span>
        )}
      </div>
      <div className="relative h-64">
        <div className="absolute top-0 left-0 right-0 h-8 bg-gray-100 border-b border-gray-200 flex items-center px-3">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-300" />
            <div className="w-2 h-2 rounded-full bg-yellow-300" />
            <div className="w-2 h-2 rounded-full bg-green-300" />
          </div>
          <div className="flex-1 bg-white rounded text-[9px] text-gray-400 px-2 py-0.5 text-center mx-3">mystore.com/products/premium-headphones</div>
        </div>

        <div className={`absolute left-0 right-0 transition-all duration-500 ${phase >= 2 ? 'bg-gradient-to-b from-red-100/60 to-transparent' : ''}`} style={{ top: 0, height: '40px' }}>
          {phase >= 2 && (
            <div className="absolute right-2 top-1.5 text-[8px] font-mono text-red-500 animate-pulse">EXIT TRAJECTORY CONFIRMED</div>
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
          <div className={`rounded-xl p-3 border transition-colors duration-500 ${phase >= 2 ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <p className="text-[9px] text-gray-500">Speed (px/s)</p>
                <p className={`text-xs font-bold font-mono ${phase >= 2 ? 'text-red-600' : 'text-gray-700'}`}>{stage.speed}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500">Velocity</p>
                <p className={`text-xs font-bold ${phase >= 2 ? 'text-red-600' : 'text-gray-700'}`}>{stage.velocity}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500">Angle</p>
                <p className={`text-xs font-bold font-mono ${phase >= 2 ? 'text-red-600' : 'text-gray-700'}`}>{stage.angle}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500">Response</p>
                <p className={`text-xs font-bold ${phase >= 3 ? 'text-red-600 animate-pulse' : phase >= 2 ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {phase >= 3 ? 'DEPLOY FIX' : phase >= 2 ? 'Staging offer' : 'Monitoring'}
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
      setActiveZone(z => (z + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const zones = [
    { label: "Product title", time: "0.3s", meaning: "Processed", classification: "Normal read", color: "bg-gray-100", ring: "ring-gray-300", severity: "low" },
    { label: "Price", time: "1.8s", meaning: "Evaluating", classification: "Price processing", color: "bg-amber-50", ring: "ring-amber-300", severity: "medium" },
    { label: "Shipping cost", time: "5.7s", meaning: "Sticker shock", classification: "Friction point", color: "bg-red-50", ring: "ring-red-300", severity: "high" },
    { label: "Return policy", time: "8.2s", meaning: "Risk assessment", classification: "Purchase anxiety", color: "bg-red-100", ring: "ring-red-400", severity: "critical" },
    { label: "Trust badges", time: "4.1s", meaning: "Seeking reassurance", classification: "Validation need", color: "bg-amber-100", ring: "ring-amber-400", severity: "high" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">TEMPORAL ATTENTION MAP</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">dwell-time analysis</span>
        </div>
        <span className="text-[10px] font-mono text-gray-500">concern threshold: 3.0s</span>
      </div>
      <div className="p-4">
        <div className="space-y-2 mb-4">
          {zones.map((zone, i) => {
            const isActive = i === activeZone;
            const width = Math.min(parseFloat(zone.time) * 10, 100);
            return (
              <div
                key={i}
                className={`relative rounded-xl p-3 border-2 transition-all duration-500 ${isActive ? `${zone.color} ${zone.ring} ring-2` : 'bg-gray-50/50 border-transparent'}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">{zone.label}</span>
                    {isActive && (
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        zone.severity === 'critical' ? 'bg-red-100 text-red-700' :
                        zone.severity === 'high' ? 'bg-amber-100 text-amber-700' :
                        zone.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {zone.classification}
                      </span>
                    )}
                  </div>
                  <span className={`text-xs font-mono flex-shrink-0 ${isActive && parseFloat(zone.time) > 3 ? 'text-red-600 font-bold' : 'text-gray-400'}`}>
                    {zone.time}
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      parseFloat(zone.time) > 5 ? 'bg-red-400' :
                      parseFloat(zone.time) > 3 ? 'bg-amber-400' :
                      parseFloat(zone.time) > 1 ? 'bg-yellow-300' :
                      'bg-gray-300'
                    }`}
                    style={{ width: isActive ? `${width}%` : `${width * 0.6}%`, opacity: isActive ? 1 : 0.4 }}
                  />
                </div>
                {isActive && (
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-[10px] font-semibold ${parseFloat(zone.time) > 3 ? 'text-red-600' : 'text-gray-500'}`}>
                      {zone.meaning}
                    </span>
                    {parseFloat(zone.time) > 3 && (
                      <span className="text-[9px] text-red-500 font-mono">⚠ above threshold</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-900">
            <span className="font-bold">Behavioral decode:</span> This visitor spent 18.1 total seconds in friction zones. They hovered on "Return Policy" for 8.2 seconds — that's not reading. That's fear. They want to buy, but they're calculating the cost of being wrong. A 30-day money-back guarantee placed next to the CTA would convert this visitor.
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
    { name: "Hero / headline", start: 0, end: 15, engagement: 92, color: "bg-emerald-400", label: "Locked in" },
    { name: "Product images", start: 15, end: 28, engagement: 88, color: "bg-emerald-400", label: "High attention" },
    { name: "Product description", start: 28, end: 45, engagement: 11, color: "bg-red-300", label: "Skipped" },
    { name: "Specs / details", start: 45, end: 60, engagement: 8, color: "bg-red-300", label: "Ignored" },
    { name: "Customer reviews", start: 60, end: 78, engagement: 64, color: "bg-amber-400", label: "Scanning" },
    { name: "Related products", start: 78, end: 90, engagement: 3, color: "bg-gray-200", label: "No interest" },
    { name: "Footer", start: 90, end: 100, engagement: 0, color: "bg-gray-100", label: "—" },
  ];

  const scrollPosition = progress;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">CONTENT ENGAGEMENT TOPOLOGY</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">attention-weighted scoring</span>
        </div>
        <span className="text-[10px] font-mono text-gray-500">scroll: {scrollPosition}%</span>
      </div>
      <div className="p-4">
        <div className="flex gap-4">
          <div className="flex-1 space-y-1">
            {sections.map((section, i) => {
              const isActive = scrollPosition >= section.start && scrollPosition < section.end;
              return (
                <div key={i} className={`relative rounded-lg p-2.5 transition-all duration-300 ${isActive ? 'ring-2 ring-gray-900 bg-gray-50' : ''}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{section.name}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-mono ${
                        section.engagement > 70 ? 'text-emerald-600' :
                        section.engagement > 30 ? 'text-amber-600' :
                        section.engagement > 5 ? 'text-red-500' :
                        'text-gray-400'
                      }`}>
                        {section.label}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 w-8 text-right">{section.engagement}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${section.color} transition-all duration-500`} style={{ width: `${section.engagement}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w-3.5 flex-shrink-0 relative">
            <div className="absolute inset-0 bg-gray-100 rounded-full" />
            <div
              className="absolute left-0 right-0 h-5 bg-gray-900 rounded-full transition-all duration-200"
              style={{ top: `${scrollPosition}%`, transform: 'translateY(-50%)' }}
            />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="bg-emerald-50 rounded-lg p-2.5 text-center border border-emerald-100">
            <p className="text-[9px] text-gray-500">High engagement</p>
            <p className="text-sm font-bold text-emerald-600">Hero + Images</p>
          </div>
          <div className="bg-red-50 rounded-lg p-2.5 text-center border border-red-100">
            <p className="text-[9px] text-gray-500">Dead zones</p>
            <p className="text-sm font-bold text-red-600">Description + Specs</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-2.5 text-center border border-amber-100">
            <p className="text-[9px] text-gray-500">Decision zone</p>
            <p className="text-sm font-bold text-amber-600">Reviews</p>
          </div>
        </div>
        <div className="mt-3 bg-gray-900 rounded-xl p-3">
          <p className="text-sm text-gray-300">
            <span className="font-semibold text-white">Verdict:</span> 92% attention on your hero, 8% on your product description. Your images are selling. Your copy is dead weight. Grunt's recommendation: replace feature-list copy with customer testimonials and outcome-driven language. Predicted lift: +22% add-to-cart.
          </p>
        </div>
      </div>
    </div>
  );
}

function ClickHesitationDemo() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 6);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  const events = [
    { action: "Cursor enters CTA zone", time: "0.00s", pressure: 0, state: "Approaching" },
    { action: "Cursor slows — enters hover", time: "0.30s", pressure: 20, state: "Considering" },
    { action: "Micro-movement: 3px left drift", time: "0.85s", pressure: 45, state: "Doubt forming" },
    { action: "Cursor freezes — 1.4s dwell", time: "1.40s", pressure: 70, state: "Decision conflict" },
    { action: "Cursor retreats 22px south", time: "2.10s", pressure: 35, state: "Backing off" },
    { action: "Cursor exits CTA zone entirely", time: "2.80s", pressure: 5, state: "Abandoned" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">CLICK HESITATION FORENSICS</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">sub-second resolution</span>
        </div>
        <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Abandoned click detected</span>
      </div>
      <div className="p-4">
        <div className="relative">
          <div className="flex items-center justify-center mb-4">
            <div className={`relative px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-500 ${phase <= 3 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-emerald-600/60 text-white/80'}`}>
              Add to Cart — $299
              {phase >= 1 && phase <= 4 && (
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white transition-colors duration-500 ${phase <= 2 ? 'bg-amber-400' : phase === 3 ? 'bg-red-400 animate-pulse' : 'bg-gray-400'}`} />
              )}
            </div>
          </div>
          <div className="space-y-1">
            {events.map((event, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-500 ${i === phase ? 'bg-gray-900 text-white' : i < phase ? 'bg-gray-50 text-gray-400' : 'bg-gray-50/50 text-gray-300'}`}
              >
                <span className="text-[10px] font-mono w-12 flex-shrink-0">{event.time}</span>
                <span className="text-xs flex-1">{event.action}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${event.pressure > 50 ? 'bg-red-400' : event.pressure > 20 ? 'bg-amber-400' : 'bg-gray-300'}`}
                      style={{ width: `${i <= phase ? event.pressure : 0}%` }}
                    />
                  </div>
                  <span className={`text-[9px] font-mono w-20 text-right ${i === phase ? 'text-emerald-400' : ''}`}>{i <= phase ? event.state : ''}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-900">
            <span className="font-bold">Micro-analysis:</span> The cursor entered the CTA zone with purchase intent, slowed to a hover (considering), then exhibited a 3px lateral drift — the motor cortex equivalent of a flinch. After a 1.4-second freeze (decision conflict), it retreated. Total time in CTA zone: 2.8 seconds. This visitor wanted to click but couldn't commit.
          </p>
        </div>
      </div>
    </div>
  );
}

function TabSwitchDemo() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab(t => (t + 1) % 8);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const timeline = [
    { tab: "Your store", duration: "12s", action: "Viewing product", color: "bg-emerald-400" },
    { tab: "Competitor A", duration: "8s", action: "Checking price", color: "bg-red-400" },
    { tab: "Your store", duration: "4s", action: "Re-reading specs", color: "bg-emerald-400" },
    { tab: "Competitor B", duration: "15s", action: "Reading reviews", color: "bg-red-400" },
    { tab: "Your store", duration: "3s", action: "Hovering on price", color: "bg-emerald-400" },
    { tab: "Google", duration: "6s", action: "'[product] reviews reddit'", color: "bg-amber-400" },
    { tab: "Your store", duration: "2s", action: "Final glance", color: "bg-emerald-400" },
    { tab: "Competitor A", duration: "—", action: "Purchased there", color: "bg-red-500" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">FOCUS FRAGMENTATION TRACKER</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">cross-tab attention model</span>
        </div>
        <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Comparison shopping detected</span>
      </div>
      <div className="p-4">
        <div className="space-y-1 mb-4">
          {timeline.map((entry, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-500 ${i === activeTab ? 'ring-2 ring-gray-900 bg-gray-50 scale-[1.01]' : i < activeTab ? 'bg-gray-50/80' : 'bg-gray-50/30'}`}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${i <= activeTab ? entry.color : 'bg-gray-200'}`} />
              <span className={`text-xs font-medium w-24 flex-shrink-0 ${i === activeTab ? 'text-gray-900' : 'text-gray-500'}`}>{entry.tab}</span>
              <span className="text-[10px] font-mono text-gray-400 w-10 flex-shrink-0">{entry.duration}</span>
              <span className={`text-xs flex-1 ${i === activeTab ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>{entry.action}</span>
              {i === activeTab && entry.tab === "Competitor A" && i === 7 && (
                <span className="text-[9px] font-mono text-red-600 bg-red-50 px-1.5 py-0.5 rounded">LOST SALE</span>
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-emerald-50 rounded-lg p-2.5 text-center border border-emerald-100">
            <p className="text-[9px] text-gray-500">Time on your store</p>
            <p className="text-sm font-bold text-emerald-600">21s</p>
          </div>
          <div className="bg-red-50 rounded-lg p-2.5 text-center border border-red-100">
            <p className="text-[9px] text-gray-500">Time on competitors</p>
            <p className="text-sm font-bold text-red-600">29s</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-2.5 text-center border border-amber-100">
            <p className="text-[9px] text-gray-500">Tab switches</p>
            <p className="text-sm font-bold text-amber-600">7</p>
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-900">
            <span className="font-bold">Diagnosis:</span> This visitor spent more time on competitor pages than yours. Each return visit to your store was shorter than the last — a decay pattern that indicates you're losing the comparison. They searched for third-party validation on Reddit, didn't find enough, and purchased from a competitor with more social proof.
          </p>
        </div>
      </div>
    </div>
  );
}

function FormFrictionDemo() {
  const [activeField, setActiveField] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveField(f => (f + 1) % 6);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const fields = [
    { name: "Email", time: "2.1s", corrections: 0, status: "completed", friction: "low" },
    { name: "Full Name", time: "1.8s", corrections: 0, status: "completed", friction: "low" },
    { name: "Phone Number", time: "0.0s", corrections: 0, status: "skipped", friction: "blocker" },
    { name: "Shipping Address", time: "14.3s", corrections: 3, status: "struggled", friction: "high" },
    { name: "Card Number", time: "8.7s", corrections: 1, status: "completed", friction: "medium" },
    { name: "Submit Order", time: "—", corrections: 0, status: "abandoned", friction: "terminal" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">FORM INTERACTION FORENSICS</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">field-level analysis</span>
        </div>
        <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Checkout abandoned at field 3</span>
      </div>
      <div className="p-4">
        <div className="space-y-1.5 mb-4">
          {fields.map((field, i) => {
            const isActive = i === activeField;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border-2 transition-all duration-500 ${
                  isActive ? (
                    field.friction === 'blocker' || field.friction === 'terminal' ? 'border-red-200 bg-red-50' :
                    field.friction === 'high' ? 'border-amber-200 bg-amber-50' :
                    'border-gray-200 bg-gray-50'
                  ) : 'border-transparent bg-gray-50/50'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold ${
                  field.status === 'completed' ? 'bg-emerald-100 text-emerald-600' :
                  field.status === 'skipped' ? 'bg-red-100 text-red-600' :
                  field.status === 'struggled' ? 'bg-amber-100 text-amber-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {field.status === 'completed' ? '✓' : field.status === 'skipped' ? '⊘' : field.status === 'struggled' ? '!' : '✕'}
                </div>
                <span className={`text-sm font-medium flex-1 ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>{field.name}</span>
                <span className="text-[10px] font-mono text-gray-400 w-12">{field.time}</span>
                {field.corrections > 0 && (
                  <span className="text-[9px] font-mono text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">{field.corrections} corrections</span>
                )}
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                  field.friction === 'low' ? 'text-emerald-600 bg-emerald-50' :
                  field.friction === 'medium' ? 'text-amber-600 bg-amber-50' :
                  field.friction === 'high' ? 'text-amber-700 bg-amber-100' :
                  'text-red-600 bg-red-100'
                }`}>
                  {field.friction}
                </span>
              </div>
            );
          })}
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-900">
            <span className="font-bold">Field-by-field verdict:</span> This visitor breezed through email and name, then hit "Phone Number" — and stopped cold. They never typed a single character. The field wasn't optional, and they weren't willing to give it. They skipped to address (struggled with autocomplete for 14 seconds), entered their card, but abandoned before submitting. The phone field killed this sale.
          </p>
        </div>
      </div>
    </div>
  );
}

function RageClickDemo() {
  const [clickCount, setClickCount] = useState(0);
  const [showingRage, setShowingRage] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setClickCount(c => {
        if (c >= 6) {
          setShowingRage(true);
          setTimeout(() => setShowingRage(false), 3000);
          return 0;
        }
        return c + 1;
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const rageZones = [
    { element: "Size selector dropdown", clicks: 7, interval: "0.3s avg", frustration: 94, issue: "Dropdown unresponsive on mobile" },
    { element: "Image zoom button", clicks: 5, interval: "0.4s avg", frustration: 78, issue: "Touch target too small (18px)" },
    { element: "Color variant swatches", clicks: 4, interval: "0.5s avg", frustration: 65, issue: "No visual feedback on selection" },
    { element: "'Apply coupon' button", clicks: 9, interval: "0.2s avg", frustration: 98, issue: "Button disabled without error message" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">FRUSTRATION EVENT DETECTOR</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">rage-click & dead-click analysis</span>
        </div>
        {showingRage && (
          <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-full animate-pulse">RAGE EVENT</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <div className={`bg-gray-200 text-gray-600 text-xs font-medium px-6 py-2.5 rounded-lg transition-all duration-200 ${showingRage ? 'ring-4 ring-red-300 bg-red-100' : ''}`}>
              Select Size ▾
            </div>
            {Array.from({ length: Math.min(clickCount, 6) }).map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-red-400 opacity-40 animate-ping"
                style={{
                  left: `${40 + (i % 3) * 8 - 4}%`,
                  top: `${30 + Math.floor(i / 3) * 20}%`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '1s',
                }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-1.5 mb-4">
          {rageZones.map((zone, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                zone.frustration > 90 ? 'bg-red-100 text-red-700' :
                zone.frustration > 70 ? 'bg-amber-100 text-amber-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {zone.clicks}×
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-medium text-gray-900">{zone.element}</span>
                  <span className="text-[9px] font-mono text-gray-400">{zone.interval}</span>
                </div>
                <p className="text-xs text-gray-500">{zone.issue}</p>
              </div>
              <div className="flex-shrink-0 w-16">
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${zone.frustration > 90 ? 'bg-red-500' : zone.frustration > 70 ? 'bg-amber-500' : 'bg-yellow-500'}`} style={{ width: `${zone.frustration}%` }} />
                </div>
                <p className="text-[9px] font-mono text-gray-400 text-right mt-0.5">{zone.frustration}%</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-900">
            <span className="font-bold">Frustration index:</span> 4 rage-click hotspots detected this week. The size selector alone caused 340 frustration events across 89 unique visitors. At a 94% frustration score with an average of 7 clicks per attempt, this single UI element is responsible for an estimated $12,400/month in lost revenue.
          </p>
        </div>
      </div>
    </div>
  );
}

function DeviceContextDemo() {
  const [activeDevice, setActiveDevice] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDevice(d => (d + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const devices = [
    {
      type: "Mobile (iPhone 14)",
      viewport: "390 × 844",
      convRate: "1.2%",
      avgScroll: "68%",
      topIssue: "CTA below fold — requires 2.3 scrolls to reach",
      touchAccuracy: "67%",
      orientation: "Portrait",
      connection: "4G — 1.8s load",
      color: "border-red-200 bg-red-50",
      severity: "Critical",
    },
    {
      type: "Tablet (iPad Air)",
      viewport: "820 × 1180",
      convRate: "2.8%",
      avgScroll: "54%",
      topIssue: "Product images cropped — 40% of detail lost",
      touchAccuracy: "82%",
      orientation: "Mixed",
      connection: "WiFi — 0.6s load",
      color: "border-amber-200 bg-amber-50",
      severity: "Moderate",
    },
    {
      type: "Desktop (1920×1080)",
      viewport: "1920 × 1080",
      convRate: "4.1%",
      avgScroll: "41%",
      topIssue: "Whitespace creates visual disconnect below hero",
      touchAccuracy: "N/A",
      orientation: "Landscape",
      connection: "Fiber — 0.3s load",
      color: "border-emerald-200 bg-emerald-50",
      severity: "Low",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">DEVICE-CONTEXT BEHAVIORAL LAYER</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">cross-device intent mapping</span>
        </div>
        <span className="text-[10px] font-mono text-gray-500">3 device classes analyzed</span>
      </div>
      <div className="p-4">
        <div className="space-y-2 mb-4">
          {devices.map((device, i) => {
            const isActive = i === activeDevice;
            return (
              <div
                key={i}
                className={`rounded-xl p-4 border-2 transition-all duration-500 ${isActive ? device.color : 'border-transparent bg-gray-50/50'}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-bold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>{device.type}</span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    device.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                    device.severity === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>{device.severity}</span>
                </div>
                {isActive && (
                  <div className="space-y-2 mt-2">
                    <div className="grid grid-cols-4 gap-2">
                      <div className="bg-white/60 rounded-lg p-2 text-center">
                        <p className="text-[9px] text-gray-500">Conv. rate</p>
                        <p className={`text-sm font-bold ${parseFloat(device.convRate) < 2 ? 'text-red-600' : parseFloat(device.convRate) < 3.5 ? 'text-amber-600' : 'text-emerald-600'}`}>{device.convRate}</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2 text-center">
                        <p className="text-[9px] text-gray-500">Viewport</p>
                        <p className="text-[10px] font-mono font-bold text-gray-700">{device.viewport}</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2 text-center">
                        <p className="text-[9px] text-gray-500">Touch accuracy</p>
                        <p className={`text-sm font-bold ${device.touchAccuracy !== 'N/A' && parseInt(device.touchAccuracy) < 75 ? 'text-red-600' : 'text-gray-700'}`}>{device.touchAccuracy}</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2 text-center">
                        <p className="text-[9px] text-gray-500">Load</p>
                        <p className="text-[10px] font-mono font-bold text-gray-700">{device.connection}</p>
                      </div>
                    </div>
                    <div className="bg-white/60 rounded-lg p-2">
                      <p className="text-[9px] font-mono text-gray-400 uppercase mb-0.5">Top behavioral issue</p>
                      <p className="text-sm text-gray-900 font-medium">{device.topIssue}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <p className="text-sm text-gray-300">
            <span className="font-semibold text-white">Cross-device insight:</span> Your mobile conversion rate is 3.4x lower than desktop — but mobile gets 72% of your traffic. The CTA is buried below the fold on iPhone screens, requiring 2.3 scrolls to reach. That single layout issue is costing you an estimated $34,000/month. Grunt auto-generates a mobile-optimized layout that surfaces the CTA within the first viewport.
          </p>
        </div>
      </div>
    </div>
  );
}

function FixStep({ number, label, status, detail }: { number: number; label: string; status: 'done' | 'active'; detail: string }) {
  return (
    <div className={`flex gap-3 p-3 rounded-xl ${status === 'active' ? 'bg-emerald-50 border border-emerald-200' : 'bg-gray-50'}`}>
      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${status === 'done' ? 'bg-emerald-100 text-emerald-600' : 'bg-emerald-500 text-white'}`}>
        {status === 'done' ? '✓' : number}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[10px] font-mono font-bold text-gray-500">{label}</span>
          {status === 'active' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
        </div>
        <p className={`text-sm ${status === 'active' ? 'text-emerald-800' : 'text-gray-600'}`}>{detail}</p>
      </div>
    </div>
  );
}

function MicroExpressionDemo() {
  const [activePattern, setActivePattern] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePattern(p => (p + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const patterns = [
    {
      name: "The Comparison Loop",
      behavior: "Opens product in new tab, switches back and forth 6+ times",
      meaning: "They're comparing you to a competitor. They haven't decided yet.",
      fix: "Surface your differentiators in a comparison table on the product page",
      frequency: "23% of high-intent visitors",
      color: "border-purple-200 bg-purple-50",
      textColor: "text-purple-700",
    },
    {
      name: "The Cart Abandoner",
      behavior: "Adds item, opens cart, hovers on total, removes item",
      meaning: "Total cost (including shipping/tax) exceeded their mental budget",
      fix: "Show estimated total earlier in the journey. Offer free shipping threshold.",
      frequency: "34% of cart interactions",
      color: "border-red-200 bg-red-50",
      textColor: "text-red-700",
    },
    {
      name: "The Social Seeker",
      behavior: "Scrolls directly to reviews, scrolls back up, scrolls to reviews again",
      meaning: "They're convinced by the product but need peer validation",
      fix: "Move top-rated review quote above the fold near the CTA",
      frequency: "41% of first-time visitors",
      color: "border-blue-200 bg-blue-50",
      textColor: "text-blue-700",
    },
    {
      name: "The Silent Calculator",
      behavior: "Hovers on price, scrolls to specs, back to price, opens size guide",
      meaning: "Running a mental ROI calculation: Is this worth it for me specifically?",
      fix: "Add 'cost per use' or 'price per day' framing near the price",
      frequency: "28% of premium product views",
      color: "border-amber-200 bg-amber-50",
      textColor: "text-amber-700",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">BEHAVIORAL PATTERN LIBRARY</span>
          <span className="text-[10px] font-mono text-gray-300">|</span>
          <span className="text-[10px] font-mono text-gray-400">continuously expanding</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">ML-classified</span>
      </div>
      <div className="p-4 space-y-2">
        {patterns.map((pattern, i) => {
          const isActive = i === activePattern;
          return (
            <div
              key={i}
              className={`rounded-xl p-4 border-2 transition-all duration-500 ${isActive ? pattern.color : 'border-transparent bg-gray-50/50'}`}
            >
              <div className="flex items-center justify-between mb-1">
                <h4 className={`text-sm font-bold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>{pattern.name}</h4>
                <span className={`text-[9px] font-mono ${isActive ? pattern.textColor : 'text-gray-400'}`}>{pattern.frequency}</span>
              </div>
              {isActive && (
                <div className="mt-2 space-y-2">
                  <div>
                    <p className="text-[10px] font-mono text-gray-400 uppercase mb-0.5">Observed behavior</p>
                    <p className="text-sm text-gray-700">{pattern.behavior}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-400 uppercase mb-0.5">Decoded meaning</p>
                    <p className="text-sm text-gray-900 font-medium">{pattern.meaning}</p>
                  </div>
                  <div className="bg-white/60 rounded-lg p-2 border border-gray-200">
                    <p className="text-[10px] font-mono text-emerald-600 uppercase mb-0.5">Grunt's fix</p>
                    <p className="text-sm text-gray-800">{pattern.fix}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function WhatWeSeeV2() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-6 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gray-900 text-gray-300 text-[11px] font-mono px-4 py-2 rounded-full mb-6 tracking-wider">
            <Fingerprint className="w-3.5 h-3.5 text-emerald-400" />
            BEHAVIORAL INTELLIGENCE — PATENT PENDING
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Your visitors are telling you
            <span className="block text-gray-400 italic mt-1">exactly why they don't buy.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-4">
            Not with words. Not with surveys. With the way they move, pause, hesitate, and leave. Every pixel of cursor movement is a sentence. Every scroll pattern is a paragraph. Every exit is a confession.
          </p>
          <p className="text-base text-gray-500 max-w-xl mx-auto leading-relaxed mb-8">
            Grunt is the only platform that reads this language fluently.
          </p>
        </div>
      </section>

      <section className="pb-6 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <ResearchCallout stat="67%" label="of purchase decisions happen in micro-moments invisible to analytics" source="Grunt behavioral dataset, 2024" />
            <ResearchCallout stat="400ms" label="the window between 'I'm leaving' and actually leaving" source="Cursor trajectory analysis" />
            <ResearchCallout stat="2.3x" label="higher conversion when fixes target behavioral signals vs. A/B guesses" source="Grunt platform data" />
          </div>
        </div>
      </section>

      <section className="py-6 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
            <h2 className="font-serif text-xl md:text-2xl text-gray-900 mb-3 text-center">The problem with every analytics tool you've ever used</h2>
            <p className="text-gray-600 leading-relaxed text-center max-w-xl mx-auto mb-6">
              They measure what happened. Grunt measures what almost happened — and that's where the money is.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">Traditional analytics</p>
                {[
                  "Page views, bounce rates, session duration",
                  "Heatmaps that show where people clicked",
                  "Session recordings you don't have time to watch",
                  "A/B tests that take weeks to reach significance",
                  "Reports that tell you WHAT but never WHY",
                ].map((item, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[10px] text-gray-400">—</span>
                    </div>
                    <span className="text-sm text-gray-500">{item}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-xs font-mono text-emerald-600 uppercase tracking-widest">Grunt behavioral intelligence</p>
                {[
                  "Purchase intent scores calculated in real time",
                  "Cursor trajectories that reveal decision moments",
                  "Automatic diagnosis — no watching required",
                  "AI-generated fixes deployed in under 60 seconds",
                  "Behavioral decoding that tells you WHY and fixes it",
                ].map((item, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[10px] text-emerald-600">✓</span>
                    </div>
                    <span className="text-sm text-gray-900 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Proprietary signals</p>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900">The invisible language of intent</h2>
          </div>

          <div className="space-y-24">

            <div>
              <SignalHeader number="01" title="Cursor Drift Analysis" subtitle="Every cursor movement is a window into the decision-making process happening in real time." classification="Motor intention signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                When your cursor moves toward a button, your motor cortex has already made a preliminary decision. The hand moves before the conscious mind fully commits. When that cursor drifts toward "Add to Cart" and then reverses course, we've just witnessed a decision being unmade.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt tracks cursor position at 60 frames per second, building a vector map of intention. We don't just know where the cursor went — we know its velocity, its acceleration, its angle of approach, and its moment of retreat. That retreat point is the exact pixel where your page failed to close the sale.
              </p>
              <CursorDriftDemo />
              <InvisibleVsVisible
                invisible="They looked at the page and left"
                visible="Cursor reached 82% proximity to CTA at 4.2px/ms velocity, decelerated at the price callout, reversed trajectory at 142° — indicating price-triggered hesitation with high base intent"
              />
              <TheScienceBox>
                Motor intention research shows that cursor trajectory predicts click decisions 300-500ms before the click occurs. By modeling the deceleration curve, Grunt calculates intent probability with 89% accuracy — turning invisible "almost-clicks" into actionable data.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="02" title="Scroll Velocity Mapping" subtitle="The physics of scrolling reveals the psychology of decision-making." classification="Cognitive load signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                Scrolling isn't just navigation. It's a real-time readout of cognitive state. When someone scrolls fast, they're scanning — looking for an anchor point that matches what they care about. When they slow down, they've found something worth their attention. When they reverse direction, they're re-evaluating.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt measures scroll velocity in pixels per millisecond and maps it against page sections. We calculate "scroll entropy" — how chaotic the pattern is. High entropy means the page isn't organized the way the visitor's brain expects. Low entropy means the content flows naturally. A visitor with 14 direction changes and entropy of 0.87 isn't confused — they're in active cognitive conflict about a purchase decision.
              </p>
              <ScrollVelocityDemo />
              <InvisibleVsVisible
                invisible="They spent 18 seconds on the page"
                visible="14 scroll direction reversals concentrated between price ($299) and feature section. Scroll entropy: 0.87 (2x normal). Diagnosis: value proposition failure — features aren't justifying the price point"
              />
              <TheScienceBox>
                Scroll entropy above 0.40 correlates with a 73% drop in conversion probability. The "price-feature loop" — where visitors oscillate between price and value content — is the single most common behavioral pattern preceding cart abandonment on premium products.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="03" title="Exit Trajectory Prediction" subtitle="We detect the decision to leave before the visitor knows they've made it." classification="Abandonment precursor signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                There's a moment — usually 400 milliseconds — between the subconscious decision to leave a page and the conscious action of clicking away. During this window, the cursor accelerates toward the browser's navigation controls. The angle tightens. The speed increases. The decision is made but not yet executed.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt's trajectory prediction engine monitors cursor angle, velocity, and acceleration in real time. When the vector points toward an exit zone at speeds above 600px/s with an upward angle exceeding 340°, we know — with 91% confidence — that the visitor is leaving. This gives us a 400-millisecond window to intervene with a contextual response based on what they actually struggled with, not a generic popup.
              </p>
              <ExitSignalDemo />
              <InvisibleVsVisible
                invisible="They left the page"
                visible="Exit trajectory confirmed: cursor velocity 890px/s at 359° angle toward browser back button. Decision trigger: shipping cost revealed at checkout. Time from trigger to exit: 1.2s. Intervention window: 400ms."
              />
              <TheScienceBox>
                Traditional exit-intent popups detect when the cursor leaves the viewport — by then, the decision was made 400ms ago. Grunt's trajectory prediction fires during the decision window, not after it. This means interventions feel timely rather than desperate, resulting in 3.1x higher engagement rates compared to standard exit popups.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="04" title="Temporal Attention Mapping" subtitle="Time is the most honest metric on the internet. People can't fake where they linger." classification="Emotional state signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                A hover isn't just a hover. It's a measurement of cognitive engagement at a specific location on your page. 0.3 seconds means the element was processed and dismissed. 1.5 seconds means it was read and considered. 6+ seconds means something is wrong.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                When someone hovers on your return policy for 8.2 seconds, they're not reading it slowly. They're running a risk calculation: "What happens if I don't like it? Can I return it? Will it be difficult? Is this worth the risk?" That single data point — 8.2 seconds of hover time — tells you more about why they didn't buy than an entire Google Analytics dashboard.
              </p>
              <HoverHesitationDemo />
              <InvisibleVsVisible
                invisible="They read the page"
                visible="Temporal attention distribution: 0.3s title (processed), 1.8s price (evaluated), 5.7s shipping (friction), 8.2s returns (anxiety), 4.1s trust badges (seeking validation). Emotional state: high purchase intent with unresolved risk anxiety."
              />
              <TheScienceBox>
                Dwell-time research in cognitive psychology shows that hover duration above 3 seconds on non-content elements (shipping, returns, guarantees) indicates active anxiety about the purchase. Our data shows that visitors who hover on return policies for 5+ seconds convert at 67% lower rates — unless the concern is addressed inline.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="05" title="Engagement Topology Analysis" subtitle="Not all page views are equal. We score each section of your page by how much real attention it received." classification="Content effectiveness signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                Two visitors can both "view" your product page and have completely different experiences. One scrolled through in 3 seconds. The other spent 45 seconds reading reviews, hovering on size guides, and comparing color options. Analytics treats these as identical visits. They are not.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt builds an engagement topology for every visit — a section-by-section map of attention, weighted by hover time, scroll velocity, and interaction density. We know that your hero section captures 92% attention, your product description captures 8%, and your reviews capture 64%. That tells us your images are selling but your copy is dead weight. That's not an insight you guess. That's a diagnosis you act on.
              </p>
              <EngagementDepthDemo />
              <InvisibleVsVisible
                invisible="They spent time on the page"
                visible="Engagement topology: Hero 92% | Images 88% | Description 11% (dead zone) | Specs 8% (dead zone) | Reviews 64% (decision point) | Related 3%. Recommendation: replace text-heavy description with visual storytelling and customer quotes. Predicted lift: +22%."
              />
              <TheScienceBox>
                Content sections with less than 15% engagement scores that appear before the CTA reduce conversion by an average of 18%. They create "cognitive drag" — the visitor's brain registers content it's not processing, which creates a subconscious sense of incomplete evaluation. Grunt identifies these dead zones and either restructures or removes them.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="06" title="Click Hesitation Forensics" subtitle="The 2.8 seconds between 'I want this' and 'never mind' — decoded at sub-second resolution." classification="Decision reversal signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                A click isn't binary. It's a process. The cursor approaches the button, decelerates, enters a hover state, and then — in the critical moment — either commits or retreats. Most tools register nothing if the click doesn't happen. Grunt registers everything.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We decompose the approach-to-click sequence into six micro-phases: approach velocity, entry angle, hover duration, micro-drift amplitude, freeze duration, and retreat vector. A 3-pixel lateral drift during hover? That's the motor cortex equivalent of a flinch — the hand started to move away before the conscious mind even registered doubt. A 1.4-second freeze means active decision conflict. This data is invisible to every other tool on the market.
              </p>
              <ClickHesitationDemo />
              <InvisibleVsVisible
                invisible="They didn't click the button"
                visible="Cursor entered CTA zone at 3.2px/ms, decelerated to hover at 0.30s, exhibited 3px lateral micro-drift at 0.85s (motor hesitation), froze for 1.4s (decision conflict), retreated at 1.8px/ms at 142° angle. Cause: price visible inside CTA but no value anchor nearby."
              />
              <TheScienceBox>
                Fitts' Law predicts that movement time to a target is a function of distance and target size. But it doesn't account for decision uncertainty. Grunt extends Fitts' Law with a hesitation coefficient — measuring the gap between predicted arrival time (based on initial velocity) and actual arrival time. A hesitation coefficient above 2.4 predicts click abandonment with 87% accuracy.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="07" title="Focus Fragmentation Analysis" subtitle="When your visitor opens competitor tabs, we know — and we know what they're comparing." classification="Competitive threat signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                Every time a visitor switches tabs, your page loses focus. Literally. The browser fires a visibility change event, and Grunt captures it. We measure how long they're gone, how many times they leave, and what happens to their behavior when they come back.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The pattern is unmistakable: visit your product page, leave for 8 seconds, come back and re-read a specific section, leave again for 15 seconds, come back and hover on the price. They're comparison shopping. Each return visit gets shorter — a decay curve that tells us you're losing the race. By the third tab switch, the probability of purchase has dropped by 74%. But if we know which section they re-read after each switch, we know exactly what differentiator to surface.
              </p>
              <TabSwitchDemo />
              <InvisibleVsVisible
                invisible="They spent 50 seconds on the page"
                visible="Focus fragmentation: 7 tab switches across 50s session. On-page time: 21s (42%). Return-visit decay: 12s → 4s → 3s → 2s. Re-read focus: price section (3x), reviews (1x). Competitor dwell: 29s total. Outcome: purchased from competitor with stronger review presence."
              />
              <TheScienceBox>
                Tab-switch frequency above 4 in a single session correlates with a 74% reduction in purchase probability. However, if the visitor re-reads a specific section after returning (rather than resuming where they left off), that section contains the competitive differentiator they're evaluating. Surfacing that content more prominently recovers 31% of comparison-shopping losses.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="08" title="Form Interaction Forensics" subtitle="Every form field is a potential exit. We know exactly which one kills the sale." classification="Conversion pipeline signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                Your checkout form isn't a single step — it's a sequence of micro-decisions. Each field asks the visitor for something: their name, their email, their phone number, their credit card. Each field is a moment where they can decide the trade-off isn't worth it.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt tracks every field interaction at the keystroke level. Time to complete. Number of corrections. Whether they tabbed past a field or actively skipped it. Whether they started typing and then deleted everything. A visitor who spends 14 seconds on the address field with 3 corrections is fighting your autocomplete. A visitor who never types a single character in the phone field has made a privacy decision — and your required field just lost you a customer.
              </p>
              <FormFrictionDemo />
              <InvisibleVsVisible
                invisible="They abandoned checkout"
                visible="Form completion map: Email (2.1s, clean) → Name (1.8s, clean) → Phone (0.0s, SKIPPED — field required, visitor refused) → Address (14.3s, 3 corrections — autocomplete conflict) → Card (8.7s, 1 correction). Abandonment trigger: required phone field. Making it optional would recover an estimated 23% of checkout abandons."
              />
              <TheScienceBox>
                Field-level abandonment analysis reveals that phone number fields cause 19% of all checkout abandonments when marked as required. The average time-to-abandon after encountering a required phone field is 0.0 seconds — visitors don't attempt it, they don't hover, they leave. This makes it the single highest-friction form element in e-commerce, and most stores don't even know it's a problem.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="09" title="Frustration Event Detection" subtitle="Rage clicks, dead clicks, and rapid-fire tapping — the behavioral signature of a broken experience." classification="UX failure signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                When a visitor clicks the same element 7 times in 2 seconds, they're not browsing. They're frustrated. The element didn't respond the way they expected, and they're trying to force it. This is a rage click — and it's one of the strongest predictors of abandonment in our behavioral library.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt classifies frustration events into three categories: rage clicks (rapid repeated clicks on a single element), dead clicks (clicks on non-interactive elements the visitor expected to be clickable), and ghost interactions (taps on mobile that don't register due to small touch targets). We map every frustration event to the specific UI element that caused it, calculate a frustration score based on click velocity and repetition, and estimate the revenue impact based on how many visitors encounter the same friction.
              </p>
              <RageClickDemo />
              <InvisibleVsVisible
                invisible="The page seems to work fine"
                visible="4 rage-click hotspots detected: Size selector (7 clicks, 94% frustration — dropdown unresponsive on mobile), Image zoom (5 clicks, 78% — touch target 18px, below 44px minimum), Color swatches (4 clicks, 65% — no selection feedback), Coupon button (9 clicks, 98% — disabled state with no error). Combined revenue impact: $12,400/month."
              />
              <TheScienceBox>
                Research in HCI shows that users who experience a rage click event are 4.7x more likely to abandon within the next 10 seconds. The critical threshold is 3 clicks within 1.5 seconds on the same element. Grunt not only detects these events but traces the causal chain: which UI element, what the expected behavior was, why it failed, and what the fix should be — all without a developer looking at the code.
              </TheScienceBox>
            </div>

            <div>
              <SignalHeader number="10" title="Device-Context Behavioral Layer" subtitle="The same visitor behaves completely differently on mobile vs. desktop. Same product, same intent, different friction." classification="Environmental context signal" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                A visitor on an iPhone 14 at 4G speed with a 390px viewport isn't having the same experience as someone on a widescreen desktop with fiber internet. The product page might look "responsive," but behavioral data tells a different story entirely.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Grunt overlays device context onto every behavioral signal. On mobile, your CTA is below the fold — requiring 2.3 scrolls to reach. Your product images lose 40% of their detail when cropped for portrait orientation. Touch accuracy on your size selector drops to 67%, causing rage clicks. Your conversion rate on mobile is 1.2% compared to 4.1% on desktop — that's not a design choice, that's a $34,000/month problem hiding in plain sight.
              </p>
              <DeviceContextDemo />
              <InvisibleVsVisible
                invisible="Mobile conversion is lower than desktop"
                visible="Device-stratified analysis: Mobile (72% traffic, 1.2% conv) — CTA buried 2.3 scrolls deep, 67% touch accuracy on interactive elements, 1.8s load time. Desktop (28% traffic, 4.1% conv) — minor whitespace issue only. Revenue gap: $34,000/month. Root cause: layout not behaviorally optimized for dominant device class."
              />
              <TheScienceBox>
                68% of e-commerce traffic is mobile, but mobile conversion rates average 1.8% vs. 3.9% on desktop. Traditional analytics attributes this to "mobile behavior" — as if lower conversion is inherent to the device. Grunt's device-context layer proves otherwise: the gap is caused by specific, fixable layout and interaction issues that only manifest on smaller viewports. When these are corrected, mobile conversion rates typically reach 85-95% of desktop levels.
              </TheScienceBox>
            </div>

          </div>
        </div>
      </section>

      <section className="py-10 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Pattern recognition</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3">Behavioral patterns we've classified</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Individual signals are powerful. Combinations of signals are diagnostic. Grunt continuously identifies and classifies behavioral patterns that predict specific conversion outcomes.
            </p>
          </div>
          <MicroExpressionDemo />
        </div>
      </section>

      <section className="py-10 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">What happens next</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3">Grunt doesn't just diagnose. It fixes.</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Every signal, every pattern, every diagnosis leads to the same place: an AI agent that writes and deploys the fix — automatically, in under 60 seconds, with zero developer involvement.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400">GRUNT AGENT — AUTO-FIX ENGINE</span>
                <span className="text-[10px] font-mono text-gray-300">|</span>
                <span className="text-[10px] font-mono text-gray-400">diagnosis → fix → deploy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-600 font-mono">Active</span>
              </div>
            </div>
            <div className="p-5">
              <div className="space-y-3">
                <FixStep number={1} label="SIGNALS COLLECTED" status="done" detail="Cursor drift, scroll entropy, hover duration, exit trajectory, device context — all processed" />
                <FixStep number={2} label="DIAGNOSIS GENERATED" status="done" detail="Price-to-value gap identified. Visitors see $299 before understanding product benefits. 68% exhibit price hesitation." />
                <FixStep number={3} label="FIX WRITTEN BY AI AGENT" status="done" detail="Product template restructured: value proposition moved above price, review highlights surfaced, trust badges added near CTA" />
                <FixStep number={4} label="FIX DEPLOYED TO STORE" status="done" detail="Layout change pushed live. Zero downtime. No developer required. Time from diagnosis to deploy: 47 seconds." />
                <FixStep number={5} label="MONITORING RESULTS" status="active" detail="Tracking behavioral changes in real time. Initial signal: price-hesitation patterns down 41% in first 2 hours." />
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl p-5 mb-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">47s</p>
                <p className="text-[10px] text-gray-500 mt-1">Diagnosis to deploy</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">+34%</p>
                <p className="text-[10px] text-gray-500 mt-1">Avg. add-to-cart lift</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">0</p>
                <p className="text-[10px] text-gray-500 mt-1">Developers needed</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">24/7</p>
                <p className="text-[10px] text-gray-500 mt-1">Continuous optimization</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">The loop that never stops</p>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">Detect signals</span>
              <span className="text-gray-300">→</span>
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">Diagnose blockers</span>
              <span className="text-gray-300">→</span>
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">Generate fix</span>
              <span className="text-gray-300">→</span>
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">Deploy instantly</span>
              <span className="text-gray-300">→</span>
              <span className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">Measure impact</span>
              <span className="text-gray-300">→</span>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-200">Repeat</span>
            </div>
            <p className="text-sm text-gray-500 text-center mt-3">
              While you sleep, Grunt is diagnosing, fixing, and optimizing. Every visitor interaction makes the system smarter. Every fix compounds.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-gray-800 text-emerald-400 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest">
                <Fingerprint className="w-3 h-3" />
                PATENT-PENDING BEHAVIORAL INTELLIGENCE
              </div>
              <h2 className="font-serif text-2xl md:text-4xl text-white mb-4 leading-tight">
                Every lost sale leaves
                <span className="block text-emerald-400">a behavioral fingerprint.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-4 leading-relaxed">
                Other tools count what happened. Grunt decodes why it happened — and deploys the fix before the next visitor encounters the same friction.
              </p>
              <p className="text-gray-500 max-w-md mx-auto mb-8 text-sm leading-relaxed">
                This isn't analytics. This isn't heatmaps. This is behavioral intelligence — the science of reading what your visitors can't put into words.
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
              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Patent-pending</span>
                </div>
                <span className="text-gray-700">·</span>
                <span>Free to install</span>
                <span className="text-gray-700">·</span>
                <span>First diagnosis in minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}