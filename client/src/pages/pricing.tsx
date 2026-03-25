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
            Start free, upgrade when you're ready. Only pay for what your business actually needs.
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
              <div className="flex-1">
                <ProductRow product="Launch & Growth" detail="Basic AI assistance launching and finding customers for your brand" tooltip="Get a simple starting point — Grunt helps you figure out what to focus on first and how to find your first customers, even if you're starting from scratch." />
                <ProductRow product="See What To Sell" detail="1 validated product or service idea with real demand data" tooltip="We scan TikTok, Instagram, Facebook, and ChatGPT across every city to find the most searched products and services — so you know real demand exists before you invest anything." />
                <ProductRow product="Logo & Website" detail="Starter logo + Starter website" tooltip="A clean starter logo and a one-page sales site for your business — handles up to 100 visitors per month, enough to test the market." />
                <ProductRow product="Social Media Content" detail="1 high-converting social post" tooltip="One AI-written post built to turn followers into buyers — not just rack up likes. Written for your product and audience." />
                <ProductSubItem detail="1 social media audit" tooltip="We review your current social presence and tell you exactly what's working, what isn't, and what to fix first." />
                <ProductRow product="AI Sales Agent (Free Trial)" detail="7 day trial of basic AI Sales Assistant for website to sell your products or services" tooltip="Try the AI sales assistant free for 7 days — it answers questions and nudges visitors toward buying on your website, 24/7." />
                <ProductRow product="Get More Customers" detail="See why some visitors don't buy. (limited report)" tooltip="A limited snapshot of why visitors leave without buying — enough to spot your biggest friction point before you upgrade for the full picture." />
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
                <div>
                  <ProductRow product="Launch & Growth" detail="Advanced AI Assistance launching and finding customers for your brand" tooltip="Whether you're starting from scratch or already running, we give you a clear action plan — what to do first, what to fix, and exactly how to get your first or next customers." />
                  <ProductRow product="See What To Sell" detail="Find in demand products and services with advanced insights" tooltip="We scan TikTok, Instagram, Facebook, and ChatGPT across every city to find the most searched products and services — then give you profit margins, sourcing options, and the top cities already buying." />
                  <ProductRow product="Logo & Website" detail="Full logo, website, SEO + GEO & branding kit" tooltip="Primary logo, alternates, icon, brand colors, typography, and a full website — plus a branding kit so every post and ad looks consistent." />
                  <ProductRow product="Social Media Content" detail="7 high-converting posts/week + step by step plan to get customers" tooltip="7 AI-written posts per week built to convert, a weekly review of what's working, and hands-on help getting your first Meta ad set up properly." />
                  <ProductRow product="AI Sales Agent" detail="Basic AI Sales Assistant for website to sell your products or services 24/7" tooltip="A basic AI assistant embedded on your website that answers questions, handles enquiries, and nudges visitors toward buying — around the clock, no staff needed." />
                  <ProductRow product="Get More Customers" detail="See why 100 visitors don't buy & auto-fix 2 store issues/month" tooltip="Track 100 visitors with session recordings, see exactly where they drop off, and automatically identify and fix 2 store issues every month." />
                  <ProductRow product="Trending Product Alert" detail="Get notified when demand spikes in your niche — before competitors" tooltip="We monitor TikTok, Instagram, Facebook, and ChatGPT for demand surges in your category. When something starts trending, you get alerted first so you can stock or sell it before your competitors even notice." />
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
                  <ProductRow dark product="Build an App" detail="We build your custom business app" tooltip="Tell us what you need and we build it — booking systems, inventory tools, customer portals, anything your business runs on." />
                  <ProductRow dark product="See What To Sell" detail="See what competitors are doing to win customers" tooltip="We analyse what your competitors are doing — their top products, pricing, positioning, and what's actually winning them customers — so you can do the same." />
                  <ProductRow dark product="Get Help Selling" detail="6 ad creatives & Meta campaign audits" tooltip="6 Meta ad creatives per month ready to upload, plus we audit your campaigns, identify what's wasting budget, and give you a fix-by-fix action plan." />
                  <ProductRow dark product="WhatsApp Store Manager" detail="Manage your store from WhatsApp" tooltip="Update inventory, check orders, send invoices, and manage customers — all without opening a laptop. Just message your AI and it handles it." />
                  <ProductRow dark product="AI Sales Agent" detail="Sells your products or services 24/7 while you sleep" tooltip="Your AI agent answers questions, qualifies leads, and closes sales on WhatsApp around the clock — 200 outbound messages per month so your business never stops selling." />
                  <ProductRow dark product="Win-Back Campaigns" detail="Automatically re-engage customers who stopped buying" tooltip="AI identifies customers who haven't bought in 30 or 60 days and automatically sends them a WhatsApp message with a reason to come back — an offer, a reminder, or a new product. Runs on autopilot." />
                  <ProductRow dark product="Upsell Engine" detail="Sell more to every customer automatically after they buy" tooltip="After every purchase, the AI automatically suggests the next product or service that customer should get — increasing your average order value without any extra work from you." />
                  <ProductRow dark product="Get More Customers" detail="See why ALL visitors don't buy & auto-fix 10 store issues/month" tooltip="Full visibility on every visitor — no cap. We identify what's stopping them from buying and automatically fix 10 store issues every month so your site keeps converting better." />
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
                <CompareGroup label="Launch & Growth" />
                <CompareRow feature="Launch action plan" free="Basic" pro="Full" max="Full" highlight />
                <CompareRow feature="Customer acquisition strategy" free={false} pro={true} max={true} />

                <CompareGroup label="See What To Sell" />
                <CompareRow feature="Searches per month" free="1" pro="3" max="30" highlight />
                <CompareRow feature="Profit margins & sourcing" free={false} pro={true} max={true} />
                <CompareRow feature="Top-selling cities" free={false} pro={true} max={true} />
                <CompareRow feature="Trending Product Alert" free={false} pro={true} max={true} />
                <CompareRow feature="What competitors did to win customers" free={false} pro={false} max={true} />

                <CompareGroup label="Logo & Website" />
                <CompareRow feature="Logo" free="Starter" pro="Full package" max="Full package" highlight />
                <CompareRow feature="Website" free="Basic (100 visitors/mo)" pro="Full website" max="Full website" />
                <CompareRow feature="SEO + GEO optimisation" free={false} pro={true} max={true} />
                <CompareRow feature="Branding kit" free={false} pro={true} max={true} />

                <CompareGroup label="Build an App" />
                <CompareRow feature="Custom business app" free={false} pro={false} max={true} highlight />

                <CompareGroup label="Social Media Content" />
                <CompareRow feature="High-converting posts" free="1/month" pro="7/week" max="7/week" highlight />
                <CompareRow feature="Social media audit" free="1 (one time)" pro="Weekly" max="Weekly" />
                <CompareRow feature="Ad creatives (Meta)" free={false} pro={false} max="6/month" />
                <CompareRow feature="Meta campaign audits & fix recommendations" free={false} pro={false} max={true} />

                <CompareGroup label="WhatsApp Store Manager" />
                <CompareRow feature="Manage store from WhatsApp" free={false} pro={false} max={true} highlight />

                <CompareGroup label="AI Sales Agent" />
                <CompareRow feature="Website AI Sales Assistant" free="7-day trial" pro="Basic" max="Full" highlight />
                <CompareRow feature="WhatsApp messages/month" free={false} pro={false} max="200/month" />
                <CompareRow feature="Sells 24/7 while you sleep" free={false} pro="Website only" max="Website + WhatsApp" />
                <CompareRow feature="Win-Back Campaigns" free={false} pro={false} max={true} />
                <CompareRow feature="Upsell Engine" free={false} pro={false} max={true} />

                <CompareGroup label="Get More Customers" />
                <CompareRow feature="See why visitors don't buy" free="Limited report" pro={true} max={true} highlight />
                <CompareRow feature="Visitor tracking" free={false} pro="100 visitors" max="All visitors" />
                <CompareRow feature="Auto-fix store issues/month" free={false} pro="2" max="10" />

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
            <AccordionItem value="catch" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What's the catch with the free plan?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                No catch. No credit card needed. You get a real taste of what Grunt can do — limited searches, a starter logo and basic website, and one post a month. It's enough to see if it works for your business before you put any money in.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="tech-skills" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Do I need any technical skills or a team?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                None. Grunt is built for business owners, not developers. You tell it what you need in plain language and it handles the rest. No setup headaches, no hiring, no agency calls.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ownership" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Who owns the logos, website, and content Grunt creates?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Logos and graphic assets are yours to download and keep — they belong to you outright. Websites, apps, and anything built and hosted on the Grunt platform are owned by Grunt and remain live as long as your subscription is active.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="no-business" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can I use Grunt if I don't have a business yet?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes — Launch & Growth is built exactly for this. Grunt helps you figure out what to sell, builds your brand from scratch, and gives you a step-by-step plan to get your first customers. You don't need to have anything figured out before you start.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="results" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                How long until I see results?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Market research runs in minutes. Your logo and website are ready within days. Social content starts publishing immediately. Your AI sales agent starts selling the day it goes live. Win-back campaigns and the upsell engine typically show revenue impact within the first 30 days.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ai-mistakes" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What if the AI says or does something wrong?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Grunt handles the repetitive, predictable work — research, content, sales messages, customer follow-ups. You stay in control and can review anything before it goes out. When something needs a human decision, it flags it rather than guessing.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="max-worth" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Is Max actually worth the price?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Max replaces what used to cost a full team. A custom app, an AI closing sales 24/7 on WhatsApp, win-back campaigns reactivating customers who stopped buying, an upsell engine increasing every order, a full logo and website, competitor tracking, and content that goes out every week — all running without you touching it. If your business makes money, Max pays for itself fast.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="upgrade" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can I upgrade or downgrade anytime?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes. Switch plans at any time. Upgrades kick in immediately. Downgrades take effect at the end of your billing cycle. No fees, no penalties, no drama.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cancel" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What if I cancel?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Cancel anytime with no penalties and no locked-in contracts. Your logos and graphic assets are yours to keep. Websites, apps, and platform-hosted assets go offline when your subscription ends — re-subscribe anytime and everything comes back instantly.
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
                More customers. More sales.
                <span className="block text-emerald-400">Less work.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
                Start free. Add tools as you grow. Upgrade when you're ready to go all in.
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
                <span>Start today</span>
                <span className="text-gray-700">·</span>
                <span>Cancel anytime</span>
                <span className="text-gray-700">·</span>
                <span>No contracts</span>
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
    <div className="relative flex items-start py-1 pl-7">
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
    <div className={`relative flex items-start gap-3 py-2.5 border-t first:border-t-0 ${dark ? "border-white/10" : "border-gray-100"}`}>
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
