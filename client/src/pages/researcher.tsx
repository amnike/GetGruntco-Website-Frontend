import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Eye, Brain, MessageCircle, Sparkles, Star, ShoppingCart, ArrowDown, ArrowRight, Wrench, TrendingUp, CheckCircle2 } from "lucide-react";

function LiveDemo() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      while (!cancelled) {
        setStep(0);
        await new Promise(r => setTimeout(r, 2000));
        if (cancelled) return;
        setStep(1);
        await new Promise(r => setTimeout(r, 2000));
        if (cancelled) return;
        setStep(2);
        await new Promise(r => setTimeout(r, 2000));
        if (cancelled) return;
        setStep(3);
        await new Promise(r => setTimeout(r, 2000));
        if (cancelled) return;
        setStep(4);
        await new Promise(r => setTimeout(r, 3000));
      }
    };
    run();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-4 lg:gap-6 items-center">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <span className="text-[10px] text-gray-400 mx-auto">yourstore.com</span>
          </div>
          <div className="p-4">
            <div className="flex gap-3 mb-3">
              <div className="w-16 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="w-5 h-5 text-gray-300" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-900 mb-1">Travel Backpack</p>
                <div className="flex gap-0.5 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-2 h-2 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm font-bold text-gray-900">$189</p>
              </div>
            </div>

            <div className={`transition-all duration-500 overflow-hidden ${step >= 1 ? 'max-h-8 opacity-100 mb-2' : 'max-h-0 opacity-0'}`}>
              <div className="flex items-center gap-1.5 text-[10px] text-amber-600">
                <Eye className="w-3 h-3" />
                <span>Visitor scrolled between price and reviews 4 times</span>
              </div>
            </div>

            <div className={`transition-all duration-500 overflow-hidden ${step >= 2 ? 'max-h-12 opacity-100 mb-2' : 'max-h-0 opacity-0'}`}>
              <div className="flex items-center gap-1.5 text-[10px] text-purple-600">
                <Brain className="w-3 h-3 animate-pulse" />
                <span>Grunt thinks they're unsure about the price</span>
              </div>
            </div>

            <div className={`transition-all duration-500 overflow-hidden ${step >= 3 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="bg-[#fafaf8] rounded-lg border border-gray-200 p-3">
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-2.5 h-2.5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] text-gray-900 font-medium mb-1.5">Did you find what you needed?</p>
                    <div className={`text-[10px] px-2 py-1.5 rounded border transition-all ${
                      step >= 4 ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 text-gray-600'
                    }`}>Not sure the price is worth it</div>
                    <div className="text-[10px] px-2 py-1.5 rounded border bg-white border-gray-200 text-gray-600 mt-1">Want more reviews first</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center gap-2">
          <ArrowRight className={`w-5 h-5 transition-all duration-500 ${step >= 4 ? 'text-gray-900' : 'text-gray-200'}`} />
          <span className={`text-[10px] transition-all duration-500 ${step >= 4 ? 'text-gray-500' : 'text-gray-300'}`}>feeds into</span>
        </div>
        <div className="flex lg:hidden justify-center">
          <ArrowDown className={`w-5 h-5 transition-all duration-500 ${step >= 4 ? 'text-gray-900' : 'text-gray-200'}`} />
        </div>

        <div className={`bg-white rounded-2xl border transition-all duration-500 shadow-sm overflow-hidden ${step >= 4 ? 'border-gray-900' : 'border-gray-200 opacity-40'}`}>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded bg-gray-900 flex items-center justify-center">
                <Brain className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs font-semibold text-gray-900">Grunt Diagnosis</span>
            </div>
            <div className={`transition-all duration-700 ${step >= 4 ? 'opacity-100' : 'opacity-30'}`}>
              <div className="bg-amber-50 rounded-lg p-3 border border-amber-100 mb-3">
                <p className="text-[11px] font-medium text-gray-900 mb-0.5">Finding</p>
                <p className="text-[11px] text-gray-600">Price appears before value proposition. Move benefits above pricing.</p>
              </div>
              <div className="flex gap-2 mb-3">
                <div className="flex-1 text-center p-2 bg-gray-50 rounded-lg">
                  <p className="text-sm font-bold text-emerald-600">91%</p>
                  <p className="text-[9px] text-gray-400">confidence</p>
                </div>
                <div className="flex-1 text-center p-2 bg-gray-50 rounded-lg">
                  <p className="text-sm font-bold text-gray-900">2,847</p>
                  <p className="text-[9px] text-gray-400">sessions</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-600">
                <CheckCircle2 className="w-3 h-3" />
                <span>Auto-fix deployed. Testing now.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Eye, label: "Watches", desc: "Tracks what visitors do on your site — scroll patterns, hesitation, where they stop." },
    { icon: Brain, label: "Thinks", desc: "Compares this visitor to thousands of others. Generates two guesses about what's wrong." },
    { icon: MessageCircle, label: "Asks", desc: "One question appears at the right moment. Visitor picks an answer or ignores it." },
    { icon: Wrench, label: "Fixes", desc: "Response feeds into Grunt's system. Combined with behavior data, it deploys a fix automatically." },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {steps.map((s, i) => (
        <div key={i} className="bg-white rounded-xl p-5 border border-gray-200">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-3">
            <s.icon className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-sm font-semibold text-gray-900 mb-1">{s.label}</p>
          <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Examples() {
  const examples = [
    {
      page: "Product Page",
      behavior: "Scrolled between price and reviews 4x",
      question: "Did you find what you needed?",
      answer: "Not sure the price is worth it",
      finding: "Move value proposition above pricing",
      confidence: 91,
      result: "+24% add-to-cart",
    },
    {
      page: "Checkout",
      behavior: "45 seconds idle at checkout total",
      question: "Anything holding you back?",
      answer: "I'm not sure about the return policy",
      finding: "Surface 'Free 30-day returns' badge on checkout",
      confidence: 88,
      result: "+18% completion",
    },
    {
      page: "Category Page",
      behavior: "Bounced between Product A and B 3x each",
      question: "Having trouble picking?",
      answer: "I can't tell the difference between these",
      finding: "Deploy comparison table on product pages",
      confidence: 85,
      result: "+31% product selection",
    },
  ];

  return (
    <div className="space-y-4">
      {examples.map((ex, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-[1fr,1fr,1fr] divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="p-4 sm:p-5">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">{ex.page}</span>
              <div className="flex items-start gap-2 mb-2">
                <Eye className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-600">{ex.behavior}</p>
              </div>
              <div className="flex items-start gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400">{ex.question}</p>
                  <p className="text-xs text-gray-900 font-medium">"{ex.answer}"</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-5 flex flex-col justify-center">
              <div className="flex items-start gap-2">
                <Brain className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-900 font-medium">{ex.finding}</p>
                  <p className="text-[10px] text-gray-400 mt-1">Confidence: {ex.confidence}%</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-5 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-0.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-lg font-bold text-emerald-600">{ex.result}</p>
                <p className="text-[10px] text-gray-400">after auto-fix</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ResearcherPage() {
  useEffect(() => {
    document.title = "Grunt Researcher — Ask Your Visitors Why They Left";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-5" style={{ fontFamily: 'Georgia, serif' }}>
            Stop guessing why<br />visitors leave
          </h1>
          <p className="text-lg text-gray-500 max-w-lg mx-auto mb-8">
            Grunt watches what visitors do, asks them one question, and fixes your store automatically.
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
          <LiveDemo />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight text-center mb-10" style={{ fontFamily: 'Georgia, serif' }}>
            How it works
          </h2>
          <HowItWorks />
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight text-center mb-10" style={{ fontFamily: 'Georgia, serif' }}>
            Real examples
          </h2>
          <Examples />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Your visitors already know why they're leaving.
          </h2>
          <p className="text-gray-400 mb-8">Let Grunt ask them.</p>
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
