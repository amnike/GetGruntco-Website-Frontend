import { useSEO } from "@/hooks/use-seo";
import frankBodyHero from "@assets/Google_Chrome_2026-03-25_14.23.45_1774441536549.png";
import frankBodyProducts from "@assets/image_1774441685921.png";
import appLogo1 from "@assets/Tazikis_Logo-Blue_1774436706234.png";
import appLogo2 from "@assets/image_1774437601572.png";
import appLogo3 from "@assets/45066honeygrow-wordmark_black_R_1774437134740.png";
import appLogo4 from "@assets/TG-New-Logo_Transparent-Background_1200x300px_(1)_1774437210250.webp";
import appLogo5 from "@assets/lLXakZdwSQ6uVE7qz82h_pbklogo1_1774437273972.png";
import appLogo6 from "@assets/logo-w-pink_1774437390919.png";
import appLogo7 from "@assets/mellow_mushroom-logo_brandlogos.net_bhbtr_1774436994701.png";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { MarketResearchAnimation } from "@/components/market-research-animation";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, MousePointerClick, Eye, Brain, TrendingUp, AlertTriangle, Search, BarChart3, ShoppingCart, Clock, DollarSign, Target, Bot, CheckCircle2, Code2, Zap, Wrench, Shield, Lock, Mail, MessageSquare, FileText, ShieldCheck, Star } from "lucide-react";
import { SiShopify, SiWoo, SiMagento, SiBigcommerce, SiSquarespace, SiWordpress, SiWhatsapp, SiMeta, SiInstagram, SiFacebook, SiTiktok, SiGoogle } from "react-icons/si";
import { useState, useEffect, useRef } from "react";

function HeroDashboardMockup() {
  const [activeTab, setActiveTab] = useState("business-idea");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const tabs = [
    { id: "business-idea", label: "Business Idea" },
    { id: "logo-website", label: "Logo & Website" },
    { id: "ai-chat", label: "Build An App" },
    { id: "more-customers", label: "More Customers" },
    { id: "top-products", label: "Top Selling Products" },
  ];

  const tabUrls: Record<string, string> = {
    "business-idea": "https://app.getgrunt.co/studio",
    "logo-website": "https://app.getgrunt.co/studio",
    "ai-chat": "https://app.getgrunt.co/build-app",
    "more-customers": "https://app.getgrunt.co/grow",
    "top-products": "https://app.getgrunt.co/research",
  };

  return (
    <div className="rounded-t-2xl shadow-[0_8px_60px_rgba(0,0,0,0.15)] border border-gray-200 bg-white overflow-hidden">
      {/* Window chrome */}
      <div className="px-4 py-3 flex items-center gap-4 border-b border-gray-100 bg-white">
        <div className="flex gap-1.5 flex-shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        {/* I need... — always visible */}
        <span className="text-sm font-semibold text-gray-900 whitespace-nowrap flex-shrink-0">I need...</span>
        {/* Mobile: custom dropdown */}
        <div className="sm:hidden relative flex-1">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-gray-900 text-white text-xs font-medium rounded-lg px-3 py-1.5 w-full"
          >
            <span className="flex-1 text-left">{tabs.find(t => t.id === activeTab)?.label}</span>
            <svg className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 4l4 4 4-4"/></svg>
          </button>
          {dropdownOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
              <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-xs flex items-center gap-2 transition-colors ${
                    activeTab === tab.id ? "text-gray-900 font-semibold" : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {activeTab === tab.id && <svg className="w-3 h-3 text-gray-900 flex-shrink-0" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6l3 3 5-5"/></svg>}
                  {activeTab !== tab.id && <span className="w-3 flex-shrink-0" />}
                  {tab.label}
                </button>
              ))}
              </div>
            </>
          )}
        </div>
        {/* Desktop: tab buttons */}
        <div className="hidden sm:flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content — live iframe, scaled down to show full app layout */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '440px' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '1280px',
          height: '700px',
          transform: 'scale(0.7)',
          transformOrigin: 'top left',
        }}>
          <iframe
            src={tabUrls[activeTab]}
            title="Grunt App Preview"
            style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
}

function SessionReplayWithReportMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Top 75% — Session replay browser */}
      <div className="relative" style={{ height: 280 }}>
        <svg className="absolute animate-cursor-click pointer-events-none" width="16" height="20" viewBox="0 0 16 20" fill="none" style={{ zIndex: 20 }}>
          <path d="M1 1L1 12.5L4 9.5L7 15L9 14L6 8L10 8L1 1Z" fill="white" stroke="#1f2937" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        {/* Browser chrome */}
        <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
          </div>
          <span className="text-[10px] text-gray-400 mx-auto">yourstore.com</span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-[9px] text-red-500 font-medium">REC</span>
          </div>
        </div>
        {/* Page content — full skeleton */}
        <div className="grid grid-cols-2 h-[calc(100%-34px)] overflow-hidden">
          {/* Left — product image */}
          <div className="bg-gray-100 flex items-center justify-center border-r border-gray-100">
            <div className="text-center">
              <ShoppingCart className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <div className="h-1.5 bg-gray-200 rounded w-16 mx-auto mb-1" />
              <div className="h-1.5 bg-gray-200 rounded w-10 mx-auto" />
            </div>
          </div>
          {/* Right — product details */}
          <div className="p-3 overflow-hidden flex flex-col gap-1.5">
            {/* Title */}
            <div>
              <div className="h-2.5 bg-gray-800 rounded w-3/4 mb-1.5" />
              <div className="h-2 bg-gray-200 rounded w-1/2" />
            </div>
            {/* Price — highlighted as the problem */}
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-gray-900">$189</span>
              <div className="h-2 bg-gray-200 rounded w-10" />
            </div>
            {/* Description lines */}
            <div className="space-y-1">
              <div className="h-1.5 bg-gray-100 rounded w-full" />
              <div className="h-1.5 bg-gray-100 rounded w-5/6" />
              <div className="h-1.5 bg-gray-100 rounded w-4/6" />
            </div>
            {/* Add to Cart */}
            <div className="flex gap-1.5">
              <div className="flex-1 bg-gray-900 rounded-lg py-2 flex items-center justify-center">
                <span className="text-[9px] text-white font-medium">Add to Cart</span>
              </div>
              <div className="px-2.5 border border-gray-200 rounded-lg py-2 flex items-center">
                <span className="text-[9px] text-gray-400">♡</span>
              </div>
            </div>
            {/* Divider */}
            <div className="border-t border-dashed border-gray-200 pt-2">
              {/* Testimonials — labeled as being here (the "wrong" place) */}
              <div className="flex items-center gap-1 mb-1.5">
                <span className="text-[8px] font-semibold text-gray-400 uppercase tracking-widest">Customer Reviews</span>
              </div>
              {[1,2].map(i => (
                <div key={i} className="mb-1.5">
                  <div className="flex gap-0.5 mb-1">
                    {[1,2,3,4,5].map(j => <Star key={j} className="w-1.5 h-1.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded w-full mb-0.5" />
                  <div className="h-1.5 bg-gray-100 rounded w-4/5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 25% — Report */}
      <div className="border-t border-gray-100 bg-white">
        <div className="border-b border-gray-100 px-4 py-2.5 flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-900 flex items-center justify-center">
            <Brain className="w-2.5 h-2.5 text-white" />
          </div>
          <span className="text-[11px] font-semibold text-gray-900">Your Report</span>
        </div>
        <div className="px-4 py-3 grid grid-cols-3 gap-3">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1.5">What visitors said</p>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600 truncate pr-1">"Price not worth it"</span>
                <span className="text-[10px] font-bold text-gray-900 flex-shrink-0">73%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600 truncate pr-1">"Need more reviews"</span>
                <span className="text-[10px] font-bold text-gray-900 flex-shrink-0">21%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600 truncate pr-1">Other</span>
                <span className="text-[10px] font-bold text-gray-900 flex-shrink-0">6%</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1.5">What Grunt observed</p>
            <div className="space-y-1">
              <div className="flex items-start gap-1 text-[10px] text-gray-600">
                <Eye className="w-2.5 h-2.5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>4.2x scroll reversals near pricing</span>
              </div>
              <div className="flex items-start gap-1 text-[10px] text-gray-600">
                <Eye className="w-2.5 h-2.5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>62% hovered on $189 for 6+ sec</span>
              </div>
              <div className="flex items-start gap-1 text-[10px] text-gray-600">
                <Eye className="w-2.5 h-2.5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>2,847 sessions this week</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1.5">Recommended change</p>
            <div className="bg-emerald-50 rounded-lg p-2 border border-emerald-100">
              <p className="text-[10px] text-gray-800 font-medium leading-snug">Move testimonials above the price</p>
              <div className="flex items-center gap-1 mt-1.5">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 flex-shrink-0" />
                <span className="text-[9px] text-emerald-700">Auto-deploying fix</span>
              </div>
            </div>
          </div>
        </div>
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
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Problems Found</span>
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
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-2 py-0.5 text-center truncate">mystore.com/products/premium-headphones</div>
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
          <span className="text-[10px] text-gray-400 font-mono">product-template.html</span>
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
            <span className="text-[10px] text-green-400">Changes deployed to store</span>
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
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-2 py-0.5 text-center truncate">mystore.com/products/premium-headphones</div>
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
    { label: "Agent Fixing", sublabel: "Rewriting store code live", icon: Code2, color: "text-green-600", bg: "bg-green-50", border: "border-green-200" },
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

function AccessControlMockups() {
  return (
    <div className="relative" style={{ minHeight: 400 }}>
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden" style={{ width: '88%' }}>
        <div className="px-4 py-2.5 flex items-center justify-between border-b border-gray-100/80">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gray-900 flex items-center justify-center">
              <Shield className="w-3 h-3 text-white" />
            </div>
            <span className="text-[13px] font-semibold text-gray-800">Access Controls</span>
          </div>
          <span className="text-[9px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Active</span>
        </div>
        <div className="p-3">
          {[
            { label: "Ask permission before editing", on: true },
            { label: "Disable auto-fix agents", on: true },
            { label: "Analyze visitor behavior", on: true },
            { label: "Read product pages", on: true },
            { label: "Edit store theme code", on: true },
            { label: "Deploy to live store", on: false },
            { label: "Access customer data", on: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-[7px] px-2.5 rounded-lg group">
              <div className="flex items-center gap-2">
                <div className={`w-[18px] h-[18px] rounded-md flex items-center justify-center ${item.on ? 'bg-emerald-500/10' : 'bg-gray-100'}`}>
                  {item.on ? <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" /> : <Lock className="w-2.5 h-2.5 text-gray-400" />}
                </div>
                <span className={`text-[12px] ${item.on ? 'text-gray-800' : 'text-gray-400'}`}>{item.label}</span>
              </div>
              <div className="rounded-full relative flex-shrink-0 transition-colors" style={{ width: 28, height: 16, backgroundColor: item.on ? '#10b981' : '#e5e7eb' }}>
                <div className="w-3 h-3 rounded-full bg-white shadow-sm absolute transition-all" style={{ top: 2, left: item.on ? 13 : 2 }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden" style={{ width: '60%', zIndex: 10, bottom: 4, right: -8 }}>
        <div className="px-3 py-[7px] flex items-center justify-between border-b border-gray-100/80">
          <div className="flex items-center gap-2">
            <div className="w-[18px] h-[18px] rounded-md bg-blue-500/10 flex items-center justify-center">
              <Mail className="w-2.5 h-2.5 text-blue-600" />
            </div>
            <span className="text-[11px] font-semibold text-gray-800">Email Notification</span>
          </div>
          <span className="text-[9px] text-gray-400">noreply@getgrunt.co</span>
        </div>
        <div className="px-3 py-2.5 space-y-2">
          <p className="text-[10px] text-gray-400">Subject: <span className="text-gray-800 font-medium">Grunt AI needs your approval</span></p>
          <div className="border-t border-gray-100 pt-1.5">
            <p className="text-[10px] text-gray-500 leading-relaxed">Customers are leaving because they see the price before the value. We'd like to move pricing below benefits to boost conversions. Approve?</p>
          </div>
          <div className="flex gap-1.5">
            <div className="flex-1 bg-emerald-500 text-white text-[10px] font-semibold text-center py-1.5 rounded-md">Approve</div>
            <div className="flex-1 bg-gray-100 text-gray-500 text-[10px] font-semibold text-center py-1.5 rounded-md">Deny</div>
          </div>
          <div className="border-t border-gray-100 pt-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-[14px] h-[14px] rounded-sm bg-emerald-500/10 flex items-center justify-center">
                <MessageSquare className="w-2 h-2 text-emerald-600" />
              </div>
              <span className="text-[9px] text-gray-500">Also sent via WhatsApp</span>
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 ml-auto" />
              <span className="text-[9px] text-emerald-600 font-medium">Delivered</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const HOME_BRANDS = [
  { logo: appLogo1, name: "Tazikis",         problem: "No digital loyalty system — regulars weren't coming back.",       result: "Branded app launched in 90 min. Repeat visits up 40% in 60 days." },
  { logo: appLogo2, name: "B.Good",           problem: "High drop-off at checkout — customers were leaving mid-order.",    result: "AI sales chat added. Checkout completion up 28%." },
  { logo: appLogo3, name: "Honeygrow",        problem: "New menu items weren't reaching existing customers.",              result: "WhatsApp campaign sent to 4,200 customers. 3× in-store traffic that week." },
  { logo: appLogo4, name: "Tender Greens",    problem: "Long wait times during peak hours were turning customers away.",  result: "App-based pre-ordering cut average wait time by 22 minutes." },
  { logo: appLogo5, name: "Protein Bar",      problem: "New city launch — didn't know which neighborhoods to target.",    result: "Market research identified top 3 zip codes. First location profitable in month 2." },
  { logo: appLogo6, name: "Velvet Taco",      problem: "Nashville drive-thru line was turning people away at the door.",  result: "Mobile ordering app reduced avg wait from 18 min to 4 min." },
  { logo: appLogo7, name: "Mellow Mushroom",  problem: "Low review count in new markets was killing Google rankings.",    result: "Automated post-visit messages doubled Google reviews in 30 days." },
];

export default function Ecommerce() {
  const [hoveredHomeBrand, setHoveredHomeBrand] = useState<typeof HOME_BRANDS[0] | null>(null);

  useSEO({
    title: "Grunt — AI Super App to Start & Grow Your Business",
    description: "Start, launch and grow your business with AI. Market research, website builder, AI sales assistant, WhatsApp automation, and mobile apps — all for $19.99/month.",
    keywords: "AI business tools, start a business with AI, AI sales assistant, WhatsApp automation, AI website builder, market research tool, build mobile app, grow business",
    path: "/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What does Grunt actually help me with?", "acceptedAnswer": { "@type": "Answer", "text": "Grunt is a super app for business owners. It helps you find what to sell (Market Research), build your online presence (Grunt Studio), get more customers, and even build a custom app for your business — all from one platform." } },
          { "@type": "Question", "name": "Do I need a website to get started?", "acceptedAnswer": { "@type": "Answer", "text": "No. If you don't have a website yet, Grunt Studio lets you create a professional logo, website, and brand in minutes. No designer, no developer, no coding required." } },
          { "@type": "Question", "name": "How does Market Research work?", "acceptedAnswer": { "@type": "Answer", "text": "Grunt scans Shopify, TikTok, Instagram, Facebook, Google, and ChatGPT to find trending products with real profit margins — before everyone else catches on. You get actionable opportunities, not just raw data." } },
          { "@type": "Question", "name": "How does Grunt help me get more customers?", "acceptedAnswer": { "@type": "Answer", "text": "Grunt connects to your store, watches how visitors behave, and tells you exactly why they're not buying. Then it helps you fix those issues so more visitors convert into paying customers." } },
          { "@type": "Question", "name": "How long does it take to build a custom app?", "acceptedAnswer": { "@type": "Answer", "text": "Under 90 minutes. Describe what your business needs in one sentence — Grunt's AI builds, brands, and launches your app. No App Store required, no developers needed." } },
          { "@type": "Question", "name": "Is my data safe?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Grunt uses read-only access where possible and never stores sensitive customer payment information. You control what Grunt can and can't access at all times." } },
          { "@type": "Question", "name": "Do I need to pay for multiple tools to run my business?", "acceptedAnswer": { "@type": "Answer", "text": "No — that's exactly why Grunt exists. Most business owners pay $300–$400/month across separate tools. Grunt replaces all of them for $19.99/mo." } }
        ]
      }
    ]
  });
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-0 px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Social proof badge */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-700">4.9</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-500">10,000+ businesses launched</span>
            </div>
          </div>

          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-10">
            Start & Grow
            <span className="block relative text-orange-500 pb-4">
              Your Business
              <svg
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[220px] md:w-[340px] lg:w-[420px]"
                viewBox="0 0 440 18"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 10 C30 5, 60 13, 90 8 C120 3, 150 12, 180 7 C210 2, 240 11, 270 7 C300 3, 330 12, 360 8 C390 4, 420 11, 436 8"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 13 C35 10, 65 15, 95 11 C125 7, 155 14, 185 10 C215 6, 245 14, 275 10 C305 6, 335 14, 365 10 C395 6, 425 13, 436 11"
                  stroke="#f97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
              </svg>
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Grunt is an AI-powered platform designed to help you find an idea, start, build, and grow your business all in one place.
          </p>
          <div className="flex justify-center mb-10">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

        </div>

        {/* Product UI mockup — tabbed window rising from bottom */}
        <div className="max-w-4xl mx-auto overflow-hidden rounded-t-2xl relative" style={{ height: '500px' }}>
          <HeroDashboardMockup />
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: "linear-gradient(to top, #f8f6f1 10%, transparent)" }} />
        </div>
      </section>

      {/* Brand logo marquee strip */}
      <section
        className="bg-white"
        style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}
        onMouseLeave={() => setHoveredHomeBrand(null)}
      >
        <div className="py-8">
          <p className="text-[11px] text-gray-400 text-center mb-5 uppercase tracking-widest font-semibold">10,000+ brands launched &amp; grown</p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, white, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, white, transparent)" }} />
            <style>{`
              @keyframes home-marquee {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .home-marquee-track {
                display: flex;
                width: max-content;
                animation: home-marquee 35s linear infinite;
              }
            `}</style>
            <div
              className="home-marquee-track"
              style={{ animationPlayState: hoveredHomeBrand ? "paused" : "running" }}
            >
              {[...HOME_BRANDS, ...HOME_BRANDS].map((brand, i) => (
                <button
                  key={i}
                  className="flex-shrink-0 mx-10 flex items-center justify-center focus:outline-none"
                  style={{ height: 44 }}
                  onMouseEnter={() => setHoveredHomeBrand(brand)}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-7 w-auto object-contain transition-all duration-200"
                    style={{
                      maxWidth: 100,
                      opacity: hoveredHomeBrand ? (hoveredHomeBrand.name === brand.name ? 1 : 0.2) : 0.5,
                      filter: hoveredHomeBrand?.name === brand.name ? "none" : "grayscale(100%)",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Case study slide-down */}
        <div
          className="overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: hoveredHomeBrand ? 110 : 0, opacity: hoveredHomeBrand ? 1 : 0 }}
        >
          {hoveredHomeBrand && (
            <div className="px-6 pb-6">
              <div className="max-w-2xl mx-auto bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 flex items-center gap-5">
                <img
                  src={hoveredHomeBrand.logo}
                  alt={hoveredHomeBrand.name}
                  className="max-h-6 w-auto object-contain flex-shrink-0 grayscale"
                  style={{ maxWidth: 72 }}
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-xs text-gray-500 leading-snug">
                    <span className="font-semibold text-red-500">Problem · </span>
                    {hoveredHomeBrand.problem}
                  </p>
                  <p className="text-xs text-gray-700 leading-snug">
                    <span className="font-semibold text-emerald-600">Result · </span>
                    {hoveredHomeBrand.result}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Market Research Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Market Research</p>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 leading-tight">
                Don't know what to sell?
              </h2>
              <p className="text-gray-600 text-lg">
                Grunt scans Shopify, Instagram, TikTok, Facebook, Google, and ChatGPT to find trending and products — with real margins — before everyone else catches on.
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-600 text-sm">Find what's selling right now</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-600 text-sm">Know your margins before you begin</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                  <p className="text-gray-600 text-sm">Search any market, any niche</p>
                </div>
              </div>
              <Button
                onClick={() => window.location.href = '/market-research'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6"
              >
                Find What To Sell
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div>
              <MarketResearchAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Live Behavior Analysis Mockup Section */}
      <section className="py-12 px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="h-auto">
              <SessionReplayWithReportMockup />
            </div>
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Get More Customers</p>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  Don't know why customers aren't buying?
                </h2>
                <p className="text-gray-600">
                  Grunt helps you understand why your visitors aren't buying — and fixes the issue. Unlike analytics tools that just show basic data and still leave you guessing.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Connect your store in seconds</p>
                    <p className="text-gray-600 text-sm">Works with Shopify, WooCommerce, or any platform. No code, no setup headaches.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Increase your sales</p>
                    <p className="text-gray-600 text-sm">Grunt helps you turn more visitors into paying customers within a single click.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Button
                  onClick={() => window.location.href = '/increase-your-sales'}
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
                >
                  Get More Sales
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="py-12 px-8 overflow-hidden bg-white">
        <div className="max-w-5xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-10 items-center overflow-hidden">
            <div className="space-y-5 lg:order-1">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Don't have a website?</p>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  Need a logo or website?
                </h2>
                <p className="text-gray-600">
                  Grunt Studio gives you the tools to build your brand from scratch — logo, website, and copy — in minutes. No agency. No coding. No guessing.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Get a business logo</p>
                    <p className="text-gray-600 text-sm">No need to wait weeks for a designer. Generate a professional business logo in seconds.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Get a website for your store</p>
                    <p className="text-gray-600 text-sm">No developer needed — get your store online within a few minutes and start selling.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Get customers quickly</p>
                    <p className="text-gray-600 text-sm">Grunt designs social media posts and campaigns that bring customers to your store fast.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Button
                  onClick={() => window.location.href = '/studio'}
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
                >
                  Build My Store
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden">
              {/* Studio Mockup — Frank Body */}
              <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                {/* Browser chrome */}
                <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-1 text-xs text-gray-400 ml-2">
                    frankbody.com
                  </div>
                </div>
                {/* Scrolling website preview */}
                <div className="overflow-hidden" style={{ height: 260 }}>
                  <div className="animate-frank-scroll">
                    <img src={frankBodyHero} alt="Frank Body hero" className="w-full block" draggable={false} />
                    <img src={frankBodyProducts} alt="Frank Body products" className="w-full block" draggable={false} />
                  </div>
                </div>
                {/* Color palette strip — Frank Body brand */}
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
                  <span className="text-xs text-gray-400">Brand palette</span>
                  <div className="flex gap-1.5">
                    {["#F9C8BE", "#2D2926", "#FFFFFF", "#5BC9B8", "#F5F0E8"].map((c) => (
                      <div key={c} className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: c }}></div>
                    ))}
                  </div>
                  <span className="ml-auto text-xs text-primary font-medium">✓ Generated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Build An App Section */}
      <section className="py-12 px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-10 items-center overflow-hidden">
            <div className="space-y-5 lg:order-2">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Build An App</p>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  Build a custom app in under 90 minutes.
                </h2>
                <p className="text-gray-600">
                  Describe what your business needs. Grunt builds the app for you — no code, no developers, no waiting.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Describe your app in one sentence</p>
                    <p className="text-gray-600 text-sm">Tell Grunt what your business needs. No technical knowledge required.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">AI builds it in under 90 minutes</p>
                    <p className="text-gray-600 text-sm">Your app is built, branded, and ready — before your coffee goes cold.</p>
                  </div>
                </div>

              </div>

              <div className="pt-2">
                <Button
                  onClick={() => window.location.href = '/build-an-app'}
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
                >
                  Build My App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Build An App UI mockup */}
            <div className="lg:order-1 min-w-0 overflow-hidden">
              <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex" style={{ minHeight: 360 }}>
                {/* Sidebar */}
                <div className="w-36 flex-shrink-0 border-r border-gray-100 bg-gray-50 py-4 px-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-5 h-5 rounded-full bg-orange-400 flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">G</span>
                    </div>
                    <span className="text-gray-800 text-[11px] font-bold">grunt</span>
                  </div>
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">Navigation</p>
                  {["Home"].map((item) => (
                    <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-gray-300"></div>
                      {item}
                    </div>
                  ))}
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-2 mb-1">Services</p>
                  {["Start Your Business", "Market Research"].map((item) => (
                    <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-gray-300"></div>
                      {item}
                    </div>
                  ))}
                  <div className="text-[10px] text-violet-700 font-semibold bg-violet-50 py-0.5 px-1.5 rounded flex items-center gap-1">
                    <div className="w-2 h-2 rounded-sm bg-violet-400"></div>
                    Build An App
                  </div>
                  <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-2 mb-1">My Website</p>
                  {["Your Website Activity", "Website Diagnosis"].map((item) => (
                    <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-gray-300"></div>
                      {item}
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 px-5 py-5 flex flex-col items-center text-center">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-violet-50 border border-violet-200 text-violet-700 text-[10px] font-medium px-3 py-1 rounded-full mb-3">
                    <span>⚡</span> Launch your app in 90 mins
                  </div>

                  <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">Apps You Can Build</h3>
                  <p className="text-gray-500 text-[11px] mb-4">Describe what your business needs. AI builds it for you.</p>

                  {/* Input */}
                  <div className="w-full mb-3">
                    <p className="text-gray-700 text-[11px] font-medium mb-1.5">I want to build an app that</p>
                    <div className="w-full border-b-2 border-violet-400 pb-1">
                      <span className="typewriter-text text-gray-600 text-[11px]">lets tenants submit repair requests</span>
                      <span className="typewriter-cursor"></span>
                    </div>
                  </div>

                  <div className="w-full bg-violet-600 text-white text-[11px] font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1 mb-4">
                    Next — Add Details →
                  </div>

                  {/* App cards */}
                  <div className="w-full text-left">
                    <p className="text-[10px] font-semibold text-gray-700 mb-0.5">Apps You Can Build</p>
                    <p className="text-[9px] text-gray-400 mb-2">Click any to get started</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { icon: "☕", label: "Loyalty Rewards", desc: "Stamp card & points", bg: "bg-orange-50" },
                        { icon: "✂️", label: "Salon Waitlist", desc: "Join the queue by phone", bg: "bg-pink-50" },
                        { icon: "📍", label: "Live Tracker", desc: "Real-time GPS location", bg: "bg-emerald-50" },
                      ].map((app) => (
                        <div key={app.label} className={`${app.bg} rounded-lg p-2`}>
                          <div className="text-base mb-1">{app.icon}</div>
                          <p className="text-[10px] font-semibold text-gray-800 leading-tight mb-0.5">{app.label}</p>
                          <p className="text-[9px] text-gray-500 leading-tight">{app.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ChatGPT vs Grunt Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why not just use ChatGPT?</p>
            <h2 className="font-bold tracking-tight text-3xl md:text-5xl text-gray-900 mb-4">
              ChatGPT gives you advice.
              <span className="block text-orange-500">Grunt gets it done.</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">ChatGPT is a great assistant. But it can't click buttons, send messages, or launch your app. Grunt can.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Get customers */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Get Customers</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">"To get customers, try posting on Instagram, running Facebook ads, building an email list, and engaging in community forums..."</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">Just text. No action taken.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-[11px] text-gray-700">WhatsApp campaign sent to 340 leads</span>
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-[11px] text-gray-700">AI follows up automatically</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Real customers. Real conversations.</span>
                </div>
              </div>
            </div>

            {/* Build your website */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Build Your Website</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <div className="bg-gray-900 rounded-lg p-2.5 font-mono text-[10px] text-green-400 leading-relaxed">
                  <span className="text-gray-500">{"<html>"}</span><br />
                  <span className="text-blue-400 ml-2">{"<head>..."}</span><br />
                  <span className="text-gray-500 ml-2">{"<body>..."}</span><br />
                  <span className="text-gray-600 text-[9px] mt-1 block">Copy this and host it yourself...</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">You still need to host it yourself.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="bg-white rounded-lg border border-emerald-100 overflow-hidden">
                  <div className="bg-gray-900 px-3 py-1.5 flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[10px] text-gray-400">yourstore.grunt.co</span>
                    <div className="ml-auto flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[9px] text-emerald-400">Live</span>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-[10px] font-bold text-gray-900">Your Store</p>
                    <p className="text-[9px] text-gray-400">Published in 60 seconds</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Live on the internet. Done.</span>
                </div>
              </div>
            </div>

            {/* Launch your app */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Launch Your App</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <div className="space-y-1.5">
                  {["1. Create an Apple developer account", "2. Build your app in Xcode", "3. Configure signing certs", "4. Submit via App Store Connect..."].map((s, i) => (
                    <p key={i} className="text-[10px] text-gray-500">{s}</p>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">Instructions only. No app built.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="bg-white rounded-xl border border-emerald-100 p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-base font-bold">A</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-gray-900">YourApp</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[10px] text-emerald-600 font-medium">Submitted to App Store</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Real app. In the App Store.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fewer tools section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-purple-400 mb-4 tracking-wide">Everything included</p>
          <h2 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
            Why pay for<br />multiple tools?
          </h2>
          <p className="text-gray-400 text-lg mb-16">Replace 7 subscriptions with one simple plan.</p>

          {/* Scattered badges */}
          <div className="relative h-52 sm:h-56 mb-16 select-none">
            {[
              { label: "Website Builder", price: "$20",  bg: "bg-purple-600",  style: { left: "2%",  top: "55%", transform: "rotate(-8deg)" } },
              { label: "SEO Tools",       price: "$249", bg: "bg-orange-500",  style: { left: "22%", top: "10%", transform: "rotate(4deg)"  } },
              { label: "Logo Design",     price: "$13",  bg: "bg-orange-400",  style: { left: "38%", top: "38%", transform: "rotate(-5deg)" } },
              { label: "AI Chat",         price: "$24",  bg: "bg-emerald-600", style: { left: "30%", top: "62%", transform: "rotate(6deg)"  } },
              { label: "Lead Gen",        price: "$49",  bg: "bg-red-500",     style: { left: "60%", top: "20%", transform: "rotate(-6deg)" } },
              { label: "Analytics",       price: "$19",  bg: "bg-purple-500",  style: { left: "64%", top: "55%", transform: "rotate(8deg)"  } },
              { label: "Email Marketing", price: "$20",  bg: "bg-orange-500",  style: { left: "82%", top: "38%", transform: "rotate(-4deg)" } },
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
        </div>
      </section>



      {/* Integrations Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Works where you already sell.
            </h2>
            <p className="text-gray-400 italic text-lg">Just connect your store. Grunt handles the rest.</p>
          </div>

          <div className="mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 text-center mb-6">E-Commerce Platforms</p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { icon: SiShopify, name: "Shopify", color: "#95BF47" },
                { icon: SiWoo, name: "WooCommerce", color: "#96588A" },
                { icon: SiBigcommerce, name: "BigCommerce", color: "#121118" },
                { icon: SiMagento, name: "Magento", color: "#EE672F" },
                { icon: SiSquarespace, name: "Squarespace", color: "#000000" },
                { icon: SiWordpress, name: "WordPress", color: "#21759B" },
              ].map((platform) => (
                <div key={platform.name} className="flex flex-col items-center gap-2 group">
                  <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center group-hover:border-gray-300 group-hover:shadow-sm transition-all">
                    <platform.icon className="w-7 h-7" style={{ color: platform.color }} />
                  </div>
                  <span className="text-xs text-gray-500 font-medium">{platform.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-gray-400 text-center mb-6">Channels & Ecosystem</p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { icon: SiWhatsapp, name: "WhatsApp", color: "#25D366" },
                { icon: SiMeta, name: "Meta", color: "#0081FB" },
                { icon: SiInstagram, name: "Instagram", color: "#E4405F" },
                { icon: SiFacebook, name: "Facebook", color: "#1877F2" },
                { icon: SiTiktok, name: "TikTok", color: "#000000" },
                { icon: SiGoogle, name: "Google", color: "#4285F4" },
              ].map((platform) => (
                <div key={platform.name} className="flex flex-col items-center gap-2 group">
                  <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center group-hover:border-gray-300 group-hover:shadow-sm transition-all">
                    <platform.icon className="w-7 h-7" style={{ color: platform.color }} />
                  </div>
                  <span className="text-xs text-gray-500 font-medium">{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Simple Pricing</p>
            <h2 className="font-bold tracking-tight text-4xl sm:text-5xl text-gray-900 mb-4">
              Start free. Scale when<br className="hidden sm:block" /> you're ready.
            </h2>
            <p className="text-gray-500 text-lg">No hidden fees. No long-term contracts. Cancel anytime.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="bg-white rounded-2xl border border-gray-200 p-7 flex flex-col">
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Free</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-bold text-gray-900">$0</span>
                  <span className="text-gray-400 text-sm mb-1">/mo</span>
                </div>
                <p className="text-sm text-gray-500">Try Grunt. No card needed.</p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  "Market Research Essentials",
                  "Launch 1 Business",
                  "1 Logo Design",
                  "2 Social Posts / Month",
                  "Sales Roadmap",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="https://app.getgrunt.co/" target="_blank" rel="noopener noreferrer"
                className="block w-full text-center border border-gray-300 text-gray-700 font-semibold text-sm py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Get Started Free
              </a>
            </div>

            {/* Pro */}
            <div className="bg-[#111111] rounded-2xl border border-[#222] p-7 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">Most Popular</span>
              </div>
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Pro</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-bold text-white">$20</span>
                  <span className="text-gray-500 text-sm mb-1">/mo</span>
                </div>
                <p className="text-sm text-gray-400">Everything you need to launch.</p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  "Market Research Essentials",
                  "Launch 1 Business",
                  "Starter Logo",
                  "Starter Website",
                  "Full Sales Roadmap",
                  "Customer Acquisition Tools",
                  "Conversion Boost Tools",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="https://app.getgrunt.co/" target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-primary text-white font-semibold text-sm py-3 rounded-xl hover:opacity-90 transition-opacity">
                Start Pro
              </a>
            </div>

            {/* Max */}
            <div className="bg-white rounded-2xl border border-gray-200 p-7 flex flex-col">
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Max</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-bold text-gray-900">$99</span>
                  <span className="text-gray-400 text-sm mb-1">/mo</span>
                </div>
                <p className="text-sm text-gray-500">For operators running multiple businesses.</p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {[
                  "Advanced Market Research + AI Insights",
                  "Launch Unlimited Projects",
                  "Multiple Logos & Websites",
                  "Mobile App for Your Business",
                  "AI Sales Agent (Chat, WhatsApp & Email)",
                  "Advanced Analytics Dashboard",
                  "Email Marketing Campaigns",
                  "Full Customer Acquisition Suite",
                  "Priority Support",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="https://app.getgrunt.co/" target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-gray-900 text-white font-semibold text-sm py-3 rounded-xl hover:bg-gray-800 transition-colors">
                Start Max
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">Common Questions</h2>
            <p className="text-gray-600">Everything you need to know about Grunt AI.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {[
              {
                q: "What does Grunt actually help me with?",
                a: "Grunt is a super app for business owners. It helps you find what to sell (Market Research), build your online presence (Grunt Studio), get more customers, and even build a custom app for your business — all from one platform."
              },
              {
                q: "Do I need a website to get started?",
                a: "No. If you don't have a website yet, Grunt Studio lets you create a professional logo, website, and brand in minutes. No designer, no developer, no coding required."
              },
              {
                q: "How does Market Research work?",
                a: "Grunt scans Shopify, TikTok, Instagram, Facebook, Google, and ChatGPT to find trending products with real profit margins — before everyone else catches on. You get actionable opportunities, not just raw data."
              },
              {
                q: "How does Grunt help me get more customers?",
                a: "Grunt connects to your store, watches how visitors behave, and tells you exactly why they're not buying. Then it helps you fix those issues so more visitors convert into paying customers."
              },
              {
                q: "How long does it take to build a custom app?",
                a: "Under 90 minutes. Describe what your business needs in one sentence — Grunt's AI builds, brands, and launches your app. No App Store required, no developers needed."
              },
              {
                q: "Is my data safe?",
                a: "Yes. Grunt uses read-only access where possible and never stores sensitive customer payment information. You control what Grunt can and can't access at all times."
              },
              {
                q: "Do I need to pay for multiple tools to run my business?",
                a: "No — that's exactly why Grunt exists. Most business owners pay $300–$400/month across separate tools for market research, a website builder, analytics, email marketing, and customer chat. Grunt replaces all of them for $19.99/mo. Everything you need to find a product, launch a store, get customers, and grow — in one place."
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-lg font-medium text-gray-900 hover:no-underline py-5 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>


      <FooterGeneral />
    </div>
  );
}
