import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, TrendingUp, DollarSign, Globe, Zap, BarChart3, ShieldCheck, Target } from "lucide-react";
import { MarketResearchAnimation } from "@/components/market-research-animation";
import { useState, useEffect, useRef } from "react";
import matchaProductImg from "@assets/image_1774697916010.png";
import shopifyDashImg from "@assets/Google_Chrome_2026-03-27_19.12.55_1774697494067.png";

const RESEARCH_EXAMPLES = [
  "Services that generate $10,000 a month",
  "Products that can make $100,000 a year",
  "Low competition products selling in New York",
  "High margin items trending on TikTok right now",
  "Physical products under $20 with 5x markup",
  "Digital products with recurring income",
  "What to sell to women aged 25–40 in the UK",
  "Untapped niches with less than 50 sellers",
];

function HeroPromptBox() {
  const [animText, setAnimText] = useState("");
  const [userText, setUserText] = useState("");
  const [focused, setFocused] = useState(false);
  const r = useRef({ exIdx: 0, deleting: false, text: "" });
  const handleSubmit = () => {
    const params = new URLSearchParams({ source: "research" });
    if (userText.trim()) params.set("prompt", userText.trim());
    window.open(`https://app.getgrunt.co/?${params.toString()}`, "_blank");
  };
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = r.current;
      const target = RESEARCH_EXAMPLES[s.exIdx];
      if (!s.deleting) {
        if (s.text.length < target.length) {
          s.text = target.slice(0, s.text.length + 1);
          setAnimText(s.text);
          timer = setTimeout(tick, 52);
        } else {
          timer = setTimeout(() => { s.deleting = true; tick(); }, 2400);
        }
      } else {
        if (s.text.length > 0) {
          s.text = s.text.slice(0, -1);
          setAnimText(s.text);
          timer = setTimeout(tick, 30);
        } else {
          s.deleting = false;
          s.exIdx = (s.exIdx + 1) % RESEARCH_EXAMPLES.length;
          timer = setTimeout(tick, 600);
        }
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 pt-3 pb-2 border-b border-gray-100">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">What are you trying to sell?</p>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-3 cursor-text" onClick={() => !focused && setFocused(true)}>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
          {focused ? (
            <input
              autoFocus
              type="text"
              value={userText}
              onChange={e => setUserText(e.target.value)}
              onBlur={() => { setFocused(false); setUserText(""); }}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              className="flex-1 text-left text-sm text-gray-700 min-w-0 bg-transparent outline-none"
            />
          ) : (
            <p className="flex-1 text-left text-sm text-gray-700 min-w-0 min-h-[1.25rem] overflow-hidden whitespace-nowrap select-none">
              {animText || "\u00A0"}
              <span className="inline-block w-px h-3.5 bg-gray-600 ml-px align-middle animate-pulse" />
            </p>
          )}
          <button
            onClick={e => { e.stopPropagation(); handleSubmit(); }}
            className="flex-shrink-0 flex items-center gap-1 bg-gray-900 hover:bg-gray-800 text-white rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
          >
            <Zap className="w-3 h-3" />
            <span className="hidden sm:inline">Find Winners</span>
            <span className="sm:hidden">Go</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const benefits = [
  {
    icon: TrendingUp,
    title: "Find what's selling right now",
    desc: "See real-time trending products across Shopify, TikTok, Instagram, and more — before your competitors do.",
  },
  {
    icon: DollarSign,
    title: "Know your margins before you buy",
    desc: "Every product comes with retail price, cost to produce, and profit margin — so you never stock something that loses money.",
  },
  {
    icon: Globe,
    title: "Search any market, any niche",
    desc: "Type a product, category, or trend — Grunt scans millions of data points across 6 platforms in seconds.",
  },
  {
    icon: Zap,
    title: "Skip weeks of manual research",
    desc: "No more scrolling through TikTok, browsing competitor stores, or guessing what'll sell. One search. Done.",
  },
  {
    icon: BarChart3,
    title: "See where the demand is",
    desc: "Grunt shows you search volume, social engagement, and ad activity — so you stock what people are actually looking for.",
  },
  {
    icon: ShieldCheck,
    title: "Validate before you invest",
    desc: "See competition levels, trend direction, and profit potential — so you make decisions with data, not gut feelings.",
  },
];

const steps = [
  {
    num: "01",
    title: "Type what you're looking for",
    desc: "Enter a product, niche, or category — like \"skincare\" or \"phone accessories.\"",
  },
  {
    num: "02",
    title: "Grunt scans 6 platforms",
    desc: "Shopify stores, TikTok, Instagram, Facebook Ads, Google Trends, and ChatGPT — all at once.",
  },
  {
    num: "03",
    title: "Get a full report",
    desc: "Trending products, margins, competition level, and where the demand is coming from.",
  },
  {
    num: "04",
    title: "Pick winners and start selling",
    desc: "Sort by margin, trend score, or competition — then add to your store with confidence.",
  },
];

const faqs = [
  {
    q: "What platforms does Market Research scan?",
    a: "We scan Shopify stores, Instagram, TikTok, Facebook Ads, Google search trends, and ChatGPT recommendations — all in one search. That's over a million data points analyzed in seconds.",
  },
  {
    q: "How accurate are the margin estimates?",
    a: "We pull real retail prices from active stores and cross-reference with supplier costs. Margins are estimates based on current market data — they give you a strong starting point before you negotiate with suppliers.",
  },
  {
    q: "Can I search for products in my specific country?",
    a: "Yes. You can filter by region so you see what's trending and selling in your market — not just globally.",
  },
  {
    q: "How is this different from Google Trends?",
    a: "Google Trends shows you search interest. Grunt shows you search interest PLUS what's actually selling, at what margins, on which platforms, and how much competition there is. It's the full picture.",
  },
  {
    q: "Do I need any technical skills to use this?",
    a: "None at all. Type what you're looking for, hit search, and read the results. If you can use Google, you can use Market Research.",
  },
  {
    q: "Is this included in my Grunt subscription?",
    a: "Yes — Market Research is available on all paid plans. Free plan users get a limited number of searches per month.",
  },
];

export default function Research() {
  useSEO({ title: "AI Market Research — Find What's Selling | Grunt", description: "Spot trending products before your competitors. Grunt gives you real-time market signals from TikTok, Shopify, and more.", keywords: "AI market research, trending products, find what to sell, TikTok product research, Shopify trending", path: "/research" });
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">Market Research</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-4">
            Stop guessing what to sell.
          </h1>
          <p className="text-gray-400 italic text-lg mb-6">Find products that are already selling — before you spend a dime.</p>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Grunt scans Shopify, TikTok, Instagram, Facebook, Google, and ChatGPT to find trending products with real margins — so you stock winners, not guesses.
          </p>
          <HeroPromptBox />
          <div className="flex justify-center">
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const el = document.getElementById('how-it-works');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white"
            >
              See how it works
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 px-8">
        <div className="max-w-3xl mx-auto">
          <MarketResearchAnimation />
        </div>
      </section>

      {/* Social proof */}
      <section className="py-10 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-gray-200 overflow-hidden flex flex-col sm:flex-row min-h-[200px]">
            <img src={shopifyDashImg} alt="Shopify $9,260" className="w-full h-44 sm:w-56 sm:h-auto object-cover object-top shrink-0" />
            <div className="flex-1 p-8 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-3">Customer Success</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-snug mb-3">How Mojo Matcha found their winning product on Grunt and hit $9K/month after getting laid off.</h3>
              <p className="text-gray-500 text-base leading-relaxed mb-6">No business plan. No product idea. Just one search on Grunt — and they were selling within a week.</p>
              <a href="/case-studies" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors">Read the full case study <span aria-hidden>→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Everything you need to pick winners.
            </h2>
            <p className="text-gray-400 italic text-lg">No spreadsheets. No guesswork. Just data.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                  <b.icon className="w-5 h-5 text-gray-700" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              It's easy to use.
            </h2>
            <p className="text-gray-400 italic text-lg">Seriously, just 4 steps.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">Step {s.num}</span>
                <h3 className="font-semibold text-gray-900 text-lg mt-2 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">
                Most store owners pick products based on gut feeling.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                They scroll TikTok, copy competitors, or stock what they personally like. Then they wonder why it doesn't sell.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Grunt shows you what's actually trending, what margins look like, and where the demand is — so every product you add to your store has a real chance of selling.
              </p>
              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Find Winning Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5 space-y-3">
                <span className="text-sm font-semibold text-red-400">Without Grunt</span>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Scrolling TikTok for "ideas"</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Copying competitor products</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> No idea about real margins</li>
                  <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✕</span> Stocking products that don't sell</li>
                </ul>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 space-y-3">
                <span className="text-sm font-semibold text-emerald-600">With Grunt</span>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Data from 6 platforms</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Real margins before you buy</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Trend direction visible</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✓</span> Stock what's actually selling</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">6</p>
              <p className="text-gray-400">platforms scanned<br /><span className="text-sm">(in one search)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">1M+</p>
              <p className="text-gray-400">data points analyzed<br /><span className="text-sm">(per search query)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">30s</p>
              <p className="text-gray-400">to your first report<br /><span className="text-sm">(vs days of manual research)</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Common questions.
            </h2>
            <p className="text-gray-400 italic text-lg">Quick answers.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-lg font-medium text-gray-900 hover:no-underline py-5">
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

      {/* Us vs Them */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-3">Why not just use ChatGPT?</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ChatGPT gives you ideas.<br />
              <span style={{ color: "#F97316" }}>Grunt shows you what's selling.</span>
            </h2>
            <p className="text-gray-500 text-base max-w-md mx-auto">ChatGPT is a great assistant. But it can't check live sales data, real margins, or what's actually trending. Grunt can.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-5 font-medium text-gray-400 w-1/2"></th>
                  <th className="p-5 font-semibold text-gray-900 text-center bg-amber-50 border-x border-amber-100">Grunt</th>
                  <th className="p-5 font-medium text-gray-400 text-center">ChatGPT</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Shows you what people are actually buying right now",
                  "Tells you how much profit you'd make before you spend anything",
                  "Finds products you can start selling with no upfront stock",
                  "Spots what's blowing up before everyone else catches on",
                  "Helps you create ads to start selling straight away",
                  "Works for complete beginners — no experience needed",
                ].map((feature, i) => (
                  <tr key={i} className="border-b border-gray-100 last:border-0">
                    <td className="p-5 text-gray-700">{feature}</td>
                    <td className="p-5 text-center bg-amber-50 border-x border-amber-100">
                      <span className="text-emerald-500 font-bold text-base">✓</span>
                    </td>
                    <td className="p-5 text-center">
                      <span className="text-gray-300 font-bold text-base">✗</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
            Find your next bestseller.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Stop guessing what to stock. Let Grunt show you what's already working — across every platform that matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Try Market Research Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}