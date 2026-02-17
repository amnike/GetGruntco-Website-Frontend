import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Search, Zap, Shield, Store, RotateCcw, BarChart3, Brain, Wrench, CreditCard, ArrowRight, BookOpen, Fingerprint, Eye } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

interface HelpCategory {
  id: string;
  title: string;
  icon: typeof Zap;
  color: string;
  bgColor: string;
  articles: { q: string; a: string }[];
}

const helpCategories: HelpCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Zap,
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
    articles: [
      {
        q: "What is Grunt?",
        a: "Grunt is a conversion intelligence platform for e-commerce stores. It watches how visitors behave on your store — where they hesitate, what they skip, when they almost buy but don't — and then automatically fixes the issues causing lost sales. Think of it as a 24/7 conversion expert that diagnoses problems and deploys fixes while you sleep."
      },
      {
        q: "How do I install Grunt on my store?",
        a: "It's a one-click install. Go to the Shopify App Store, find Grunt, and click \"Add app.\" You'll authorize through Shopify's standard OAuth flow (no passwords shared), and Grunt connects to your store automatically. The whole process takes under 60 seconds. No code to paste, no theme files to edit, no developer needed."
      },
      {
        q: "How long until I see my first results?",
        a: "Grunt starts tracking visitor behavior immediately after install. Your first behavioral diagnosis is usually ready within 15 minutes. The first AI-generated fix can be deployed within 24 hours. Most stores see measurable conversion improvements within the first week."
      },
      {
        q: "Do I need any technical skills?",
        a: "No. Grunt is built for store owners, not developers. Everything happens automatically — the tracking, the diagnosis, the fix generation, and the deployment. You'll see plain-English reports explaining what's wrong and what Grunt is doing about it. If you can read an email, you can use Grunt."
      },
      {
        q: "What kind of stores does Grunt work with?",
        a: "Grunt works with any Shopify store, regardless of what you sell. Whether you're selling physical products, digital goods, or subscriptions, the behavioral intelligence engine adapts to your specific visitors and your specific conversion challenges. It works with any Shopify theme — Dawn, Prestige, custom themes, all of them."
      },
      {
        q: "Is there a minimum traffic requirement?",
        a: "Grunt works best with stores that get at least a few hundred visitors per month — enough for the behavioral engine to spot meaningful patterns. But there's no hard minimum. If you're getting traffic and want to convert more of it, Grunt can help."
      },
    ],
  },
  {
    id: "behavioral-intelligence",
    title: "Behavioral Intelligence",
    icon: Brain,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    articles: [
      {
        q: "What is behavioral intelligence?",
        a: "Behavioral intelligence is the science of reading what your visitors can't put into words. Instead of just counting pageviews and clicks, Grunt analyzes micro-behaviors — cursor hesitation patterns, scroll velocity changes, hover durations, exit trajectories, and more. These invisible signals reveal why visitors aren't buying, not just that they left."
      },
      {
        q: "What signals does Grunt track?",
        a: "Grunt tracks a range of proprietary behavioral signals including: scroll depth and velocity patterns, cursor movement and hover intent, click hesitation and micro-drift, form field friction, device-aware context, exit trajectory prediction, and more. Each signal tells a different part of the story. Combined, they create a complete picture of visitor intent."
      },
      {
        q: "How is this different from heatmaps?",
        a: "Heatmaps show you where people clicked. Grunt tells you why they didn't click. A heatmap says \"100 people left the page.\" Grunt says \"68% of visitors hesitated on the price for 5+ seconds before scrolling to reviews, found only 3 reviews, and bounced — suggesting a price-to-value gap that can be fixed by moving the value proposition above the price.\" That's the difference between data and diagnosis."
      },
      {
        q: "How is this different from Google Analytics?",
        a: "Google Analytics tells you what happened — bounce rates, session duration, conversion rates. Grunt tells you why it happened. GA says your product page has a 67% bounce rate. Grunt says visitors are seeing the price before they understand the value, and the lack of social proof is killing purchase confidence. Then Grunt fixes it."
      },
      {
        q: "What does \"patent-pending\" mean?",
        a: "Grunt's behavioral intelligence technology is patent-pending, meaning we've filed for patent protection on our methods for analyzing visitor micro-behaviors and automatically generating conversion fixes. This technology doesn't exist anywhere else — no other tool can read the signals Grunt reads."
      },
      {
        q: "Is the tracking pixel going to slow down my store?",
        a: "No. Grunt's behavioral tracking pixel is lightweight and loads asynchronously — it doesn't block page rendering or affect your page speed score. Your Lighthouse performance score stays the same. We designed it specifically to have zero impact on the shopping experience."
      },
    ],
  },
  {
    id: "fixes",
    title: "Fixes & Deployments",
    icon: Wrench,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    articles: [
      {
        q: "How do fixes get deployed?",
        a: "All fixes are deployed through the official Shopify Admin API — the same API that Shopify's own tools use. We don't inject JavaScript into your storefront, we don't paste code into your theme files, and we don't use any hacky workarounds. Your theme stays clean, your store stays fast, and everything goes through proper channels."
      },
      {
        q: "What kind of fixes does Grunt make?",
        a: "Grunt makes structural changes to your theme templates — things like reorganizing your product page layout so the value proposition appears before the price, surfacing review highlights near the buy button, adjusting form fields to reduce friction, improving mobile layouts, and adding trust signals where visitors hesitate. Every fix is based on actual behavioral data from your visitors."
      },
      {
        q: "Can I preview a fix before it goes live?",
        a: "On the Max plan, you can A/B test fixes before full deployment. On all plans, you can see exactly what changes Grunt is proposing before they go live. And every fix includes one-click rollback, so if something doesn't feel right, you can undo it instantly."
      },
      {
        q: "What if I don't like a fix?",
        a: "One click to undo it. Every change Grunt makes is versioned, and your original theme is saved before any modification. Rolling back takes under 2 seconds. Your store goes right back to the way it was. No questions asked."
      },
      {
        q: "Will fixes break my other Shopify apps?",
        a: "No. Grunt works through the Admin API and modifies theme templates at the Liquid level. It doesn't interfere with app blocks, app embeds, or scripts from other apps. If you're using Klaviyo, Yotpo, ReCharge, or any other app, Grunt works alongside them without conflict."
      },
      {
        q: "What happens to fixes if I uninstall Grunt?",
        a: "You keep every fix. They're native Liquid template changes in your theme — not dependent on Grunt running. If you uninstall, your store continues working exactly as it was, with all improvements intact. No residual scripts, no broken layouts, no dependency on us."
      },
      {
        q: "How fast are fixes deployed?",
        a: "From diagnosis to deployment, the average time is 47 seconds. Zero downtime. Visitors on your site during a fix won't even notice the transition. The whole process — detect the problem, write the fix, validate it, deploy it — happens automatically."
      },
    ],
  },
  {
    id: "rollback",
    title: "Rollback & Safety",
    icon: RotateCcw,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    articles: [
      {
        q: "How does one-click rollback work?",
        a: "Every change Grunt makes is saved as a versioned snapshot. Your original theme is preserved before any modification. To roll back, just click the \"Undo\" button next to any fix. In under 2 seconds, your previous version is restored. You can roll back individual fixes or go all the way back to your original theme."
      },
      {
        q: "Is my original theme always safe?",
        a: "Always. Before Grunt makes its very first change, it saves a complete copy of your original theme. This copy is never modified and is always available for one-click restore. No matter how many fixes Grunt deploys, your original starting point is preserved."
      },
      {
        q: "Can Grunt break my store?",
        a: "We run structural validation on every fix before deploying it. If a fix doesn't pass validation, it doesn't ship. Combined with one-click rollback on every change, the risk to your store is effectively zero. We're as protective of your store as you are."
      },
      {
        q: "How many versions are saved?",
        a: "It depends on your plan. Free saves the last 2 versions, Pro saves the last 30, and Max saves unlimited version history. On all plans, your original pre-Grunt theme is always preserved separately."
      },
    ],
  },
  {
    id: "shopify",
    title: "Shopify Integration",
    icon: Store,
    color: "text-green-600",
    bgColor: "bg-green-100",
    articles: [
      {
        q: "How does Grunt connect to my Shopify store?",
        a: "Through Shopify's standard OAuth 2.0 flow — the same way every legitimate Shopify app connects. You click \"Add app,\" Shopify asks you to authorize, and Grunt connects. We never see your login credentials. We only request the permissions we need (theme access for reading templates and deploying fixes)."
      },
      {
        q: "What Shopify permissions does Grunt need?",
        a: "Grunt requests read and write access to your theme files — that's how we read your templates to understand your store's structure, and how we deploy fixes through the Admin API. We don't access customer data, order data, payment information, or anything beyond what's needed for conversion optimization."
      },
      {
        q: "Does Grunt work with Shopify Plus?",
        a: "Yes. Grunt works with all Shopify plans — Basic, Shopify, Advanced, and Plus. The behavioral intelligence engine adapts to your store regardless of your Shopify plan level."
      },
      {
        q: "Does it work with custom Shopify themes?",
        a: "Yes. Grunt reads your theme's structure through the Admin API and generates fixes that are native to your specific template architecture. Whether you're using Dawn, a premium theme like Prestige or Impulse, or a fully custom theme built by a developer, Grunt adapts to your Liquid templates."
      },
      {
        q: "Will Grunt affect my Shopify page speed score?",
        a: "No. The tracking pixel loads asynchronously and doesn't block rendering. Fixes are native theme changes deployed through the Admin API, not injected scripts. Your Lighthouse score and Core Web Vitals stay the same."
      },
    ],
  },
  {
    id: "data-privacy",
    title: "Data & Privacy",
    icon: Shield,
    color: "text-gray-600",
    bgColor: "bg-gray-100",
    articles: [
      {
        q: "What data does Grunt collect?",
        a: "Grunt collects anonymous visitor behavior data — cursor movements, scroll patterns, click interactions, hover durations, and page navigation. We never collect personal information like names, emails, addresses, or payment details. All behavioral data is anonymized at collection."
      },
      {
        q: "Is Grunt GDPR compliant?",
        a: "Yes. Grunt is designed with privacy in mind. We collect only anonymized behavioral data, we don't use cookies for tracking, and we don't build personal profiles. Visitor behavior is analyzed in aggregate to identify conversion patterns, not to track individuals."
      },
      {
        q: "Who owns my data?",
        a: "You do. Your store data, behavioral insights, and conversion reports belong to you. We don't share your data with third parties, we don't sell it, and we don't use it to train models for other customers. Each store's behavioral data is isolated and private."
      },
      {
        q: "Can I delete my data?",
        a: "Yes. You can request a full data deletion at any time. If you uninstall Grunt, we'll delete all your behavioral data within 30 days. Your theme fixes stay (they're in your Shopify theme), but all data on our end is removed."
      },
    ],
  },
  {
    id: "pricing-billing",
    title: "Pricing & Billing",
    icon: CreditCard,
    color: "text-indigo-600",
    bgColor: "bg-indigo-100",
    articles: [
      {
        q: "What plans are available?",
        a: "Grunt offers three plans: Free ($0/month — 2 AI fixes, basic tracking, 1 page diagnosed), Pro ($19/month — 10 fixes/month, advanced tracking, all pages, 24/7 monitoring), and Max ($199/month — unlimited fixes, full behavioral intelligence, auto-deploy, A/B testing, dedicated support). All plans include one-click rollback and Shopify Admin API deployment."
      },
      {
        q: "Is there a free trial?",
        a: "The Free plan is always free — no trial period, no credit card required. You get 2 AI-generated fixes and basic behavioral tracking to see what Grunt can do. When you're ready for more, upgrade to Pro or Max."
      },
      {
        q: "Can I switch plans?",
        a: "Yes, anytime. Upgrades take effect immediately. Downgrades take effect at the end of your current billing cycle. All fixes deployed on a higher plan stay in your theme even if you downgrade — they're permanent theme changes."
      },
      {
        q: "What happens if I cancel?",
        a: "You keep every fix that was deployed. They're native Liquid template changes, not dependent on Grunt running. Cancel anytime — no penalties, no lock-in, no broken layouts. Your store continues working exactly as it was."
      },
      {
        q: "How does billing work?",
        a: "Billing is handled through Shopify's standard app billing system. Charges appear on your regular Shopify invoice. No separate payment setup required."
      },
    ],
  },
  {
    id: "reports",
    title: "Reports & Insights",
    icon: BarChart3,
    color: "text-rose-600",
    bgColor: "bg-rose-100",
    articles: [
      {
        q: "What's in a diagnosis report?",
        a: "Each diagnosis report includes: the specific conversion blocker identified, the behavioral evidence behind it (which signals triggered it), the estimated revenue impact, the recommended fix, and a confidence score. Reports are written in plain English — no analytics jargon."
      },
      {
        q: "How often do I get reports?",
        a: "Grunt generates diagnosis reports continuously as it identifies new conversion blockers. On Pro and Max plans, you also get a weekly performance digest summarizing what was fixed, the impact of each fix, and new opportunities identified."
      },
      {
        q: "Can I see which fixes are working?",
        a: "Yes. On Pro and Max plans, every deployed fix includes performance tracking — you can see how visitor behavior changed after the fix, whether the conversion blocker was resolved, and the estimated revenue impact. On the Max plan, you can also A/B test fixes to compare performance directly."
      },
      {
        q: "What does \"revenue impact\" mean?",
        a: "Revenue impact is Grunt's estimate of how much money a specific conversion blocker is costing you. It's calculated based on the number of visitors affected by the blocker, the estimated conversion loss, and your average order value. It helps you understand the dollar value of each fix."
      },
    ],
  },
];

export default function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = helpCategories.map((cat) => ({
    ...cat,
    articles: cat.articles.filter(
      (a) =>
        !searchTerm ||
        a.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.a.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter((cat) => cat.articles.length > 0);

  const displayCategories = activeCategory
    ? filteredCategories.filter((c) => c.id === activeCategory)
    : filteredCategories;

  const totalArticles = helpCategories.reduce((sum, cat) => sum + cat.articles.length, 0);

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-8 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <BookOpen className="w-3 h-3" />
            HELP CENTER
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-gray-900 mb-4 leading-[1.1]">
            How can we help?
          </h1>
          <p className="text-gray-600 max-w-md mx-auto mb-8">
            {totalArticles} articles across {helpCategories.length} topics. Find answers fast.
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for anything..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="pb-6 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                !activeCategory
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              All topics
            </button>
            {helpCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-6 px-4 sm:px-8 pb-16">
        <div className="max-w-3xl mx-auto space-y-8">
          {displayCategories.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-10 h-10 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-1">No results found</p>
              <p className="text-gray-400 text-sm">Try a different search term</p>
            </div>
          )}

          {displayCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-7 h-7 rounded-lg ${cat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                  </div>
                  <h2 className="font-semibold text-gray-900">{cat.title}</h2>
                  <span className="text-xs text-gray-400 font-mono">{cat.articles.length}</span>
                </div>

                <Accordion type="single" collapsible className="space-y-1.5">
                  {cat.articles.map((article, i) => (
                    <AccordionItem
                      key={`${cat.id}-${i}`}
                      value={`${cat.id}-${i}`}
                      className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden"
                    >
                      <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4 text-left">
                        {article.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-gray-600 pb-4 leading-relaxed">
                        {article.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/how-it-works" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <Eye className="w-5 h-5 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">How It Works</h3>
                <p className="text-xs text-gray-500">See the full visitor journey from landing to fix</p>
              </div>
            </Link>
            <Link href="/what-we-see-v2" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <Fingerprint className="w-5 h-5 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">What We Detect</h3>
                <p className="text-xs text-gray-500">Explore the behavioral signals we track</p>
              </div>
            </Link>
            <Link href="/pricing" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <CreditCard className="w-5 h-5 text-indigo-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">Pricing</h3>
                <p className="text-xs text-gray-500">Free, Pro, and Max plans compared</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-10 text-center">
            <h2 className="font-serif text-xl md:text-2xl text-white mb-3">
              Can't find what you're looking for?
            </h2>
            <p className="text-gray-400 max-w-md mx-auto mb-6 text-sm">
              Our team responds within a few hours. No bots, no tickets — just real people who know the product.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                onClick={() => window.location.href = 'mailto:nick@getgrunt.co'}
                className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8 font-semibold"
              >
                Email us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
