import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, X, Eye, Search, ShoppingCart, Wrench, TrendingUp, Package } from "lucide-react";
import { SiHotjar } from "react-icons/si";

const SIGNUP_URL = "https://app.getgrunt.co/";

function useVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return visible;
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(14px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const COMPARISON_ROWS = [
  {
    outcome: "Tells you why visitors aren't buying",
    icon: <Search className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Hotjar and Clarity show you heatmaps and recordings. You still have to figure out the 'why' yourself. Grunt tells you exactly what stopped each visitor from buying.",
  },
  {
    outcome: "Helps you make more sales",
    icon: <ShoppingCart className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Analytics tools measure your store. They don't grow it. Grunt identifies what's blocking sales and takes action to fix it.",
  },
  {
    outcome: "Helps you increase conversions",
    icon: <TrendingUp className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Knowing your bounce rate doesn't lower it. Grunt diagnoses the actual problem — like price shown before value — and restructures your page to convert.",
  },
  {
    outcome: "Fixes problems on your site for you",
    icon: <Wrench className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Hotjar and Clarity stop at showing you data. You still need a developer to make changes. Grunt writes the fix and deploys it to your live store.",
  },
  {
    outcome: "Makes changes without a developer",
    icon: <CheckCircle2 className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Hotjar and Clarity show you what's wrong, but you still need a developer to fix it. Grunt makes the changes and deploys them for you.",
  },
  {
    outcome: "Tells you which products to push",
    icon: <Package className="w-4 h-4" />,
    hotjar: false,
    clarity: false,
    grunt: true,
    detail: "Grunt analyzes visitor behavior across your store and tells you which products get the most interest — and which ones lose visitors.",
  },
];

const SCENARIOS = [
  {
    situation: "A visitor stares at your price for 8 seconds, scrolls to reviews, then leaves.",
    hotjar: "Shows you a colored blob on the price area. You'd have to watch the recording and guess what it means.",
    clarity: "Shows a session replay. You watch 4 minutes of footage and try to figure out the pattern yourself.",
    grunt: "Tells you: \"This visitor had a price concern. 68% of your visitors do the same thing. Your value proposition needs to appear before the price.\" Then fixes it.",
  },
  {
    situation: "Visitors add to cart but don't check out.",
    hotjar: "Shows your funnel drop-off percentage. Doesn't tell you why.",
    clarity: "Shows click maps on the checkout page. You still don't know what stopped them.",
    grunt: "Tells you: \"Visitors are dropping off because there are no trust signals near the checkout button. Adding 'Free Returns' and '30-Day Guarantee' badges would help.\" Then adds them.",
  },
  {
    situation: "Your ads bring traffic but nobody buys.",
    hotjar: "Shows you the bounce rate went up. Good luck figuring out why.",
    clarity: "Shows which pages they visited. Doesn't explain why they didn't convert.",
    grunt: "Tells you: \"Your landing page shows the price before explaining the product's value. Visitors leave within 3 seconds.\" Then restructures the page so value comes first.",
  },
];

export default function CompareHotjarClarity() {
  useEffect(() => {
    document.title = "Grunt vs Hotjar vs Clarity — See the Difference";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <section className="text-center mb-16">
            <FadeIn>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Eye className="w-4 h-4" />
                Comparison
              </div>
              <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-4 leading-tight">
                Grunt vs. Hotjar vs. Clarity
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                All three watch your visitors. Only one tells you why they're not buying — and fixes it for you.
              </p>
            </FadeIn>
          </section>

          <section className="mb-20">
            <FadeIn>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-4 px-5 text-xs font-medium text-gray-400 uppercase tracking-wider w-[40%]">What you actually need</th>
                      <th className="text-center py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <div className="flex flex-col items-center gap-1.5">
                          <SiHotjar className="w-5 h-5 text-orange-500" />
                          <span>Hotjar</span>
                        </div>
                      </th>
                      <th className="text-center py-4 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
                        <div className="flex flex-col items-center gap-1.5">
                          <Eye className="w-5 h-5 text-blue-500" />
                          <span>Clarity</span>
                        </div>
                      </th>
                      <th className="text-center py-4 px-4 text-xs font-medium text-emerald-700 uppercase tracking-wider bg-emerald-50/60">
                        <div className="flex flex-col items-center gap-1.5">
                          <img loading="lazy" decoding="async" src="/favicon.png" alt="Grunt" className="w-5 h-5" />
                          <span className="font-semibold">Grunt</span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, i) => (
                      <tr key={i} className={`border-b border-gray-100 last:border-0 ${i % 2 !== 0 ? 'bg-gray-50/30' : ''}`}>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2.5">
                            <div className="text-gray-400 flex-shrink-0">{row.icon}</div>
                            <span className="text-sm text-gray-800 font-medium">{row.outcome}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-center">
                          {row.hotjar
                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                            : <X className="w-5 h-5 text-gray-300 mx-auto" />}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {row.clarity
                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                            : <X className="w-5 h-5 text-gray-300 mx-auto" />}
                        </td>
                        <td className="py-4 px-4 text-center bg-emerald-50/30">
                          {row.grunt
                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                            : <X className="w-5 h-5 text-gray-300 mx-auto" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden space-y-3">
                {COMPARISON_ROWS.map((row, i) => (
                  <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="text-gray-400 flex-shrink-0">{row.icon}</div>
                      <span className="text-sm text-gray-900 font-semibold">{row.outcome}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5 px-2">
                        <SiHotjar className="w-4 h-4 text-orange-500" />
                        <span className="text-[10px] text-gray-400 font-medium">Hotjar</span>
                        {row.hotjar
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          : <X className="w-4 h-4 text-gray-300" />}
                      </div>
                      <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5 px-2">
                        <Eye className="w-4 h-4 text-blue-500" />
                        <span className="text-[10px] text-gray-400 font-medium">Clarity</span>
                        {row.clarity
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          : <X className="w-4 h-4 text-gray-300" />}
                      </div>
                      <div className="flex flex-col items-center gap-1 bg-emerald-50 rounded-lg py-2.5 px-2 border border-emerald-100">
                        <img loading="lazy" decoding="async" src="/favicon.png" alt="Grunt" className="w-4 h-4" />
                        <span className="text-[10px] text-emerald-700 font-semibold">Grunt</span>
                        {row.grunt
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          : <X className="w-4 h-4 text-gray-300" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          <section className="mb-20">
            <FadeIn>
              <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 text-center mb-3">
                Same visitor. Three different answers.
              </h2>
              <p className="text-sm text-gray-500 text-center mb-10">
                Here's what each tool actually tells you in real situations.
              </p>
            </FadeIn>

            <div className="space-y-6">
              {SCENARIOS.map((s, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                    <div className="bg-gray-900 px-5 py-3.5">
                      <p className="text-sm text-white font-medium">{s.situation}</p>
                    </div>
                    <div className="divide-y divide-gray-100">
                      <div className="flex items-start gap-3 px-5 py-4">
                        <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <SiHotjar className="w-4 h-4 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Hotjar</p>
                          <p className="text-sm text-gray-600">{s.hotjar}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 px-5 py-4">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Eye className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Clarity</p>
                          <p className="text-sm text-gray-600">{s.clarity}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 px-5 py-4 bg-emerald-50/40">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <img loading="lazy" decoding="async" src="/favicon.png" alt="Grunt" className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">Grunt</p>
                          <p className="text-sm text-gray-800 font-medium">{s.grunt}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>

          <section className="mb-20">
            <FadeIn>
              <div className="grid md:grid-cols-2 gap-6">
                {COMPARISON_ROWS.filter(r => !r.hotjar || !r.clarity).map((row, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                        {row.icon}
                      </div>
                      <h3 className="text-sm font-semibold text-gray-900">{row.outcome}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{row.detail}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>

          <section className="mb-8">
            <FadeIn>
              <div className="bg-gray-900 rounded-2xl p-8 sm:p-10 text-center">
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-white mb-3">
                  Stop measuring. Start selling.
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                  Hotjar and Clarity are great at showing you what happened. Grunt tells you why — and fixes it so it doesn't happen again.
                </p>
                <a href={SIGNUP_URL}>
                  <Button
                    size="lg"
                    className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-10 font-semibold"
                  >
                    Try Grunt Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <p className="text-sm text-gray-500 mt-4">
                  Free to install. First diagnosis in minutes.
                </p>
              </div>
            </FadeIn>
          </section>

        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
