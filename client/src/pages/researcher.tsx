import { useEffect, useState, useRef } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Eye, Brain, MessageCircle, CheckCircle2, Search, BarChart3, Sparkles, Star, ShoppingCart, ArrowDown, Minus, Layers, Target, Activity, Wrench, TrendingUp } from "lucide-react";

function PipelineMockup() {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 5);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nodes = [
    {
      icon: Eye,
      label: "Behavior Tracker",
      detail: "Scroll patterns, hover zones, exit signals",
      data: "Visitor #4,291 scrolled between price and reviews 4 times",
      color: "bg-amber-50 border-amber-200",
      iconColor: "text-amber-600",
    },
    {
      icon: MessageCircle,
      label: "Researcher",
      detail: "One question, two assumptions, real words",
      data: '"I\'m not sure the price is worth it"',
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      icon: Activity,
      label: "Session Analyzer",
      detail: "Patterns across 10,000+ sessions",
      data: "62% of bouncers share this exact behavior pattern",
      color: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600",
    },
    {
      icon: Brain,
      label: "Diagnosis Engine",
      detail: "Combines all signals into one finding",
      data: "Finding: Price is shown before value proposition. Visitors see cost before understanding why it's worth it.",
      color: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-600",
    },
    {
      icon: Wrench,
      label: "Auto-Fix",
      detail: "Deploys the change automatically",
      data: "Deployed: Moved benefits section above pricing. Testing against control.",
      color: "bg-gray-900 border-gray-900",
      iconColor: "text-white",
    },
  ];

  return (
    <div className="space-y-3">
      {nodes.map((node, i) => (
        <div
          key={i}
          className={`rounded-xl border transition-all duration-500 overflow-hidden ${
            i === activeNode
              ? `${node.color} shadow-md`
              : 'bg-white border-gray-100 opacity-60'
          } ${i === 4 && i === activeNode ? '!bg-gray-900 !text-white' : ''}`}
        >
          <div className="p-4 flex items-start gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
              i === activeNode && i === 4 ? 'bg-white/20' :
              i === activeNode ? 'bg-white shadow-sm' : 'bg-gray-50'
            }`}>
              <node.icon className={`w-4.5 h-4.5 ${i === activeNode ? node.iconColor : 'text-gray-400'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-sm font-semibold ${i === activeNode && i === 4 ? 'text-white' : 'text-gray-900'}`}>{node.label}</span>
                {i === 1 && <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded font-medium">NEW</span>}
              </div>
              <p className={`text-xs mb-1.5 ${i === activeNode && i === 4 ? 'text-gray-400' : 'text-gray-400'}`}>{node.detail}</p>
              <div className={`transition-all duration-500 overflow-hidden ${
                i === activeNode ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <p className={`text-xs leading-relaxed ${
                  i === activeNode && i === 4 ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {node.data}
                </p>
              </div>
            </div>
            {i < nodes.length - 1 && i === activeNode && (
              <div className="flex-shrink-0 mt-2">
                <ArrowDown className={`w-4 h-4 ${i === 4 ? 'text-gray-400' : 'text-gray-300'} animate-bounce`} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ResearcherInteractionMockup() {
  const [phase, setPhase] = useState<'tracking' | 'assumptions' | 'popup' | 'answered'>('tracking');
  const [activeSignal, setActiveSignal] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const signals = [
    { time: "0:02", label: "Scrolled past pricing" },
    { time: "0:05", label: "Returned to product image" },
    { time: "0:09", label: "Scrolled to reviews" },
    { time: "0:14", label: "Scrolled back to pricing" },
    { time: "0:18", label: "Hesitation detected" },
  ];

  useEffect(() => {
    let cancelled = false;
    const runCycle = async () => {
      while (!cancelled) {
        setPhase('tracking');
        setActiveSignal(0);
        setSelectedOption(null);

        for (let i = 0; i < signals.length; i++) {
          if (cancelled) return;
          setActiveSignal(i);
          await new Promise(r => setTimeout(r, 1600));
        }
        if (cancelled) return;

        setPhase('assumptions');
        await new Promise(r => setTimeout(r, 2200));
        if (cancelled) return;

        setPhase('popup');
        await new Promise(r => setTimeout(r, 1800));
        if (cancelled) return;

        setSelectedOption(0);
        setPhase('answered');
        await new Promise(r => setTimeout(r, 2500));
      }
    };
    runCycle();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-white rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-400 text-center">yourstore.com/products/backpack</div>
        </div>
      </div>

      <div className="relative">
        <div className="p-5">
          <div className="flex gap-4">
            <div className="w-20 h-24 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <ShoppingCart className="w-6 h-6 text-gray-300" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm mb-1">Travel Backpack</h4>
              <div className="flex items-center gap-1 mb-1.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                <span className="text-[10px] text-gray-400 ml-1">142</span>
              </div>
              <p className="text-base font-bold text-gray-900">$189.00</p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-2 bg-gray-100 rounded-full w-full"></div>
            <div className="h-2 bg-gray-100 rounded-full w-3/4"></div>
          </div>
          <div className="mt-4 bg-gray-900 text-white text-xs font-medium py-2.5 rounded-lg text-center">Add to Cart</div>
        </div>

        <div className={`transition-all duration-600 ease-out overflow-hidden ${phase === 'assumptions' ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="mx-4 mb-3 bg-purple-50 rounded-xl border border-purple-100 p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Brain className="w-3.5 h-3.5 text-purple-600 animate-pulse" />
              <span className="text-[10px] font-semibold text-purple-700 uppercase tracking-wider">Thinking...</span>
            </div>
            <div className="space-y-1 text-[11px]">
              <div className="bg-white rounded-md px-2.5 py-1.5 border border-purple-100 text-purple-800">
                1. "Visitor is unsure the price is worth it"
              </div>
              <div className="bg-white rounded-md px-2.5 py-1.5 border border-purple-100 text-purple-800">
                2. "Wants more social proof before buying"
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-600 ease-out overflow-hidden ${phase === 'popup' || phase === 'answered' ? 'max-h-52 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="mx-4 mb-3 bg-[#fafaf8] rounded-xl border border-gray-200 p-3 shadow-sm">
            <div className="flex items-start gap-2.5">
              <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-900 font-medium mb-2">Did you find what you were looking for?</p>
                <div className="space-y-1.5">
                  <div className={`text-[11px] px-2.5 py-2 rounded-lg border transition-all ${
                    selectedOption === 0 ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 text-gray-600'
                  }`}>I'm not sure the price is worth it</div>
                  <div className={`text-[11px] px-2.5 py-2 rounded-lg border transition-all ${
                    selectedOption === 1 ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 text-gray-600'
                  }`}>I want more reviews from people like me</div>
                  <input type="text" placeholder="Other..." className="w-full text-[11px] px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-500 placeholder:text-gray-400" readOnly />
                </div>
              </div>
            </div>
          </div>
        </div>

        {phase === 'tracking' && (
          <div className="absolute top-3 right-3">
            <div className="bg-gray-900/90 text-white text-[10px] px-2 py-1 rounded-lg flex items-center gap-1.5 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
              <span className="font-mono">{signals[activeSignal]?.time}</span>
              <span className="text-gray-400">·</span>
              <span>{signals[activeSignal]?.label}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function OutputDashboardMockup() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="border-b border-gray-200 px-5 pt-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded bg-gray-900 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-900">Grunt Intelligence Report</span>
          <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full font-medium ml-auto">Live</span>
        </div>
        <div className="flex gap-4">
          {['Combined Diagnosis', 'Visitor Feedback', 'Auto-Fixes'].map((tab, i) => (
            <button
              key={i}
              className={`text-xs pb-2.5 border-b-2 transition-all ${
                i === activeTab ? 'border-gray-900 text-gray-900 font-medium' : 'border-transparent text-gray-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {activeTab === 0 && (
          <div className="space-y-4">
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Primary Finding</p>
                  <p className="text-sm text-gray-600">Visitors see the price before understanding the value. 62% of bouncers hovered on $189 for 6+ seconds without scrolling to benefits first.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Eye className="w-3 h-3 text-gray-400" />
                  <span className="text-[10px] text-gray-400">Behavior</span>
                </div>
                <p className="text-lg font-bold text-gray-900">4.2x</p>
                <p className="text-[10px] text-gray-500">avg scroll reversals</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <MessageCircle className="w-3 h-3 text-blue-400" />
                  <span className="text-[10px] text-gray-400">Researcher</span>
                </div>
                <p className="text-lg font-bold text-gray-900">73%</p>
                <p className="text-[10px] text-gray-500">cited price concern</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Activity className="w-3 h-3 text-purple-400" />
                  <span className="text-[10px] text-gray-400">Sessions</span>
                </div>
                <p className="text-lg font-bold text-gray-900">2,847</p>
                <p className="text-[10px] text-gray-500">analyzed this week</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-400">Sources:</span>
              <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-[10px]">Behavior Tracker</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px]">Researcher</span>
              <span className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded text-[10px]">Session Analyzer</span>
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-500">Top reasons visitors didn't buy</span>
              <span className="text-[10px] text-gray-400">Last 7 days</span>
            </div>
            {[
              { reason: "Not sure the price is worth it", pct: 73, count: 184 },
              { reason: "Wanted more reviews from similar people", pct: 48, count: 121 },
              { reason: "Couldn't find the return policy", pct: 31, count: 78 },
              { reason: "Comparing with another brand", pct: 22, count: 56 },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-700">{item.reason}</span>
                  <span className="text-xs font-bold text-gray-900">{item.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-900 rounded-full transition-all" style={{ width: `${item.pct}%` }}></div>
                </div>
                <span className="text-[10px] text-gray-400 mt-1 block">{item.count} responses</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-3">
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800">Auto-Fix Deployed</span>
                <span className="text-[10px] text-emerald-600 ml-auto">2 hours ago</span>
              </div>
              <p className="text-sm text-gray-700 mb-2">Moved value proposition and customer testimonials above the pricing section.</p>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="text-gray-400">Based on:</span>
                <span className="text-emerald-700">73% price concern from Researcher</span>
                <span className="text-emerald-700">+ 4.2x scroll reversals</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-gray-600" />
                <span className="text-xs font-semibold text-gray-800">Monitoring Results</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <div className="text-center">
                  <p className="text-xl font-bold text-emerald-600">+24%</p>
                  <p className="text-[10px] text-gray-500">add-to-cart rate</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900">-38%</p>
                  <p className="text-[10px] text-gray-500">bounce rate</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResearcherPage() {
  useEffect(() => {
    document.title = "Grunt Researcher 2.0 — The Missing Piece in Your Customer Intelligence";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">New in the Grunt Suite</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Grunt Researcher 2.0
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-4">
            The only signal you're missing is the one your visitors could tell you themselves. Researcher adds their actual words to everything Grunt already knows — and the entire system gets smarter.
          </p>
          <p className="text-base text-gray-400 max-w-xl mx-auto leading-relaxed mb-10">
            One question. Two sharp guesses. Fed directly into Grunt's diagnosis engine alongside behavior data, session analysis, and auto-fix deployment.
          </p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            size="lg"
          >
            Try it free
          </Button>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-gray-400 block mb-3">The full pipeline</span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                Researcher is one node in a bigger brain
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Grunt already watches what visitors do. Researcher adds why they do it. Both signals feed into the same diagnosis engine — producing findings that are backed by both data and real human words.
              </p>
              <PipelineMockup />
            </div>
            <div className="lg:sticky lg:top-28">
              <span className="text-xs font-medium uppercase tracking-widest text-gray-400 block mb-3">What you see</span>
              <OutputDashboardMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              What the visitor experiences
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Think of a store owner who notices you looking lost and walks over to ask if you need help. Not a chatbot. Not a survey. Just one sharp question at the right moment — that you can answer or ignore.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-sm mx-auto lg:mx-0 w-full">
              <ResearcherInteractionMockup />
              <p className="text-center text-xs text-gray-400 mt-4">Watches behavior, makes two guesses, asks one question.</p>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">It appears where they stopped</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Researcher shows up inline — right in the section the visitor is stuck on. Content gently pushes down. Or it slides up from the bottom of the screen. Either way, it feels like part of the page, not an interruption.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Two assumptions, not twenty questions</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Grunt already knows what this visitor did on the page. It uses that behavior to generate two sharp assumptions about what's holding them back — plus an open field if neither is right. One tap and they're done.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">The answer feeds the entire system</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  This isn't feedback that sits in a spreadsheet. The visitor's response goes directly into Grunt's diagnosis engine — where it's combined with scroll data, session patterns, and behavioral signals from thousands of other visitors to produce one clear finding.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy to ignore</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Visitors can scroll right past it. No blocking modals. No chat bubbles following them around. If they don't want to answer, they don't answer. Just like saying "no thanks, just looking" in a store.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Before Researcher vs. After Researcher
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Without Researcher, Grunt sees what visitors do but has to infer why. With Researcher, it knows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Eye className="w-4 h-4 text-gray-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">Without Researcher</h3>
                  <p className="text-[10px] text-gray-400">Behavior data only</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-medium text-gray-500 mb-1">Grunt sees:</p>
                  <p className="text-sm text-gray-700">62% of visitors hover on the price for 6+ seconds, then scroll to reviews, then leave.</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                  <p className="text-xs font-medium text-amber-600 mb-1">Grunt guesses:</p>
                  <p className="text-sm text-gray-700">Probably a price concern. Or maybe they didn't find the right reviews. Or maybe the product images weren't convincing. <span className="text-amber-600 font-medium">3 possible causes.</span></p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-medium text-gray-500 mb-1">Grunt deploys:</p>
                  <p className="text-sm text-gray-700">A/B test across all 3 hypotheses. Takes <span className="font-medium">2–3 weeks</span> to get enough data to pick the winner.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-gray-900">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">With Researcher</h3>
                  <p className="text-[10px] text-gray-400">Behavior + direct feedback combined</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-medium text-gray-500 mb-1">Grunt sees:</p>
                  <p className="text-sm text-gray-700">Same behavior pattern — price hover, review scroll, bounce.</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <p className="text-xs font-medium text-blue-600 mb-1">Researcher confirms:</p>
                  <p className="text-sm text-gray-700">73% of those visitors chose "I'm not sure the price is worth it." <span className="text-blue-600 font-medium">1 clear cause.</span></p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                  <p className="text-xs font-medium text-emerald-600 mb-1">Grunt deploys:</p>
                  <p className="text-sm text-gray-700">One targeted fix — move value proposition above price. Confident. Deployed in <span className="font-medium">48 hours</span>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Example scenarios
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              How Researcher works alongside the rest of the Grunt suite.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-[#f8f6f1] rounded-2xl p-6 sm:p-8 border border-gray-200">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 1</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-4">Visitor stuck between product photos and reviews</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-gray-500">Behavior Tracker</span>
                  </div>
                  <p className="text-sm text-gray-600">4 scroll reversals between gallery and reviews. 12s dwell on reviews. No add-to-cart.</p>
                </div>
                <div className="bg-white rounded-xl p-4 border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-blue-600">Researcher</span>
                  </div>
                  <p className="text-sm text-gray-600">Asked: "Did you find what you were looking for?"</p>
                  <p className="text-sm text-gray-900 font-medium mt-1">"I couldn't find enough proof this works"</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-medium text-gray-500">Combined Diagnosis</span>
                  </div>
                  <p className="text-sm text-gray-600">Social proof is weak. Deploy UGC testimonials above the fold. <span className="text-emerald-600 font-medium">Confidence: 91%</span></p>
                </div>
              </div>
            </div>

            <div className="bg-[#f8f6f1] rounded-2xl p-6 sm:p-8 border border-gray-200">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 2</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-4">Visitor stalls at checkout</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-gray-500">Behavior Tracker</span>
                  </div>
                  <p className="text-sm text-gray-600">Checkout loaded 45s ago. No scroll. Mouse idle near total price. Tab still active.</p>
                </div>
                <div className="bg-white rounded-xl p-4 border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-blue-600">Researcher</span>
                  </div>
                  <p className="text-sm text-gray-600">Asked: "Anything holding you back?"</p>
                  <p className="text-sm text-gray-900 font-medium mt-1">"I'm not sure about the return policy"</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-medium text-gray-500">Combined Diagnosis</span>
                  </div>
                  <p className="text-sm text-gray-600">Return policy is buried. Surface "Free 30-day returns" badge on checkout. <span className="text-emerald-600 font-medium">Confidence: 88%</span></p>
                </div>
              </div>
            </div>

            <div className="bg-[#f8f6f1] rounded-2xl p-6 sm:p-8 border border-gray-200">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 3</span>
              <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-4">Visitor bouncing between two products</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-gray-500">Behavior Tracker</span>
                  </div>
                  <p className="text-sm text-gray-600">Product A and Product B viewed 3 times each in 2 minutes. Comparing specs. No add-to-cart.</p>
                </div>
                <div className="bg-white rounded-xl p-4 border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-blue-600">Researcher</span>
                  </div>
                  <p className="text-sm text-gray-600">Asked: "Having trouble picking?"</p>
                  <p className="text-sm text-gray-900 font-medium mt-1">"I can't tell the difference between these two"</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-medium text-gray-500">Combined Diagnosis</span>
                  </div>
                  <p className="text-sm text-gray-600">Product differentiation is unclear. Deploy comparison table on product pages. <span className="text-emerald-600 font-medium">Confidence: 85%</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Not a chatbot. Not a survey. A research node.
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Chatbots try to sell. Survey popups try to interrogate. Researcher just listens — and feeds what it learns into the system that actually fixes your store.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-sm font-medium text-gray-500 py-3 pr-4"></th>
                  <th className="text-center text-sm font-semibold text-gray-900 py-3 px-4">Grunt Researcher</th>
                  <th className="text-center text-sm font-medium text-gray-500 py-3 px-4">Chatbots</th>
                  <th className="text-center text-sm font-medium text-gray-500 py-3 px-4">Survey Popups</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Feeds into a diagnosis system", researcher: true, chatbot: false, popup: false },
                  { feature: "Context-aware (knows what visitor did)", researcher: true, chatbot: false, popup: false },
                  { feature: "Only asks 1–2 questions", researcher: true, chatbot: false, popup: true },
                  { feature: "Non-intrusive (no blocking modals)", researcher: true, chatbot: false, popup: false },
                  { feature: "Learns from every interaction", researcher: true, chatbot: true, popup: false },
                  { feature: "Leads to automatic fixes", researcher: true, chatbot: false, popup: false },
                  { feature: "No human operator needed", researcher: true, chatbot: false, popup: true },
                  { feature: "Visitors actually respond", researcher: true, chatbot: false, popup: false },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="text-sm text-gray-700 py-3 pr-4">{row.feature}</td>
                    <td className="text-center py-3 px-4">
                      {row.researcher ? <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" /> : <Minus className="w-5 h-5 text-gray-300 inline-block" />}
                    </td>
                    <td className="text-center py-3 px-4">
                      {row.chatbot ? <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" /> : <Minus className="w-5 h-5 text-gray-300 inline-block" />}
                    </td>
                    <td className="text-center py-3 px-4">
                      {row.popup ? <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" /> : <Minus className="w-5 h-5 text-gray-300 inline-block" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            The missing signal
          </h2>
          <p className="text-gray-400 text-lg mb-4 max-w-xl mx-auto">
            Grunt already sees what your visitors do. Researcher lets them tell you why. Together, your store stops guessing and starts knowing.
          </p>
          <p className="text-gray-500 text-sm mb-10 max-w-lg mx-auto">
            One node. Plugged into the entire Grunt intelligence system. Behavior tracking + direct feedback + session analysis + auto-deployment = findings you can trust.
          </p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8"
            size="lg"
          >
            Try it free
          </Button>
        </div>
      </section>

      <FooterGeneral
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
