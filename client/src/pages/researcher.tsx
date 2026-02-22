import { useEffect, useState, useRef } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Eye, Brain, MessageCircle, CheckCircle2, Search, BarChart3, Users, Sparkles, X, Star, ShoppingCart, ArrowDown, Minus } from "lucide-react";

function BehaviorTrackingMockup() {
  const [phase, setPhase] = useState<'tracking' | 'assumptions' | 'popup' | 'answered'>('tracking');
  const [activeSignal, setActiveSignal] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const phaseRef = useRef<'tracking' | 'assumptions' | 'popup' | 'answered'>('tracking');

  const signals = [
    { time: "0:02", label: "Scrolled past pricing", icon: ArrowDown, color: "text-gray-400" },
    { time: "0:05", label: "Returned to product image", icon: Eye, color: "text-amber-500" },
    { time: "0:09", label: "Scrolled to reviews", icon: Search, color: "text-blue-500" },
    { time: "0:14", label: "Scrolled back to pricing", icon: ArrowDown, color: "text-amber-500" },
    { time: "0:18", label: "Hesitation detected", icon: Brain, color: "text-red-500" },
  ];

  useEffect(() => {
    let cancelled = false;
    const runCycle = async () => {
      while (!cancelled) {
        setPhase('tracking');
        phaseRef.current = 'tracking';
        setActiveSignal(0);
        setSelectedOption(null);

        for (let i = 0; i < signals.length; i++) {
          if (cancelled) return;
          setActiveSignal(i);
          await new Promise(r => setTimeout(r, 1800));
        }
        if (cancelled) return;

        setPhase('assumptions');
        phaseRef.current = 'assumptions';
        await new Promise(r => setTimeout(r, 2500));
        if (cancelled) return;

        setPhase('popup');
        phaseRef.current = 'popup';
        await new Promise(r => setTimeout(r, 2000));
        if (cancelled) return;

        setSelectedOption(0);
        setPhase('answered');
        phaseRef.current = 'answered';
        await new Promise(r => setTimeout(r, 3000));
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
          <div className="bg-white rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-400 text-center">yourstore.com/products/premium-backpack</div>
        </div>
      </div>

      <div className="relative">
        <div className="p-5 sm:p-6">
          <div className="flex gap-5">
            <div className="w-24 h-28 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <ShoppingCart className="w-8 h-8 text-gray-300" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm mb-1">Premium Travel Backpack</h4>
              <div className="flex items-center gap-1 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                <span className="text-xs text-gray-400 ml-1">142 reviews</span>
              </div>
              <p className="text-lg font-bold text-gray-900">$189.00</p>
              <p className="text-xs text-gray-400 line-through">$249.00</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="h-2.5 bg-gray-100 rounded-full w-full"></div>
            <div className="h-2.5 bg-gray-100 rounded-full w-4/5"></div>
            <div className="h-2.5 bg-gray-100 rounded-full w-3/5"></div>
          </div>

          <div className="mt-5 flex gap-2">
            <div className="flex-1 bg-gray-900 text-white text-xs font-medium py-2.5 rounded-lg text-center">Add to Cart</div>
            <div className="px-4 border border-gray-200 text-xs text-gray-500 py-2.5 rounded-lg text-center">Wishlist</div>
          </div>
        </div>

        <div className={`transition-all duration-700 ease-out overflow-hidden ${phase === 'assumptions' ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="mx-4 mb-4 bg-purple-50 rounded-xl border border-purple-100 p-4">
            <div className="flex items-center gap-2 mb-2.5">
              <Brain className="w-4 h-4 text-purple-600 animate-pulse" />
              <span className="text-xs font-semibold text-purple-700 uppercase tracking-wider">Grunt is thinking...</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="bg-white rounded-lg px-3 py-2 border border-purple-100 text-purple-800">
                Assumption 1: "This visitor is unsure if the price is worth it"
              </div>
              <div className="bg-white rounded-lg px-3 py-2 border border-purple-100 text-purple-800">
                Assumption 2: "They want more social proof before buying"
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ease-out overflow-hidden ${phase === 'popup' || phase === 'answered' ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="mx-4 mb-4 bg-[#fafaf8] rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-medium mb-3">Hey — did you find what you were looking for?</p>
                <div className="space-y-2">
                  <button
                    className={`w-full text-left text-xs px-3 py-2.5 rounded-lg border transition-all ${
                      selectedOption === 0
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white border-gray-200 text-gray-600'
                    }`}
                  >
                    I'm not sure if the price is worth it
                  </button>
                  <button
                    className={`w-full text-left text-xs px-3 py-2.5 rounded-lg border transition-all ${
                      selectedOption === 1
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white border-gray-200 text-gray-600'
                    }`}
                  >
                    I want to see more reviews from people like me
                  </button>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Other — tell us what's on your mind"
                      className="flex-1 text-xs px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-500 placeholder:text-gray-400"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {phase === 'tracking' && (
          <div className="absolute top-3 right-3">
            <div className="bg-gray-900/90 text-white text-[10px] px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
              <span className="font-mono">{signals[activeSignal]?.time}</span>
              <span className="text-gray-300">·</span>
              <span>{signals[activeSignal]?.label}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InlinePopupDemo() {
  const [phase, setPhase] = useState<'browsing' | 'detecting' | 'popup' | 'answered'>('browsing');

  useEffect(() => {
    const cycle = () => {
      setPhase('browsing');
      setTimeout(() => setPhase('detecting'), 2000);
      setTimeout(() => setPhase('popup'), 3500);
      setTimeout(() => setPhase('answered'), 6000);
      setTimeout(() => setPhase('browsing'), 8500);
    };
    cycle();
    const interval = setInterval(cycle, 9000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <span className="text-xs text-gray-400 mx-auto">Reviews Section</span>
      </div>

      <div className="p-5">
        <div className="space-y-3 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-xs font-medium text-purple-700">SJ</div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-xs text-gray-600">"Great quality but took a while to arrive..."</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-700">MK</div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[1,2,3,4].map(i => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                <Star className="w-2.5 h-2.5 text-gray-300" />
              </div>
              <p className="text-xs text-gray-600">"Decent for the price. Wish it was bigger..."</p>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 ease-out overflow-hidden ${
          phase === 'popup' || phase === 'answered' ? 'max-h-48 opacity-100 mb-4' : 'max-h-0 opacity-0 mb-0'
        }`}>
          <div className="bg-[#fafaf8] rounded-xl border border-gray-200 p-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-medium mb-2.5">Looks like you're checking out reviews. What would help you decide?</p>
                <div className="space-y-1.5">
                  <div className={`text-xs px-3 py-2 rounded-lg border transition-all ${
                    phase === 'answered' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 text-gray-600'
                  }`}>
                    I need to see reviews from people who use it for travel
                  </div>
                  <div className="text-xs px-3 py-2 rounded-lg border bg-white border-gray-200 text-gray-600">
                    I'm worried about durability
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {phase === 'detecting' && (
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
            <Brain className="w-3.5 h-3.5 animate-pulse text-purple-500" />
            <span>Analyzing behavior pattern...</span>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-xs font-medium text-green-700">AL</div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-xs text-gray-600">"Perfect for carry-on. Fits under every seat..."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BottomPopupDemo() {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setSelected(null);
      setTimeout(() => setVisible(true), 2000);
      setTimeout(() => setSelected(1), 4500);
      setTimeout(() => {
        setVisible(false);
        setSelected(null);
      }, 7000);
    };
    cycle();
    const interval = setInterval(cycle, 8500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden relative" style={{ minHeight: 280 }}>
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <span className="text-xs text-gray-400 mx-auto">Checkout Page</span>
      </div>

      <div className="p-5">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-700 font-medium">Order Summary</span>
            <span className="text-sm font-bold text-gray-900">$189.00</span>
          </div>
          <div className="h-px bg-gray-100"></div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>Shipping</span><span>Free</span>
          </div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>Tax</span><span>$15.12</span>
          </div>
          <div className="h-px bg-gray-100"></div>
          <div className="flex justify-between font-bold text-sm">
            <span>Total</span><span>$204.12</span>
          </div>
          <div className="bg-gray-900 text-white text-xs font-medium py-3 rounded-lg text-center mt-3">Complete Purchase</div>
        </div>
      </div>

      <div className={`absolute bottom-0 left-0 right-0 transition-all duration-500 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}>
        <div className="mx-3 mb-3 bg-white rounded-xl border border-gray-200 p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900 font-medium mb-2.5">Before you go — anything holding you back?</p>
              <div className="space-y-1.5">
                <div className={`text-xs px-3 py-2 rounded-lg border transition-all cursor-default ${
                  selected === 0 ? 'bg-gray-900 text-white border-gray-900' : 'bg-gray-50 border-gray-200 text-gray-600'
                }`}>
                  I'm not sure about the return policy
                </div>
                <div className={`text-xs px-3 py-2 rounded-lg border transition-all cursor-default ${
                  selected === 1 ? 'bg-gray-900 text-white border-gray-900' : 'bg-gray-50 border-gray-200 text-gray-600'
                }`}>
                  I want to compare with other options first
                </div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorksFlow() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      icon: Eye,
      title: "Watch",
      description: "Grunt silently tracks scroll depth, hover patterns, revisits, and hesitation signals across every visitor session.",
    },
    {
      icon: Brain,
      title: "Hypothesize",
      description: "The AI compares this visitor's behavior to thousands of others. It generates two assumptions about what's holding them back.",
    },
    {
      icon: MessageCircle,
      title: "Ask",
      description: "At the right moment, a single question appears — inline or from the bottom — with two sharp options and a free-text field.",
    },
    {
      icon: BarChart3,
      title: "Learn",
      description: "Responses feed back into the system. Grunt gets smarter, assumptions get sharper, and your store starts fixing itself.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {steps.map((step, i) => (
        <div
          key={i}
          className={`rounded-2xl p-6 border transition-all duration-500 ${
            i === activeStep
              ? 'bg-gray-900 text-white border-gray-900 shadow-lg scale-[1.02]'
              : 'bg-white text-gray-900 border-gray-200'
          }`}
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
            i === activeStep ? 'bg-white/20' : 'bg-gray-100'
          }`}>
            <step.icon className={`w-5 h-5 ${i === activeStep ? 'text-white' : 'text-gray-600'}`} />
          </div>
          <div className={`text-xs font-medium uppercase tracking-widest mb-2 ${
            i === activeStep ? 'text-gray-300' : 'text-gray-400'
          }`}>
            Step {i + 1}
          </div>
          <h4 className={`font-semibold text-lg mb-2 ${i === activeStep ? 'text-white' : 'text-gray-900'}`}>
            {step.title}
          </h4>
          <p className={`text-sm leading-relaxed ${i === activeStep ? 'text-gray-300' : 'text-gray-500'}`}>
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    { feature: "Feels like a conversation", researcher: true, chatbot: false, popup: false },
    { feature: "Non-intrusive", researcher: true, chatbot: false, popup: false },
    { feature: "Context-aware (knows what visitor did)", researcher: true, chatbot: false, popup: false },
    { feature: "Only asks 1–2 questions", researcher: true, chatbot: false, popup: true },
    { feature: "Appears inline (doesn't cover content)", researcher: true, chatbot: false, popup: false },
    { feature: "Learns from every interaction", researcher: true, chatbot: true, popup: false },
    { feature: "Doesn't need a human operator", researcher: true, chatbot: false, popup: true },
    { feature: "Visitors actually respond", researcher: true, chatbot: false, popup: false },
  ];

  return (
    <div className="overflow-x-auto">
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
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gray-100">
              <td className="text-sm text-gray-700 py-3 pr-4">{row.feature}</td>
              <td className="text-center py-3 px-4">
                {row.researcher ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" />
                ) : (
                  <Minus className="w-5 h-5 text-gray-300 inline-block" />
                )}
              </td>
              <td className="text-center py-3 px-4">
                {row.chatbot ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" />
                ) : (
                  <Minus className="w-5 h-5 text-gray-300 inline-block" />
                )}
              </td>
              <td className="text-center py-3 px-4">
                {row.popup ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 inline-block" />
                ) : (
                  <Minus className="w-5 h-5 text-gray-300 inline-block" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ResearcherPage() {
  useEffect(() => {
    document.title = "Grunt Researcher 2.0 — Talk to Your Visitors Without Annoying Them";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium uppercase tracking-widest text-gray-400 mb-4">New Feature</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Grunt Researcher 2.0
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-4">
            A research agent that watches how visitors behave on your site, figures out what's stopping them, and asks one sharp question at exactly the right moment.
          </p>
          <p className="text-base text-gray-400 max-w-xl mx-auto leading-relaxed mb-10">
            Not a chatbot. Not a survey popup. Think of it like a store owner who notices you looking confused — and walks over to help.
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

      <section className="pb-20 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            <BehaviorTrackingMockup />
          </div>
          <p className="text-center text-sm text-gray-400 mt-6 max-w-md mx-auto">
            Grunt watches the visitor scroll up and down between price and reviews — then asks the right question at the right time.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              How it works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Four steps. No setup. No human operators needed.
            </p>
          </div>
          <HowItWorksFlow />
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Two ways to show up
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Grunt Researcher appears naturally — either inline within the page content or from the bottom of the screen. Never blocks what the visitor is doing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Inline mode</h3>
                <p className="text-sm text-gray-500">Appears right where the visitor stopped scrolling. Content gently pushes down to make room. Feels like it was always part of the page.</p>
              </div>
              <InlinePopupDemo />
            </div>
            <div>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Bottom slide-up</h3>
                <p className="text-sm text-gray-500">Slides up from the bottom center. Doesn't cover the main content. Easy to dismiss, easy to answer. Like a gentle tap on the shoulder.</p>
              </div>
              <BottomPopupDemo />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                It's like a store owner walking up to you
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                When you walk into a clothes store and look a bit lost, the owner doesn't hand you a 10-question survey. They don't open a chat window. They just walk up and say:
              </p>
              <div className="bg-[#f8f6f1] rounded-xl p-6 mb-6">
                <p className="text-gray-900 font-medium italic">"Hey there, can I help you find something?"</p>
              </div>
              <p className="text-gray-500 leading-relaxed mb-6">
                And you either say:
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <p className="text-gray-700">"Yeah, I'm looking for a jacket that works for both the office and weekends..."</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <p className="text-gray-700">"No thanks, just browsing."</p>
                </div>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Either way, you don't feel annoyed. That's what Grunt Researcher does — but for every visitor on your website, 24/7, at scale.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900 text-sm">What Grunt sees</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                    <span className="text-gray-600">Visitor scrolled to reviews 3 times</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                    <span className="text-gray-600">Hovered on "24 people bought this today" for 6 seconds</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                    <span className="text-gray-600">Mouse moving toward browser back button</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-gray-300" />
              </div>
              <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold text-gray-900 text-sm">What Grunt assumes</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="bg-white rounded-lg px-3 py-2 border border-gray-200">
                    <span className="text-gray-700">1. "This visitor needs more social proof to feel confident buying"</span>
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 border border-gray-200">
                    <span className="text-gray-700">2. "This visitor is comparing with another product"</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-gray-300" />
              </div>
              <div className="bg-gray-900 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-5 h-5 text-gray-300" />
                  <span className="font-semibold text-sm">What Grunt asks</span>
                </div>
                <p className="text-sm text-gray-300 mb-3">"Hey — what would help you decide?"</p>
                <div className="space-y-1.5">
                  <div className="text-xs bg-white/10 rounded-lg px-3 py-2 text-gray-200">I couldn't find enough reviews from people like me</div>
                  <div className="text-xs bg-white/10 rounded-lg px-3 py-2 text-gray-200">I'm comparing this with another brand</div>
                  <div className="text-xs bg-white/5 rounded-lg px-3 py-2 text-gray-400 italic">Other — type your answer</div>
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
              Not a chatbot. Not a popup survey.
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Grunt Researcher is a new category. Here's how it's different from the tools you've already tried.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
            <ComparisonTable />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              What you get back
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Every response feeds into your Grunt dashboard. No more guessing why people aren't buying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Real reasons people leave</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Not click data. Not heatmaps. Actual words from actual visitors explaining why they didn't buy. Aggregated and prioritized.
              </p>
            </div>
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Assumptions that improve</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Every interaction trains the model. Grunt's assumptions get sharper over time — asking better questions, at better moments.
              </p>
            </div>
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Feedback that fixes itself</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                When enough visitors say the same thing, Grunt doesn't just report it — it deploys the fix. More reviews, clearer pricing, better copy. Automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Example scenarios
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 1</span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-3">Visitor scrolling up and down between photos and reviews</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Eye className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt sees:</strong> 4 scroll reversals between product gallery and reviews section. Dwell time on reviews: 12 seconds. No add-to-cart.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Brain className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt assumes:</strong> Visitor wants social proof but can't find it. Or, the product photos don't match expectations.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-gray-900 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt asks:</strong> "Hey, did you find what you were looking for?"</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600 mr-2">I couldn't find enough proof this actually works</div>
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600">The photos don't show what I need to see</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 2</span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-3">Visitor added to cart but stalled at checkout</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Eye className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt sees:</strong> Checkout page loaded 45 seconds ago. No scroll. Mouse idle near the total price. Tab still active.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Brain className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt assumes:</strong> Price shock. Or, uncertainty about return policy / shipping time.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-gray-900 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt asks:</strong> "Before you go — anything holding you back?"</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600 mr-2">I'm not sure about the return policy</div>
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600">Shipping is too expensive</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Scenario 3</span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-3">Visitor bouncing between two product pages</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Eye className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt sees:</strong> Visitor has viewed Product A and Product B three times each in the last 2 minutes. Comparing specs sections. No add-to-cart on either.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Brain className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt assumes:</strong> Can't decide between two options. Or, doesn't understand the difference between them.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MessageCircle className="w-4 h-4 text-gray-900 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600"><strong>Grunt asks:</strong> "Having trouble picking? What matters most to you?"</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600 mr-2">I can't tell the difference between these two</div>
                    <div className="inline-block text-xs bg-gray-100 px-3 py-2 rounded-lg text-gray-600">I'm looking for the best one for travel</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Stop guessing. Start listening.
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Your visitors know exactly why they're not buying. Grunt Researcher just gives them a way to tell you — without feeling like they're filling out a form.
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
