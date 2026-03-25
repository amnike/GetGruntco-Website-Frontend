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

type CellValue = string | boolean;

function CompareGroup({ label }: { label: string }) {
  return (
    <tr className="bg-gray-50 border-t border-b border-gray-100">
      <td colSpan={4} className="px-2 sm:px-6 py-2 text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">{label}</td>
    </tr>
  );
}

function CompareCell({ value, highlight }: { value: CellValue; highlight?: boolean }) {
  if (value === true) return <td className={`px-1 sm:px-4 py-2.5 sm:py-3.5 text-center ${highlight ? "bg-emerald-50" : ""}`}><CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500 mx-auto" /></td>;
  if (value === false) return <td className={`px-1 sm:px-4 py-2.5 sm:py-3.5 text-center text-gray-300 text-xs ${highlight ? "bg-emerald-50" : ""}`}>—</td>;
  return <td className={`px-1 sm:px-4 py-2.5 sm:py-3.5 text-center text-[10px] sm:text-sm text-gray-700 leading-tight ${highlight ? "bg-emerald-50 font-medium text-emerald-800" : ""}`}>{value}</td>;
}

function CompareRow({ feature, free, pro, max }: { feature: string; free: CellValue; pro: CellValue; max: CellValue; highlight?: boolean }) {
  return (
    <tr className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
      <td className="px-2 sm:px-6 py-2.5 sm:py-3.5 text-[10px] sm:text-sm text-gray-600 leading-snug">{feature}</td>
      <CompareCell value={free} />
      <CompareCell value={pro} highlight />
      <CompareCell value={max} />
    </tr>
  );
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 md:items-stretch">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
              <div className="mb-5">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-gray-500" />
                </div>
                <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-1">Free</h3>
                <p className="text-sm text-gray-500">Perfect to test things out.</p>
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
              <div className="flex-1 divide-y divide-gray-100">
                <ProductRow product="See What To Sell" detail="1 validated product idea with real demand data" tooltip="One product research report per month — shows demand trends so you know something is actually selling before you invest in it." />
                <ProductRow product="Logo & Website" detail="Starter logo" tooltip="A clean, simple logo to represent your brand — usable on social, packaging, and your website." />
                <ProductSubItem detail="Starter website" tooltip="A one-page sales site for your business. Handles up to 100 visitors per month — enough to test the market." />
                <ProductRow product="Social Media Content" detail="1 high-converting social post" tooltip="One AI-written post built to turn followers into buyers — not just rack up likes. Written for your product and audience." />
                <ProductSubItem detail="1 social media audit" tooltip="We review your current social presence and tell you exactly what's working, what isn't, and what to fix first." />
                <ProductRow product="Get More Customers" detail="Basic conversion tips" tooltip="Foundational, actionable advice on turning your existing visitors into paying customers — no fluff." />
                <ProductSubItem detail="5 WhatsApp sales messages" tooltip="5 ready-to-send messages written to follow up with leads and close sales on WhatsApp. Just copy, personalise, and send." />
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
                <p className="text-sm text-gray-500">Start making money.</p>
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
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-emerald-800">Everything in Free — plus all of this:</span>
                </div>
                <div className="divide-y divide-gray-100">
                  <ProductRow product="What to Sell" detail="3 in-demand product searches/month" tooltip="Each search surfaces a proven product or service with real buyers already in the market — so you're not guessing." />
                  <ProductSubItem detail="See where to sell" tooltip="Discover which cities and regions are already buying — so you launch where demand exists, not where you hope it does." />
                  <ProductSubItem detail="Understand profit margins" tooltip="See the exact margin breakdown for each product before you commit to selling it. No surprises after launch." />
                  <ProductSubItem detail="See which cities it's selling" tooltip="City-level demand data tells you exactly where to focus your energy and marketing budget first." />
                  <ProductRow product="Logo & Website" detail="Full logo package" tooltip="Primary logo, alternate versions, icon mark, brand colors, and typography — everything you need to look legit from day one." />
                  <ProductSubItem detail="Full website" tooltip="A complete website for your business — not a one-pager. Built to convert visitors into customers." />
                  <ProductSubItem detail="Full branding kit" tooltip="Colors, fonts, tone of voice, and usage guidelines — so every post, ad, and message you put out looks consistent and professional." />
                  <ProductRow product="Social Media Content" detail="7 high-converting posts per week" tooltip="7 AI-written posts per week, each one crafted to turn followers into buyers — not just rack up likes." />
                  <ProductSubItem detail="Weekly social media audit" tooltip="Every week we review what's working and what isn't, and tell you exactly what to adjust to get more traction." />
                  <ProductSubItem detail="Meta advertising guidance" tooltip="Hands-on help setting up your Meta ad so your money goes exactly where it should — and actually converts." />
                  <ProductRow product="AI Sales Agent" detail="Closes leads on WhatsApp while you sleep" tooltip="A sales agent that answers customer questions, qualifies leads, and follows up on WhatsApp — 24/7, on autopilot. Never lose a lead to slow response time again." />
                  <ProductSubItem detail="50 WhatsApp messages/month" tooltip="50 outbound messages per month to follow up with leads and nudge them toward a decision — while you focus on everything else." />
                  <ProductRow product="Get More Customers" detail="Advanced conversion optimization" tooltip="A systematic, data-driven approach to finding and fixing the exact reasons your visitors aren't converting." />
                  <ProductSubItem detail="See why 100 visitors don't buy" tooltip="See exactly where 100 of your visitors drop off — which pages, which buttons, which moments make them leave." />
                  <ProductSubItem detail="Track 100 visitor behaviour" tooltip="Heatmaps, scroll maps, and session recordings for 100 visitors — so you see what they actually do on your site, not just what you think they do." />
                  <ProductSubItem detail="Auto-fix 1 drop-off point/month" tooltip="Every month we automatically identify and fix your single biggest conversion leak — so your site improves without you lifting a finger." />
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 flex flex-col relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black opacity-80 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                    <Crown className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full tracking-widest">BEST VALUE</span>
                </div>
                <h3 className="font-bold tracking-tight text-xl text-white mb-1">Max</h3>
                <p className="text-sm text-white/50 mb-5">Everything — for people who are serious.</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-bold tracking-tight text-4xl text-white">{isEgypt ? maxPrice : `$${maxPrice}`}</span>
                  {isEgypt && <span className="text-white/40 text-sm ml-1">LE</span>}
                  <span className="text-white/40 text-sm">/month</span>
                </div>
                <p className="text-xs text-white/30 mb-6">Cancel anytime</p>
                <Button
                  onClick={() => window.location.href = 'https://app.getgrunt.co/'}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-gray-900 rounded-full font-bold mb-6"
                >
                  Go Max
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <div className="flex items-center gap-2 bg-amber-400 rounded-lg px-3 py-2 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gray-900 flex-shrink-0" />
                  <span className="text-xs font-bold text-gray-900">Everything in Pro — plus all of this:</span>
                </div>
                <div>
                  <ProductRow dark product="What to Sell" detail="30 in-demand product searches/month" tooltip="Same full depth as Pro — profit margins, sourcing, top cities, and competitor breakdown — but 10x the volume. Add-on packs available when you need to go further." />
                  <ProductRow dark product="Social Media Content" detail="6 high-converting ad creatives" tooltip="6 Meta ad creatives per month — copy, hooks, and visuals — built to run as paid ads. Ready to upload straight to Meta Ads Manager." />
                  <ProductSubItem dark detail="Full Meta campaign management" tooltip="We don't just help you set it up — we run and actively manage your Meta campaigns so your budget is always working as hard as possible." />
                  <ProductRow dark product="AI Sales Agent" detail="200 WhatsApp messages/month" tooltip="4x more outbound WhatsApp messages than Pro — so you can follow up with far more leads every single month without lifting a finger." />
                  <ProductRow dark product="Get More Customers" detail="See what closed your competitors' sales" tooltip="Competitor close analysis breaks down exactly what tactics, offers, and messaging your competitors used to convert customers — so you can use the same playbook." />
                  <ProductSubItem dark detail="Track ALL visitor behaviour" tooltip="Unlike Pro which tracks 100 visitors, Max gives you full visibility — every visitor, every session, no cap. See exactly what every person does on your site." />
                  <ProductSubItem dark detail="Auto-fix 1 drop-off point/month" tooltip="Every month we automatically identify and fix your single biggest conversion leak — so your site keeps getting better on autopilot." />
                  <ProductRow dark product="Support" detail="Priority — front of the queue, every time" />
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => document.getElementById('compare-table')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors border border-gray-200 rounded-full px-5 py-2.5 hover:border-gray-400"
            >
              Compare plans and features
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        </div>
      </section>

      <section id="compare-table" className="py-14 px-4 sm:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">Full breakdown</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900">Everything, side by side</h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <table className="w-full text-xs sm:text-sm table-fixed">
              <colgroup>
                <col className="w-[42%] sm:w-2/5" />
                <col className="w-[19%] sm:w-auto" />
                <col className="w-[20%] sm:w-auto" />
                <col className="w-[19%] sm:w-auto" />
              </colgroup>
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-2 sm:px-6 py-3 sm:py-4 text-gray-400 font-normal text-[9px] sm:text-xs uppercase tracking-widest">Feature</th>
                  <th className="px-1 sm:px-4 py-3 sm:py-4 text-center font-semibold text-gray-900 text-xs sm:text-base leading-tight">Free</th>
                  <th className="px-1 sm:px-4 py-3 sm:py-4 text-center font-semibold text-emerald-700 text-xs sm:text-base bg-emerald-50 leading-tight">Pro<span className="hidden sm:inline text-xs font-normal text-gray-400 ml-1">$20/mo</span><span className="block sm:hidden text-[9px] font-normal text-gray-400">$20</span></th>
                  <th className="px-1 sm:px-4 py-3 sm:py-4 text-center font-semibold text-gray-900 text-xs sm:text-base leading-tight">Max<span className="hidden sm:inline text-xs font-normal text-gray-400 ml-1">$99/mo</span><span className="block sm:hidden text-[9px] font-normal text-gray-400">$99</span></th>
                </tr>
              </thead>
              <tbody>
                <CompareGroup label="See What To Sell" />
                <CompareRow feature="Searches per month" free="1" pro="3" max="30" highlight />
                <CompareRow feature="Profit margins" free={false} pro={true} max={true} />
                <CompareRow feature="Where to source it" free={false} pro={true} max={true} />
                <CompareRow feature="Top-selling cities" free={false} pro={true} max={true} />
                <CompareRow feature="Competitor analysis" free={false} pro={true} max={true} />
                <CompareRow feature="What competitors did to close sales" free={false} pro={false} max={true} />

                <CompareGroup label="Logo & Website" />
                <CompareRow feature="Logo" free="Starter" pro="Full package" max="Full package" highlight />
                <CompareRow feature="Branding kit" free={false} pro={true} max={true} />
                <CompareRow feature="Website" free="Basic (100 visitors/mo)" pro="Full website" max="Full website" />

                <CompareGroup label="Social Media Content" />
                <CompareRow feature="High-converting posts" free="1 (one time)" pro="7/week" max="7/week" highlight />
                <CompareRow feature="Social media audit" free="1 (one time)" pro="Weekly" max="Weekly" />
                <CompareRow feature="Meta advertising help" free={false} pro={true} max={true} />
                <CompareRow feature="Ad creatives (Meta)" free={false} pro={false} max="6/month" />
                <CompareRow feature="Full Meta campaign management" free={false} pro={false} max={true} />

                <CompareGroup label="AI Sales Agent" />
                <CompareRow feature="WhatsApp sales messages" free="5" pro="50/month" max="200/month" highlight />
                <CompareRow feature="Closes leads while you sleep" free={false} pro={true} max={true} />

                <CompareGroup label="Get More Customers" />
                <CompareRow feature="Conversion optimization" free="Basic tips" pro="Advanced" max="Advanced" highlight />
                <CompareRow feature="Visitor tracking" free={false} pro="100 visitors" max="All visitors" />
                <CompareRow feature="See why visitors don't buy" free={false} pro={true} max={true} />
                <CompareRow feature="Auto-fix 1 drop-off per month" free={false} pro={true} max={true} />
                <CompareRow feature="See what closed competitor sales" free={false} pro={false} max={true} />

                <CompareGroup label="Support" />
                <CompareRow feature="Support type" free="Community" pro="Email" max="Priority" highlight />
              </tbody>
            </table>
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
                What's the difference between a basic and full market research report?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                A basic report gives you an overview of demand and interest in a product. A full report goes deeper — it includes profit margin estimates, where to source the product, which cities are buying it the most, a competition breakdown, and a trend timeline so you know if it's rising or peaking.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="upgrade" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can I upgrade or downgrade anytime?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes. Switch between plans anytime. Upgrades kick in immediately. Downgrades take effect at the end of your current billing cycle. No penalties.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="max-worth" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Is Max worth it?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Max is for people running multiple businesses or scaling fast. You get 30 full research reports a month, your own mobile app, a full AI sales agent on WhatsApp, email marketing, and advanced analytics — plus add-on packs when you need to go further. If you're serious about building, the ROI is obvious.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cancel" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What if I cancel?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Cancel anytime. No penalties, no locked-in contracts. Your logos, websites, and any content you've created stay with you. You can re-subscribe whenever you're ready.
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
                Your next business is
                <span className="block text-emerald-400">one research report away.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                Start free. See what Grunt can find. Upgrade when you're ready to go all in.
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
                  <span>No credit card</span>
                </div>
                <span className="text-gray-700">·</span>
                <span>Cancel anytime</span>
                <span className="text-gray-700">·</span>
                <span>Keep everything you build</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}

function ProductSubItem({ detail, tooltip, dark }: { detail: string; tooltip?: string; dark?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <div className={`relative flex items-start gap-3 py-2 border-b last:border-0 ${dark ? "border-white/10" : "border-gray-100"}`}>
      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${dark ? "text-amber-400" : "text-emerald-500"}`} />
      <div className="flex-1 min-w-0">
        {tooltip ? (
          <button
            className={`text-sm text-left border-b border-dashed cursor-default leading-snug ${dark ? "text-white border-white/30" : "text-gray-800 border-gray-300"}`}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            onFocus={() => setShow(true)}
            onBlur={() => setShow(false)}
          >
            {detail}
          </button>
        ) : (
          <p className={`text-sm leading-snug ${dark ? "text-white" : "text-gray-800"}`}>{detail}</p>
        )}
      </div>
      {show && tooltip && (
        <div className="absolute bottom-full left-6 mb-2 z-50 w-64 bg-gray-900 text-white text-xs leading-relaxed rounded-xl px-3 py-2.5 shadow-xl pointer-events-none border border-white/10">
          {tooltip}
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  );
}

function ProductRow({ product, detail, tooltip, dark }: { product: string; detail: string; tooltip?: string; dark?: boolean }) {
  const [show, setShow] = useState(false);

  return (
    <div className={`relative flex items-start gap-3 py-2.5 border-b last:border-0 ${dark ? "border-white/10" : "border-gray-100"}`}>
      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${dark ? "text-amber-400" : "text-emerald-500"}`} />
      <div className="flex-1 min-w-0">
        <p className={`text-[10px] font-mono uppercase tracking-widest leading-none mb-0.5 ${dark ? "text-white/40" : "text-gray-400"}`}>{product}</p>
        {tooltip ? (
          <button
            className={`text-sm text-left border-b border-dashed cursor-default leading-snug ${dark ? "text-white border-white/30" : "text-gray-800 border-gray-300"}`}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            onFocus={() => setShow(true)}
            onBlur={() => setShow(false)}
          >
            {detail}
          </button>
        ) : (
          <p className={`text-sm leading-snug ${dark ? "text-white" : "text-gray-800"}`}>{detail}</p>
        )}
      </div>
      {show && tooltip && (
        <div className="absolute bottom-full left-6 mb-2 z-50 w-64 bg-gray-900 text-white text-xs leading-relaxed rounded-xl px-3 py-2.5 shadow-xl pointer-events-none border border-white/10">
          {tooltip}
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  );
}

function IncludedItem({ text, tooltip }: { text: string; tooltip?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-gray-700">{text}</p>
    </div>
  );
}

function IncludedItemDark({ text, tooltip }: { text: string; tooltip?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-gray-300">{text}</p>
    </div>
  );
}
