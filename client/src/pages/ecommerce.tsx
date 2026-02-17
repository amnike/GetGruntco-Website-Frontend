import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, MousePointerClick, Eye, Brain, TrendingUp, AlertTriangle, Search, BarChart3, ShoppingCart, Clock, DollarSign, Target, Bot, CheckCircle2, Code2, Zap, Wrench, Shield, Lock, Bell, Mail, MessageSquare, ToggleLeft, ToggleRight, Settings, FileText, ShieldCheck } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function BehaviorAnalysisMockup() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { time: "0:00 – 0:03", action: "Landed on product page", detail: "Scrolled past hero image quickly", color: "bg-gray-100", icon: Eye },
    { time: "0:03 – 0:11", action: "Hovered on price for 8 seconds", detail: "Mouse lingered on $299 — price concern signal", color: "bg-amber-50", icon: DollarSign },
    { time: "0:11 – 0:22", action: "Scrolled to reviews, re-read twice", detail: "Looking for social proof to justify purchase", color: "bg-blue-50", icon: Search },
    { time: "0:22 – 0:25", action: "Mouse shot to top — bounced", detail: "Didn't find enough conviction to buy", color: "bg-red-50", icon: AlertTriangle },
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

function DiagnosisReportMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Brain className="w-5 h-5 text-purple-600" />
        <span className="text-sm font-semibold text-gray-900">AI Diagnosis Report</span>
      </div>

      <div className="bg-purple-50 rounded-xl p-4 mb-5 border border-purple-100">
        <p className="text-sm font-medium text-purple-900 mb-1">Primary Finding</p>
        <p className="text-sm text-purple-700">
          Price is showing before your value proposition. Visitors see $299 before understanding why it's worth it.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Conversion Blockers</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <span className="text-xs text-gray-600 whitespace-nowrap">Price concern 78%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
              <span className="text-xs text-gray-600 whitespace-nowrap">Low social proof 62%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '41%' }}></div>
              </div>
              <span className="text-xs text-gray-600 whitespace-nowrap">Unclear value prop 41%</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Recommended Fixes</p>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Move price below benefits section</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Add 15+ reviews (3 isn't enough for $299)</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Add comparison table vs. competitors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeatmapVsDetectiveMockup() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border border-red-200 p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
            <Eye className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900">Traditional Tools</p>
            <p className="text-xs text-gray-500">Hotjar, Clarity, GA4</p>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          <div className="bg-red-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"100 people left the page"</p>
          </div>
          <div className="bg-red-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"Average session: 23 seconds"</p>
          </div>
          <div className="bg-red-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"Bounce rate: 67%"</p>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 border border-dashed border-gray-300">
          <p className="text-xs text-gray-500 text-center italic">You know WHAT happened. You're still guessing WHY.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-emerald-200 p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Brain className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900">Grunt AI Detective</p>
            <p className="text-xs text-gray-500">Behavior diagnosis engine</p>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"Price concern — 78% hovered on price 5s+"</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"Low social proof — jumped to reviews, found only 3"</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-sm text-gray-700">"Fix: move price below value prop, add 15+ reviews"</p>
          </div>
        </div>
        <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
          <p className="text-xs text-emerald-700 text-center font-medium">Not a guess. A diagnosis with evidence.</p>
        </div>
      </div>
    </div>
  );
}

function PageAnalysisMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-gray-900">Landing Page Intelligence</span>
        </div>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Live</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-gray-900">2,847</p>
          <p className="text-xs text-gray-500">Visitors analyzed</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-red-600">67%</p>
          <p className="text-xs text-gray-500">Bounce rate</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-emerald-600">$18.4k</p>
          <p className="text-xs text-gray-500">Revenue at risk</p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Top Issues by Impact</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-xs font-bold text-red-600">1</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Price shown before value established</p>
              <p className="text-xs text-gray-500">Affects 412 visitors · $7.2k impact</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
              <span className="text-xs font-bold text-amber-600">2</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Only 3 reviews on a $299 product</p>
              <p className="text-xs text-gray-500">Affects 289 visitors · $5.1k impact</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-xs font-bold text-blue-600">3</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">CTA button below the fold on mobile</p>
              <p className="text-xs text-gray-500">Affects 198 visitors · $3.5k impact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentFixMockup() {
  const [phase, setPhase] = useState(0);
  const [codeLineIndex, setCodeLineIndex] = useState(0);
  const [typingChar, setTypingChar] = useState(0);

  useEffect(() => {
    const phaseTimings = [4000, 5000, 4000];
    const timer = setTimeout(() => {
      setPhase((prev) => (prev + 1) % 3);
      setCodeLineIndex(0);
      setTypingChar(0);
    }, phaseTimings[phase]);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 1) {
      const codeTimer = setInterval(() => {
        setCodeLineIndex((prev) => {
          if (prev < 5) return prev + 1;
          return prev;
        });
      }, 700);
      return () => clearInterval(codeTimer);
    }
  }, [phase]);

  const brokenPage = (
    <div className="bg-white rounded-xl border border-red-200 overflow-hidden">
      <div className="bg-gray-100 px-3 py-1.5 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-2 py-0.5 text-center truncate">mystore.myshopify.com/products/premium-headphones</div>
      </div>
      <div className="p-4 space-y-3">
        <div className="bg-gray-200 rounded-lg h-24 flex items-center justify-center">
          <span className="text-gray-400 text-xs">Product Image</span>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 relative">
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">Issue</div>
          <p className="text-lg font-bold text-gray-900">$299.00</p>
          <p className="text-[10px] text-red-600 mt-0.5">Price shown before value proposition</p>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-100 rounded w-full"></div>
          <div className="h-2 bg-gray-100 rounded w-4/5"></div>
          <div className="h-2 bg-gray-100 rounded w-3/5"></div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 relative">
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">Issue</div>
          <div className="flex gap-1">
            <span className="text-yellow-500 text-xs">&#9733;&#9733;&#9733;</span>
            <span className="text-gray-300 text-xs">&#9733;&#9733;</span>
          </div>
          <p className="text-[10px] text-red-600 mt-0.5">Only 3 reviews — not enough for $299</p>
        </div>
        <div className="bg-gray-200 rounded-lg py-2 text-center">
          <span className="text-xs text-gray-500">Add to Cart</span>
        </div>
      </div>
    </div>
  );

  const codeLines = [
    { old: '<div class="price-top">', new: '<!-- Price moved below benefits -->', status: 'deleted' },
    { old: '  <span>$299.00</span>', new: '<div class="benefits-section">', status: 'added' },
    { old: '</div>', new: '  <ul class="value-props">...</ul>', status: 'added' },
    { old: '<div class="reviews">', new: '</div>', status: 'added' },
    { old: '  <!-- 3 reviews -->', new: '<div class="social-proof-enhanced">', status: 'added' },
    { old: '', new: '  <!-- 18 verified reviews + badges -->', status: 'added' },
  ];

  const agentWorking = (
    <div className="bg-[#1e1e2e] rounded-xl border border-gray-700 overflow-hidden">
      <div className="bg-[#181825] px-3 py-1.5 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
          </div>
          <span className="text-[10px] text-gray-400 font-mono">product-template.liquid</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-[10px] text-green-400 font-mono">Grunt Agent</span>
        </div>
      </div>
      <div className="p-3 font-mono text-[11px] leading-relaxed space-y-0.5 min-h-[260px]">
        {codeLines.map((line, i) => (
          <div
            key={i}
            className={`transition-all duration-300 ${i <= codeLineIndex ? 'opacity-100' : 'opacity-20'}`}
          >
            {i <= codeLineIndex ? (
              <div className="flex items-start gap-2">
                <span className="text-gray-600 w-4 text-right select-none">{i + 14}</span>
                {line.status === 'deleted' && i <= codeLineIndex ? (
                  <div className="flex-1 bg-red-500/10 rounded px-1.5 -mx-1">
                    <span className="text-red-400 line-through">{line.old}</span>
                  </div>
                ) : (
                  <div className="flex-1 bg-green-500/10 rounded px-1.5 -mx-1">
                    <span className="text-green-400">{line.new}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <span className="text-gray-600 w-4 text-right select-none">{i + 14}</span>
                <span className="text-gray-500">{line.old || '...'}</span>
              </div>
            )}
          </div>
        ))}
        {codeLineIndex < 5 && (
          <div className="flex items-center gap-2 mt-3 text-gray-400">
            <div className="w-1.5 h-4 bg-green-400 animate-pulse"></div>
            <span className="text-[10px] animate-pulse">Agent rewriting...</span>
          </div>
        )}
        {codeLineIndex >= 5 && (
          <div className="flex items-center gap-2 mt-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            <span className="text-[10px] text-green-400">Changes deployed to Shopify</span>
          </div>
        )}
      </div>
    </div>
  );

  const fixedPage = (
    <div className="bg-white rounded-xl border border-emerald-200 overflow-hidden">
      <div className="bg-gray-100 px-3 py-1.5 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-2 py-0.5 text-center truncate">mystore.myshopify.com/products/premium-headphones</div>
      </div>
      <div className="p-4 space-y-3">
        <div className="bg-gray-200 rounded-lg h-24 flex items-center justify-center">
          <span className="text-gray-400 text-xs">Product Image</span>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 relative">
          <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">Fixed</div>
          <p className="text-xs font-semibold text-gray-900 mb-1">Why customers love it</p>
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
              <span className="text-[10px] text-gray-700">Active noise cancellation</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
              <span className="text-[10px] text-gray-700">40hr battery life</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
              <span className="text-[10px] text-gray-700">Premium comfort design</span>
            </div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">$299.00</p>
          <p className="text-[10px] text-emerald-600">Price now shown after value</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 relative">
          <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">Fixed</div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-xs">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <span className="text-[10px] text-gray-700 font-medium">4.8/5 (18 verified reviews)</span>
          </div>
          <div className="flex gap-1 mt-1">
            <span className="text-[8px] bg-blue-100 text-blue-700 px-1 py-0.5 rounded">Verified Buyer</span>
            <span className="text-[8px] bg-purple-100 text-purple-700 px-1 py-0.5 rounded">Top Rated</span>
          </div>
        </div>
        <div className="bg-emerald-600 rounded-lg py-2 text-center">
          <span className="text-xs text-white font-medium">Add to Cart</span>
        </div>
      </div>
    </div>
  );

  const phaseLabels = [
    { label: "Before", sublabel: "Issues detected by Grunt AI", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200" },
    { label: "Agent Fixing", sublabel: "Rewriting Shopify code live", icon: Code2, color: "text-green-600", bg: "bg-green-50", border: "border-green-200" },
    { label: "After", sublabel: "Deployed in seconds", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  ];

  const current = phaseLabels[phase];

  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-center gap-3 ${current.bg} ${current.border} border rounded-full px-4 py-2 mx-auto w-fit`}>
        <current.icon className={`w-4 h-4 ${current.color}`} />
        <span className={`text-sm font-semibold ${current.color}`}>{current.label}</span>
        <span className="text-xs text-gray-500">{current.sublabel}</span>
      </div>

      <div className="flex gap-2 justify-center mb-2">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => { setPhase(i); setCodeLineIndex(0); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === phase ? `w-8 ${i === 0 ? 'bg-red-500' : i === 1 ? 'bg-green-500' : 'bg-emerald-500'}` : 'w-1.5 bg-gray-300'
            }`}
          />
        ))}
      </div>

      <div className="transition-all duration-500">
        {phase === 0 && brokenPage}
        {phase === 1 && agentWorking}
        {phase === 2 && fixedPage}
      </div>
    </div>
  );
}

function AccessControlAnimation() {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 0.5;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [isVisible]);

  const phase1Active = progress >= 0 && progress < 25;
  const phase2Active = progress >= 20 && progress < 50;
  const phase3Active = progress >= 45 && progress < 70;
  const phase4Active = progress >= 65 && progress < 90;
  const phase5Active = progress >= 85;

  const phase1Opacity = phase1Active ? 1 : progress < 0 ? 0 : progress >= 25 ? Math.max(0.3, 1 - (progress - 25) / 10) : 0;
  const phase2Opacity = phase2Active ? Math.min(1, (progress - 20) / 5) : progress >= 50 ? Math.max(0.3, 1 - (progress - 50) / 10) : 0;
  const phase3Opacity = phase3Active ? Math.min(1, (progress - 45) / 5) : progress >= 70 ? Math.max(0.3, 1 - (progress - 70) / 10) : 0;
  const phase4Opacity = phase4Active ? Math.min(1, (progress - 65) / 5) : progress >= 90 ? Math.max(0.3, 1 - (progress - 90) / 10) : 0;
  const phase5Opacity = phase5Active ? Math.min(1, (progress - 85) / 5) : 0;

  const toggleOn = progress > 12;
  const permissionSent = progress > 30;
  const emailArrived = progress > 52;
  const whatsappArrived = progress > 60;
  const approved = progress > 75;

  return (
    <div ref={containerRef} className="relative">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-900" />
            <span className="text-sm font-semibold text-gray-900">Grunt AI — Access Control Panel</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${approved ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></div>
            <span className="text-[10px] text-gray-500">{approved ? 'Agent Active' : 'Awaiting Approval'}</span>
          </div>
        </div>

        <div className="p-5 space-y-0">
          <div className="relative min-h-[420px] sm:min-h-[380px]">

            <div className="absolute inset-0 flex flex-col gap-3" style={{ opacity: phase1Opacity, transition: 'opacity 0.5s ease' }}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Permission Toggles</p>
              <div className="space-y-2.5">
                {[
                  { label: "Read product pages", desc: "View product HTML & layout structure", on: true },
                  { label: "Analyze visitor behavior", desc: "Track scroll, hover & click patterns", on: true },
                  { label: "Edit Shopify theme code", desc: "Modify Liquid templates & CSS", on: toggleOn },
                  { label: "Deploy changes to live store", desc: "Push fixes directly to production", on: false },
                  { label: "Access customer data", desc: "View PII or order information", on: false },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-500 ${
                    i === 2 && progress > 8 && progress < 18 ? 'border-blue-300 bg-blue-50 ring-2 ring-blue-200' : 'border-gray-100 bg-gray-50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${item.on ? 'bg-emerald-100' : 'bg-gray-200'}`}>
                        {item.on ? <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5 text-gray-400" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.label}</p>
                        <p className="text-[11px] text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                    <div className={`w-10 h-5.5 rounded-full relative transition-all duration-500 flex items-center ${item.on ? 'bg-emerald-500' : 'bg-gray-300'}`} style={{ width: 40, height: 22 }}>
                      <div className={`w-4 h-4 rounded-full bg-white shadow-sm absolute transition-all duration-500 ${item.on ? 'left-[20px]' : 'left-[2px]'}`} style={{ top: 3 }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ opacity: phase2Opacity, transition: 'opacity 0.5s ease', pointerEvents: phase2Active ? 'auto' : 'none' }}>
              <div className="w-full max-w-sm">
                <div className={`bg-amber-50 border border-amber-200 rounded-2xl p-5 transition-all duration-700 ${permissionSent ? 'scale-100' : 'scale-95 opacity-70'}`}>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">Permission Request</p>
                      <p className="text-xs text-gray-500 mt-0.5">Just now</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-amber-100 mb-4">
                    <p className="text-sm text-gray-800 font-medium mb-1">Grunt AI wants to:</p>
                    <p className="text-sm text-gray-600">"Edit your Shopify theme to move the price section below the benefits area on the product page"</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-amber-700">
                    <Settings className="w-3.5 h-3.5" />
                    <span>Sending notification to your email & WhatsApp...</span>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {[
                      { icon: Mail, label: "Email", color: "bg-blue-100 text-blue-600", delay: emailArrived },
                      { icon: MessageSquare, label: "WhatsApp", color: "bg-emerald-100 text-emerald-600", delay: whatsappArrived },
                    ].map((ch, ci) => (
                      <div key={ci} className={`flex-1 flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-500 ${
                        ch.delay ? 'border-gray-200 bg-white' : 'border-transparent bg-gray-50 opacity-40'
                      }`}>
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${ch.delay ? ch.color : 'bg-gray-200 text-gray-400'}`}>
                          <ch.icon className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-gray-900">{ch.label}</p>
                          <p className="text-[10px] text-gray-500">{ch.delay ? 'Delivered' : 'Sending...'}</p>
                        </div>
                        {ch.delay && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ opacity: phase3Opacity, transition: 'opacity 0.5s ease', pointerEvents: phase3Active ? 'auto' : 'none' }}>
              <div className="w-full max-w-sm space-y-3">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">Email Notification</p>
                      <p className="text-[10px] text-gray-500">noreply@trygrunt.co</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-sm space-y-2">
                    <p className="text-gray-700"><span className="font-medium">Subject:</span> Grunt AI needs your approval</p>
                    <div className="border-t border-gray-200 pt-2">
                      <p className="text-gray-600 text-xs">Grunt AI detected an issue on your product page and wants to edit your Shopify theme code. Tap below to approve or deny.</p>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <div className="flex-1 bg-emerald-500 text-white text-xs font-medium text-center py-2 rounded-lg">Approve</div>
                      <div className="flex-1 bg-gray-200 text-gray-600 text-xs font-medium text-center py-2 rounded-lg">Deny</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">WhatsApp Message</p>
                      <p className="text-[10px] text-gray-500">Grunt AI Assistant</p>
                    </div>
                  </div>
                  <div className="bg-[#dcf8c6] rounded-xl rounded-tl-sm p-3 text-sm space-y-1.5">
                    <p className="text-gray-800 text-xs">Your AI agent wants to make a change to your Shopify store:</p>
                    <p className="text-gray-700 text-xs font-medium italic">"Move price below benefits section on product page"</p>
                    <p className="text-gray-600 text-[11px]">Reply <span className="font-bold">YES</span> to approve or <span className="font-bold">NO</span> to deny.</p>
                    <p className="text-[10px] text-gray-500 text-right">2:34 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ opacity: phase4Opacity, transition: 'opacity 0.5s ease', pointerEvents: phase4Active ? 'auto' : 'none' }}>
              <div className="w-full max-w-sm">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md mb-3">
                  <div className="bg-[#dcf8c6] rounded-xl rounded-tl-sm p-3 text-sm mb-2">
                    <p className="text-gray-700 text-xs font-medium">YES</p>
                    <p className="text-[10px] text-gray-500 text-right">2:35 PM</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl rounded-tr-sm p-3 text-sm">
                    <p className="text-gray-700 text-xs">Approved! Grunt AI is now making the changes to your store. You'll get a confirmation once it's done.</p>
                    <p className="text-[10px] text-gray-500 text-right">2:35 PM</p>
                  </div>
                </div>
                <div className={`bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center transition-all duration-700 ${approved ? 'scale-100' : 'scale-95 opacity-70'}`}>
                  <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                    <ShieldCheck className="w-7 h-7 text-emerald-600" />
                  </div>
                  <p className="font-semibold text-gray-900 mb-1">Permission Granted</p>
                  <p className="text-sm text-gray-600">Grunt AI is now editing your Shopify theme with your approved scope.</p>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ opacity: phase5Opacity, transition: 'opacity 0.5s ease', pointerEvents: phase5Active ? 'auto' : 'none' }}>
              <div className="w-full max-w-sm">
                <div className="bg-gray-900 rounded-2xl p-5 text-white">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-semibold">Activity Log</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full ml-auto">All Audited</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { time: "2:34 PM", action: "Permission requested", detail: "Edit Shopify theme code", color: "text-amber-400" },
                      { time: "2:34 PM", action: "Email notification sent", detail: "Delivered to owner@store.com", color: "text-blue-400" },
                      { time: "2:34 PM", action: "WhatsApp notification sent", detail: "Delivered to +1 *** *** 4829", color: "text-emerald-400" },
                      { time: "2:35 PM", action: "Owner approved via WhatsApp", detail: "Replied YES", color: "text-emerald-400" },
                      { time: "2:35 PM", action: "Theme code edited", detail: "product-template.liquid modified", color: "text-purple-400" },
                      { time: "2:35 PM", action: "Changes deployed", detail: "Live on mystore.myshopify.com", color: "text-emerald-400" },
                    ].map((log, li) => (
                      <div key={li} className="flex items-start gap-3">
                        <span className="text-[10px] text-gray-500 font-mono w-14 flex-shrink-0 pt-0.5">{log.time}</span>
                        <div className="flex-1">
                          <p className={`text-xs font-medium ${log.color}`}>{log.action}</p>
                          <p className="text-[10px] text-gray-400">{log.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-4">
            {[0, 20, 45, 65, 85].map((threshold, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  progress >= threshold ? 'w-8 bg-gray-900' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Ecommerce() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For E-Commerce Teams</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Stop watching recordings.
            <span className="block text-gray-400 italic">Start getting answers.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            You have heatmaps. You have session recordings. But you're still guessing WHY people leave without buying. We built the detective that tells you exactly what's broken and how to fix it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Diagnose my store
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
            >
              See it in action
            </Button>
          </div>
          
          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">Works with your existing stack</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 opacity-60">
              <span className="text-gray-500 font-medium">Shopify</span>
              <span className="text-gray-500 font-medium">WooCommerce</span>
              <span className="text-gray-500 font-medium">BigCommerce</span>
              <span className="text-gray-500 font-medium">Magento</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Behavior Analysis Mockup Section */}
      <section className="py-12 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="h-auto">
              <BehaviorAnalysisMockup />
            </div>
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  We read the micro-behaviors
                </h2>
                <p className="text-gray-600">
                  Our AI watches what traditional analytics miss. Every hover, scroll pattern, and hesitation tells a story about buyer intent.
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
            </div>
          </div>
        </div>
      </section>

      {/* Diagnosis Report Section */}
      <section className="py-12 px-8 overflow-hidden" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-10 items-center overflow-hidden">
            <div className="space-y-5 lg:order-1">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Not guesses. Diagnoses with evidence.
                </h2>
                <p className="text-gray-600">
                  When your store spends $10k on ads and the landing page isn't converting, we don't just say "it's not working." We tell you exactly what's broken and how to fix it.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">AI connects behavioral dots</p>
                    <p className="text-gray-600 text-sm">Hover patterns + scroll sequences + exit behavior = a clear diagnosis.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Quantified conversion blockers</p>
                    <p className="text-gray-600 text-sm">Know exactly how many visitors are affected by each issue and the revenue impact.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Actionable fix recommendations</p>
                    <p className="text-gray-600 text-sm">Not "improve your page." Instead: "Move price below benefits, add 15+ reviews."</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden">
              <DiagnosisReportMockup />
            </div>
          </div>
        </div>
      </section>

      {/* AI Agent Auto-Fix Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">AI Agent</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Grunt doesn't just diagnose.
                  <span className="block text-gray-400 italic mt-1">It deploys agents that fix it for you.</span>
                </h2>
                <p className="text-gray-600">
                  Our AI agents connect directly to your Shopify store, rewrite the code, and deploy the fix — all in seconds. No developer needed. No tickets. No waiting.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-3 h-3 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Detects the problem</p>
                    <p className="text-gray-600 text-sm">Price shown before value proposition. Only 3 reviews on a $299 product.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <Code2 className="w-3 h-3 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Rewrites the code automatically</p>
                    <p className="text-gray-600 text-sm">The agent opens your Shopify theme, edits the Liquid template, and restructures the layout.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Deploys in seconds</p>
                    <p className="text-gray-600 text-sm">Changes go live instantly. No staging. No QA queue. Conversion lift measured in real-time.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden">
              <AgentFixMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Access Control Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5 lg:order-1">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">Full Access Control</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  You decide what Grunt sees and does.
                  <span className="block text-gray-400 italic mt-1">Nothing happens without your say-so.</span>
                </h2>
                <p className="text-gray-600">
                  Every action Grunt takes requires your explicit permission. Toggle what data it can access, what it can change, and get notified instantly on email and WhatsApp before anything goes live.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center">
                    <Lock className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Granular permission toggles</p>
                    <p className="text-gray-600 text-sm">Control exactly what Grunt can read, analyze, edit, and deploy. Lock down anything you want.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <Mail className="w-3 h-3 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Email & WhatsApp approval notifications</p>
                    <p className="text-gray-600 text-sm">Get notified the moment Grunt needs to take action. Approve or deny from your inbox or chat.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <FileText className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Full audit trail</p>
                    <p className="text-gray-600 text-sm">Every action is logged with timestamps. See exactly what changed, when, and who approved it.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:order-2 min-w-0 overflow-hidden">
              <AccessControlAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section - CCTV vs Detective */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            You have CCTV footage.
            <span className="block text-gray-400 italic mt-1">You need a detective.</span>
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Session recordings show you what happened. You watch 50 recordings thinking "maybe it's the price? maybe the page is confusing?" That's CCTV. We're the detective who solves the case.
          </p>
          
          <HeatmapVsDetectiveMockup />
        </div>
      </section>

      {/* Page Intelligence Mockup Section */}
      <section className="py-12 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Know exactly where your revenue is leaking
                </h2>
                <p className="text-gray-600">
                  Every issue is ranked by how many visitors it affects and the dollar impact on your bottom line. No more guessing what to fix first.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-red-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Revenue impact scoring</h3>
                    <p className="text-gray-600 text-sm">Every issue shows the estimated revenue you're losing. Fix the biggest leaks first.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Visitor-level attribution</h3>
                    <p className="text-gray-600 text-sm">See exactly how many visitors hit each blocker. From "67% bounce" to "412 people left because of price placement."</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Before/after tracking</h3>
                    <p className="text-gray-600 text-sm">Implement the fixes. We track whether the behavior patterns change. Proof, not hope.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <PageAnalysisMockup />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              It's easy to set up.
              <span className="block text-gray-400 italic mt-1">Seriously, just 4 steps.</span>
            </h2>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">1</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Connect your store</h3>
                <p className="text-gray-600">One script tag on your site. Works with Shopify, WooCommerce, or any platform. Takes 2 minutes.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">2</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">AI observes every visitor</h3>
                <p className="text-gray-600">Not just clicks and pageviews. Hover duration, scroll velocity, reading patterns, hesitation points, exit behavior — every micro-signal.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">3</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Get your diagnosis report</h3>
                <p className="text-gray-600">Within 48 hours, you get a ranked list of conversion blockers with evidence from real visitor behavior and specific recommendations to fix each one.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">4</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Fix, measure, repeat</h3>
                <p className="text-gray-600">Implement the fixes. The AI continues monitoring and tells you if the behavior patterns change. Track your improvements with hard data.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">48hrs</p>
              <p className="text-gray-400">to your first diagnosis<br /><span className="text-sm">(vs weeks of watching recordings)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">3.2x</p>
              <p className="text-gray-400">avg conversion lift<br /><span className="text-sm">(after implementing fixes)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">$0</p>
              <p className="text-gray-400">wasted on wrong fixes<br /><span className="text-sm">(because you know what's actually broken)</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Stop guessing. Start diagnosing.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Your visitors are telling you exactly why they're not buying. You just need someone who speaks their language — micro-behaviors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Diagnose my store
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
