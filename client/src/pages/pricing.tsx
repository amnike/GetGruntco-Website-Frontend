import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Shield, CheckCircle2, Zap, Rocket, Sparkles, Crown, Info } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function useIsEgypt() {
  const [isEgypt, setIsEgypt] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then(res => res.json())
      .then(data => {
        if (data.country_code === "EG") {
          setIsEgypt(true);
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  return { isEgypt, loaded };
}

export default function Pricing() {
  const { isEgypt, loaded } = useIsEgypt();

  const proPrice = isEgypt ? "250" : "20";
  const proCurrency = isEgypt ? "LE" : "$";
  const maxPrice = isEgypt ? "999" : "99";
  const maxCurrency = isEgypt ? "LE" : "$";

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-8 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <Sparkles className="w-3 h-3 text-amber-500" />
            EARLY ACCESS PRICING
          </div>
          <h1 className="font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl text-gray-900 mb-5 leading-[1.1]">
            Simple pricing.
            <span className="block text-emerald-700 mt-1">No surprises.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-2 leading-relaxed">
            Start free, upgrade when you see results. Every plan includes behavioral intelligence and one-click rollback.
          </p>
        </div>
      </section>

      <section className={`pb-12 px-4 sm:px-8 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-gray-500" />
                </div>
                <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-1">Free</h3>
                <p className="text-sm text-gray-500">See what you've been missing.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-bold tracking-tight text-4xl text-gray-900">{isEgypt ? "0" : "$0"}</span>
                {isEgypt && <span className="text-gray-400 text-sm ml-1">LE</span>}
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">No credit card required</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/'}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full font-semibold mb-6"
              >
                Get started
              </Button>
              <div className="space-y-2.5 flex-1">
                <IncludedItem text="1 Limited Market Research" tooltip="Basic product research only. Doesn't include profit margins, supplier sourcing, or which cities it's selling best in." />
                <IncludedItem text="Launch 1 Business" tooltip="You get to launch one business, ever. This is your single project on the free plan — choose wisely." />
                <IncludedItem text="1 Logo Design" />
                <IncludedItem text="2 Social Posts / Month" />
                <IncludedItem text="Sales Roadmap" />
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
                <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-1">Pro</h3>
                <p className="text-sm text-gray-500">Everything you need to launch and grow.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-bold tracking-tight text-4xl text-gray-900">{isEgypt ? proPrice : `$${proPrice}`}</span>
                {isEgypt && <span className="text-gray-400 text-sm ml-1">LE</span>}
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">Cancel anytime</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/'}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-full font-semibold mb-6"
              >
                Start Pro
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex-1">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">Everything in Free, plus</p>
                <div className="space-y-2.5">
                  <IncludedItem text="3 Full Market Research / Month" tooltip="Full product deep-dive: profit margins, supplier sourcing, top-performing cities, demand data, and competition breakdown — for 3 products per month." />
                  <IncludedItem text="Launch 1 Business / Month" tooltip="You can launch one new business project every month. Each month resets your slot — so you can keep building and testing new ideas." />
                  <IncludedItem text="Starter Logo" />
                  <IncludedItem text="Starter Website" />
                  <IncludedItem text="Customer Acquisition Tools" />
                  <IncludedItem text="Conversion Boost Tools" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col relative">
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
                  <Crown className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-1">Max</h3>
                <p className="text-sm text-gray-500">For operators running multiple businesses.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-bold tracking-tight text-4xl text-gray-900">{isEgypt ? maxPrice : `$${maxPrice}`}</span>
                {isEgypt && <span className="text-gray-400 text-sm ml-1">LE</span>}
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-gray-400 mb-6">Cancel anytime</p>
              <Button
                onClick={() => window.location.href = 'https://app.getgrunt.co/'}
                variant="outline"
                className="w-full rounded-full font-semibold mb-6"
              >
                Go Max
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex-1">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">Everything in Pro, plus</p>
                <div className="space-y-2.5">
                  <IncludedItem text="Unlimited Full Market Research" tooltip="Run as many full research reports as you need — every product gets margins, supplier contacts, city-by-city demand, competition breakdown, and AI-scored opportunity rating." />
                  <IncludedItem text="Unlimited Business Launches" tooltip="No cap. Launch as many businesses and projects as you want, whenever you want. Build your empire." />
                  <IncludedItem text="Real-time Trend Alerts" tooltip="Get notified the moment a product starts gaining momentum in your market — before it peaks, before your competitors notice." />
                  <IncludedItem text="Supplier Contact Database" tooltip="Direct access to verified manufacturer and wholesale supplier contacts so you can skip the middleman and go straight to source." />
                  <IncludedItem text="AI Product Scoring" tooltip="Every research report includes a success likelihood score — Grunt's AI weighs demand, margins, competition, and timing to tell you whether to go or pass." />
                  <IncludedItem text="City-by-City Demand Heatmap" tooltip="See exactly which cities are buying what — so you know where to run ads and where to focus your inventory before you spend a dirham." />
                  <IncludedItem text="Multiple Logos & Websites" />
                  <IncludedItem text="Mobile App for Your Business" />
                  <IncludedItem text="AI Sales Agent (Chat, WhatsApp & Email)" tooltip="An AI that handles inbound leads, follows up on cold leads, and closes sales — across chat, WhatsApp, and email. Works 24/7." />
                  <IncludedItem text="Email Marketing Campaigns" />
                  <IncludedItem text="Advanced Analytics Dashboard" />
                  <IncludedItem text="Priority Support" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Questions</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900">Before you decide</h2>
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
                {isEgypt
                  ? "Max gives you the full behavioral intelligence engine — A/B testing, auto-deploy, exit trajectory prediction, micro-hesitation detection, and 50 AI fixes per month. For stores doing serious volume, it pays for itself quickly."
                  : "If your store does more than $10k/month in revenue, Max pays for itself with a single successful fix. Unlimited fixes, fully autonomous deployment, A/B testing, exit trajectory prediction, micro-hesitation detection — it's the full behavioral intelligence engine running 24/7. For serious stores, the ROI isn't even close."
                }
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
              <h2 className="font-bold tracking-tight text-2xl md:text-4xl text-white mb-4 leading-tight">
                Every plan starts with
                <span className="block text-emerald-400">a free diagnosis.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                See exactly what's costing you sales before you spend a dime. Then decide how aggressively you want Grunt to fix it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  onClick={() => window.location.href = 'https://app.getgrunt.co/'}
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

function FeatureItem({ text, tooltip, dark }: { text: string; tooltip?: string; dark?: boolean }) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="flex items-start gap-2.5" ref={ref}>
      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${dark ? "text-amber-400" : "text-emerald-500"}`} />
      <div className="relative">
        {tooltip ? (
          <button
            className={`text-sm text-left border-b border-dashed ${dark ? "text-gray-300 border-gray-600" : "text-gray-700 border-gray-400"} cursor-default`}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            onFocus={() => setShow(true)}
            onBlur={() => setShow(false)}
          >
            {text}
          </button>
        ) : (
          <p className={`text-sm ${dark ? "text-gray-300" : "text-gray-700"}`}>{text}</p>
        )}
        {show && tooltip && (
          <div className="absolute bottom-full left-0 mb-2 z-50 w-60 bg-gray-900 text-white text-xs leading-relaxed rounded-xl px-3 py-2.5 shadow-xl pointer-events-none">
            {tooltip}
            <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
          </div>
        )}
      </div>
    </div>
  );
}

function IncludedItem({ text, tooltip }: { text: string; tooltip?: string }) {
  return <FeatureItem text={text} tooltip={tooltip} />;
}

function IncludedItemDark({ text, tooltip }: { text: string; tooltip?: string }) {
  return <FeatureItem text={text} tooltip={tooltip} dark />;
}
