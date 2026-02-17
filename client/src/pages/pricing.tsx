import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Shield, CheckCircle2, X, Zap, Rocket, Sparkles, Crown, Minus } from "lucide-react";
import { useState, useEffect, useRef } from "react";

type FeatureValue = boolean | string;

interface ComparisonCategory {
  category: string;
  features: {
    name: string;
    free: FeatureValue;
    pro: FeatureValue;
    max: FeatureValue;
  }[];
}

const comparisonData: ComparisonCategory[] = [
  {
    category: "Behavioral Intelligence",
    features: [
      { name: "Visitor behavior tracking", free: "Basic", pro: "Advanced", max: "Full spectrum" },
      { name: "Scroll depth analysis", free: true, pro: true, max: true },
      { name: "Click & tap tracking", free: true, pro: true, max: true },
      { name: "Cursor movement analysis", free: false, pro: true, max: true },
      { name: "Hover intent detection", free: false, pro: true, max: true },
      { name: "Exit trajectory prediction", free: false, pro: false, max: true },
      { name: "Scroll velocity & entropy", free: false, pro: false, max: true },
      { name: "Micro-hesitation detection", free: false, pro: false, max: true },
      { name: "Form field friction analysis", free: false, pro: true, max: true },
      { name: "Device-aware context", free: false, pro: true, max: true },
      { name: "Behavioral pattern library", free: "Limited", pro: "Standard", max: "Full + custom" },
    ],
  },
  {
    category: "AI Diagnosis",
    features: [
      { name: "Conversion blocker reports", free: "2/month", pro: "Unlimited", max: "Unlimited" },
      { name: "Page-level diagnosis", free: "1 page", pro: "All pages", max: "All pages" },
      { name: "Revenue impact estimates", free: false, pro: true, max: true },
      { name: "Root cause analysis", free: false, pro: true, max: true },
      { name: "Competitive gap detection", free: false, pro: false, max: true },
      { name: "Diagnosis confidence scores", free: false, pro: true, max: true },
      { name: "Historical trend analysis", free: false, pro: false, max: true },
      { name: "Real-time alerting", free: false, pro: false, max: true },
    ],
  },
  {
    category: "Auto-Fix Engine",
    features: [
      { name: "AI-generated fixes", free: "2 total", pro: "10/month", max: "Unlimited" },
      { name: "One-click deploy via Admin API", free: true, pro: true, max: true },
      { name: "One-click rollback", free: true, pro: true, max: true },
      { name: "Version history", free: "Last 2", pro: "Last 30", max: "Unlimited" },
      { name: "A/B test fixes before full deploy", free: false, pro: false, max: true },
      { name: "Multi-page fix campaigns", free: false, pro: false, max: true },
      { name: "Scheduled deployments", free: false, pro: false, max: true },
      { name: "Fix performance tracking", free: false, pro: true, max: true },
    ],
  },
  {
    category: "Continuous Optimization",
    features: [
      { name: "24/7 monitoring", free: false, pro: true, max: true },
      { name: "Auto-detect new blockers", free: false, pro: true, max: true },
      { name: "Auto-deploy new fixes", free: false, pro: false, max: true },
      { name: "Seasonal pattern adaptation", free: false, pro: false, max: true },
      { name: "Traffic spike protection", free: false, pro: false, max: true },
      { name: "Weekly performance digest", free: false, pro: true, max: true },
    ],
  },
  {
    category: "Platform & Support",
    features: [
      { name: "Shopify Admin API integration", free: true, pro: true, max: true },
      { name: "Works with any Shopify theme", free: true, pro: true, max: true },
      { name: "Zero page speed impact", free: true, pro: true, max: true },
      { name: "Email support", free: true, pro: true, max: true },
      { name: "Priority support", free: false, pro: true, max: true },
      { name: "Dedicated success manager", free: false, pro: false, max: true },
      { name: "Slack/Discord direct access", free: false, pro: false, max: true },
      { name: "Custom integrations", free: false, pro: false, max: true },
      { name: "API access", free: false, pro: false, max: true },
    ],
  },
];

function CellValue({ value }: { value: FeatureValue }) {
  if (value === true) {
    return <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" />;
  }
  if (value === false) {
    return <Minus className="w-4 h-4 text-gray-300 mx-auto" />;
  }
  return <span className="text-xs font-medium text-gray-700">{value}</span>;
}

function MobileCellValue({ value, plan }: { value: FeatureValue; plan: string }) {
  if (value === true) {
    return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
  }
  if (value === false) {
    return <Minus className="w-3.5 h-3.5 text-gray-300" />;
  }
  return <span className="text-[11px] font-medium text-gray-700">{value}</span>;
}

export default function Pricing() {
  const tableRef = useRef<HTMLDivElement>(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const stickyTriggerRef = useRef<HTMLDivElement>(null);
  const tableEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = stickyTriggerRef.current;
    const end = tableEndRef.current;
    if (!trigger || !end) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const endRect = end.getBoundingClientRect();
        const pastEnd = endRect.top < 120;
        if (!entry.isIntersecting && !pastEnd) {
          setStickyVisible(true);
        } else {
          setStickyVisible(false);
        }
      },
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );

    const endObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStickyVisible(false);
        }
      },
      { threshold: 0, rootMargin: "0px 0px 0px 0px" }
    );

    observer.observe(trigger);
    endObserver.observe(end);
    return () => {
      observer.disconnect();
      endObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-8 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <Sparkles className="w-3 h-3 text-amber-500" />
            EARLY ACCESS PRICING
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-gray-900 mb-5 leading-[1.1]">
            Pick your level.
            <span className="block text-emerald-700 mt-1">Start fixing.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-2 leading-relaxed">
            Every plan includes patent-pending behavioral intelligence. The difference is how deep we go and how much we fix.
          </p>
        </div>
      </section>

      <section className="pb-12 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div ref={stickyTriggerRef} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-gray-500" />
                </div>
                <h3 className="font-serif text-xl text-gray-900 mb-1">Free</h3>
                <p className="text-sm text-gray-500">See what you've been missing.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-serif text-4xl text-gray-900">$0</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">No credit card required</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full font-semibold mb-6"
              >
                Get started
              </Button>
              <div className="space-y-2.5 flex-1">
                <IncludedItem text="Basic behavior tracking" />
                <IncludedItem text="2 AI-generated fixes" />
                <IncludedItem text="1 page diagnosed" />
                <IncludedItem text="One-click rollback" />
                <IncludedItem text="Shopify Admin API deploys" />
                <IncludedItem text="Email support" />
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-mono px-3 py-1 rounded-full tracking-widest">
                MOST POPULAR
              </div>
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mb-3">
                  <Rocket className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-serif text-xl text-gray-900 mb-1">Pro</h3>
                <p className="text-sm text-gray-500">Real results. Real fixes. Every month.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-serif text-4xl text-gray-900">$19</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">Cancel anytime</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-full font-semibold mb-6"
              >
                Start Pro
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="space-y-2.5 flex-1">
                <IncludedItem text="Advanced behavior tracking" />
                <IncludedItem text="10 AI fixes per month" />
                <IncludedItem text="All pages diagnosed" />
                <IncludedItem text="24/7 monitoring" />
                <IncludedItem text="Revenue impact estimates" />
                <IncludedItem text="Fix performance tracking" />
                <IncludedItem text="Weekly performance digest" />
                <IncludedItem text="Priority support" />
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-gray-900 text-[10px] font-mono font-bold px-3 py-1 rounded-full tracking-widest">
                MAX RESULTS
              </div>
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center mb-3">
                  <Crown className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="font-serif text-xl text-white mb-1">Max</h3>
                <p className="text-sm text-gray-400">Fully autonomous. Unhinged optimization.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-serif text-4xl text-white">$199</span>
                <span className="text-gray-500 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-500 mb-6">For stores serious about growth</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 rounded-full font-bold mb-6"
              >
                Go Max
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="space-y-2.5 flex-1">
                <IncludedItemDark text="Full spectrum behavioral intelligence" />
                <IncludedItemDark text="Unlimited AI fixes" />
                <IncludedItemDark text="Auto-deploy fixes 24/7" />
                <IncludedItemDark text="A/B test before full deploy" />
                <IncludedItemDark text="Exit trajectory prediction" />
                <IncludedItemDark text="Micro-hesitation detection" />
                <IncludedItemDark text="Dedicated success manager" />
                <IncludedItemDark text="API access & custom integrations" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className={`fixed top-[64px] left-0 right-0 z-40 transition-all duration-300 ${
          stickyVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-gray-900/95 backdrop-blur-md border-b border-gray-800 shadow-xl">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <div className="hidden md:grid grid-cols-[1fr_120px_120px_120px] gap-0 items-center py-3">
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Compare plans</span>
              <div className="text-center">
                <p className="text-sm font-semibold text-white">Free</p>
                <p className="text-[10px] text-gray-500">$0/mo</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-emerald-400">Pro</p>
                <p className="text-[10px] text-gray-500">$19/mo</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-amber-400">Max</p>
                <p className="text-[10px] text-gray-500">$199/mo</p>
              </div>
            </div>
            <div className="md:hidden flex items-center justify-between py-3">
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Compare plans</span>
              <div className="flex gap-4">
                <span className="text-xs font-semibold text-white">Free</span>
                <span className="text-xs font-semibold text-emerald-400">Pro</span>
                <span className="text-xs font-semibold text-amber-400">Max</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-10 px-4 sm:px-8" ref={tableRef}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Deep comparison</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">Everything, side by side</h2>
          </div>

          <div className="hidden md:block">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-900 grid grid-cols-[1fr_120px_120px_120px] gap-0 items-center px-6 py-4">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Feature</span>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">Free</p>
                  <p className="text-[10px] text-gray-500">$0/mo</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-emerald-400">Pro</p>
                  <p className="text-[10px] text-gray-500">$19/mo</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-amber-400">Max</p>
                  <p className="text-[10px] text-gray-500">$199/mo</p>
                </div>
              </div>

              {comparisonData.map((cat) => (
                <div key={cat.category}>
                  <div className="bg-gray-50 px-6 py-2.5 border-t border-gray-100">
                    <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest">{cat.category}</span>
                  </div>
                  {cat.features.map((feature, i) => (
                    <div
                      key={feature.name}
                      className={`grid grid-cols-[1fr_120px_120px_120px] gap-0 items-center px-6 py-3 border-t border-gray-100 ${
                        i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <span className="text-sm text-gray-700">{feature.name}</span>
                      <div className="text-center"><CellValue value={feature.free} /></div>
                      <div className="text-center"><CellValue value={feature.pro} /></div>
                      <div className="text-center"><CellValue value={feature.max} /></div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="bg-gray-900 grid grid-cols-[1fr_120px_120px_120px] gap-0 items-center px-6 py-4 border-t border-gray-200">
                <span className="text-sm font-semibold text-white">Get started</span>
                <div className="text-center">
                  <button
                    onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                    className="text-xs font-semibold text-white bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-full transition-colors"
                  >
                    Free
                  </button>
                </div>
                <div className="text-center">
                  <button
                    onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                    className="text-xs font-semibold text-gray-900 bg-emerald-400 hover:bg-emerald-300 px-3 py-1.5 rounded-full transition-colors"
                  >
                    Start Pro
                  </button>
                </div>
                <div className="text-center">
                  <button
                    onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                    className="text-xs font-bold text-gray-900 bg-amber-400 hover:bg-amber-300 px-3 py-1.5 rounded-full transition-colors"
                  >
                    Go Max
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-4">
            {comparisonData.map((cat) => (
              <div key={cat.category} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-900 px-4 py-3">
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">{cat.category}</span>
                </div>
                {cat.features.map((feature, i) => (
                  <div key={feature.name} className={`px-4 py-3 border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                    <p className="text-sm text-gray-900 font-medium mb-2">{feature.name}</p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-1.5 px-1">
                        <span className="text-[9px] font-mono text-gray-400">Free</span>
                        <MobileCellValue value={feature.free} plan="free" />
                      </div>
                      <div className="flex flex-col items-center gap-1 bg-emerald-50 rounded-lg py-1.5 px-1">
                        <span className="text-[9px] font-mono text-emerald-600">Pro</span>
                        <MobileCellValue value={feature.pro} plan="pro" />
                      </div>
                      <div className="flex flex-col items-center gap-1 bg-amber-50 rounded-lg py-1.5 px-1">
                        <span className="text-[9px] font-mono text-amber-600">Max</span>
                        <MobileCellValue value={feature.max} plan="max" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div ref={tableEndRef} />
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Questions</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">Before you decide</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="free-limit" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What happens after my 2 free fixes?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Your fixes stay deployed — they're permanent theme changes, not temporary overlays. You keep the results. To get more fixes, upgrade to Pro or Max. The free plan still gives you behavioral tracking and diagnosis so you can see what's happening, even without additional fixes.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="upgrade" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can I upgrade or downgrade anytime?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes. Switch between plans instantly. If you downgrade, you keep all the fixes that were already deployed. Your theme changes are permanent and don't depend on your plan level. Upgrades take effect immediately. Downgrades take effect at the end of your billing cycle.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="max-worth" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Is Max worth it?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                If your store does more than $10k/month in revenue, Max pays for itself with a single successful fix. Unlimited fixes, fully autonomous deployment, A/B testing, exit trajectory prediction, micro-hesitation detection — it's the full behavioral intelligence engine running 24/7. For serious stores, the ROI isn't even close.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="slow" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Will Grunt slow down my store?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                No. Grunt's tracking pixel is lightweight and loads asynchronously — zero impact on your page speed score. Fixes are deployed through the official Shopify Admin API as native theme changes, not injected scripts.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="break" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can Grunt break my store?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Every change is versioned. Your original theme is saved before any modification. One click rolls back any fix in under 2 seconds. We also validate every fix structurally before deploying — if it doesn't pass, it doesn't ship. All plans include one-click rollback.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cancel" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What if I cancel?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                You keep every fix. They're native Liquid template changes in your theme, not dependent on Grunt running. Cancel anytime — no penalties, no guilt, no broken layouts. Your store continues working exactly as it was, with all improvements intact.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-gray-800 text-emerald-400 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest">
                <Sparkles className="w-3 h-3" />
                START FREE — UPGRADE WHEN YOU'RE READY
              </div>
              <h2 className="font-serif text-2xl md:text-4xl text-white mb-4 leading-tight">
                Every plan starts with
                <span className="block text-emerald-400">a free diagnosis.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                See exactly what's costing you sales before you spend a dime. Then decide how aggressively you want Grunt to fix it.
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
              </div>
              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Patent-pending</span>
                </div>
                <span className="text-gray-700">·</span>
                <span>No credit card</span>
                <span className="text-gray-700">·</span>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}

function IncludedItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-gray-700">{text}</p>
    </div>
  );
}

function IncludedItemDark({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-gray-300">{text}</p>
    </div>
  );
}
