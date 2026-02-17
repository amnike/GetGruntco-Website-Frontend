import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Shield, CheckCircle2, Zap, Rocket, Sparkles, Crown } from "lucide-react";
import { useState, useEffect } from "react";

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

  const proPrice = isEgypt ? "250" : "19";
  const proCurrency = isEgypt ? "LE" : "$";
  const maxPrice = isEgypt ? "999" : "199";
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
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-gray-900 mb-5 leading-[1.1]">
            Pick your level.
            <span className="block text-emerald-700 mt-1">Start fixing.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-2 leading-relaxed">
            Every plan includes patent-pending behavioral intelligence. The difference is how deep we go and how much we fix.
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
                <h3 className="font-serif text-xl text-gray-900 mb-1">Free</h3>
                <p className="text-sm text-gray-500">See what you've been missing.</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-serif text-4xl text-gray-900">{isEgypt ? "0 LE" : "$0"}</span>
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
                {isEgypt ? (
                  <>
                    <span className="font-serif text-4xl text-gray-900">{proPrice}</span>
                    <span className="text-gray-500 text-lg font-semibold ml-1">LE</span>
                    <span className="text-gray-400 text-sm">/month</span>
                  </>
                ) : (
                  <>
                    <span className="font-serif text-4xl text-gray-900">${proPrice}</span>
                    <span className="text-gray-400 text-sm">/month</span>
                  </>
                )}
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
                <p className="text-sm text-gray-400">{isEgypt ? "Full power. Maximum optimization." : "Fully autonomous. Unhinged optimization."}</p>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                {isEgypt ? (
                  <>
                    <span className="font-serif text-4xl text-white">{maxPrice}</span>
                    <span className="text-gray-400 text-lg font-semibold ml-1">LE</span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </>
                ) : (
                  <>
                    <span className="font-serif text-4xl text-white">${maxPrice}</span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </>
                )}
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
                <IncludedItemDark text={isEgypt ? "50 AI fixes per month" : "Unlimited AI fixes"} />
                <IncludedItemDark text="Auto-deploy fixes 24/7" />
                <IncludedItemDark text="A/B test before full deploy" />
                <IncludedItemDark text="Exit trajectory prediction" />
                <IncludedItemDark text="Micro-hesitation detection" />
                <IncludedItemDark text="API access & custom integrations" />
                <IncludedItemDark text="Priority support" />
              </div>
            </div>
          </div>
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
