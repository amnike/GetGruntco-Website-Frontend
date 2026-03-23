import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight, CheckCircle2, Eye, ShoppingCart, Film } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SiGoogleanalytics, SiShopify, SiHotjar } from "react-icons/si";

import _a from "@assets/frank-body-logo-black-cmyk_1771389838353.png";
import _b from "@assets/Lush_logo_logotype_1771390160886.png";
import _c from "@assets/306-3062269_uniqlo-logo_1771390300984.png";
import _e from "@assets/Lululemon-Logo-PNG-Clipart_1771390492347.png";
import _f from "@assets/aritzia-logo-2017-_1771390520617.png";
import _g from "@assets/Luseta-logo_1771390523863.png";

const _logos = [_a, _b, _c, _e, _f, _g];

const SIGNUP_URL = "https://app.getgrunt.co/sign-up";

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

function ToolCard({ name, icon, tells, cant }: { name: string; icon: React.ReactNode; tells: string; cant: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 mb-3">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-base font-semibold text-gray-900">{name}</span>
      </div>
      <div className="mb-4">
        <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-1.5">What it tells you</div>
        <p className="text-sm text-gray-400 leading-relaxed">{tells}</p>
      </div>
      <div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-gray-900 mb-1.5">What it can not tell you</div>
        <p className="text-sm text-gray-600 leading-relaxed">{cant}</p>
      </div>
    </div>
  );
}

function SessionReplay() {
  const lines = [
    { time: "0:00", text: "Visitor lands from your ad", type: "n" as const },
    { time: "0:06", text: "Opens the product page", type: "n" as const },
    { time: "0:18", text: "Reads the title, looks at photos", type: "n" as const },
    { time: "0:31", text: "Scrolls down to the price. Pauses.", type: "w" as const },
    { time: "0:39", text: "Scrolls to reviews", type: "w" as const },
    { time: "0:48", text: "Back to the price", type: "w" as const },
    { time: "0:55", text: "Back to reviews again", type: "w" as const },
    { time: "1:04", text: "Cursor moves toward Add to Cart...", type: "h" as const },
    { time: "1:06", text: "Hovers. 2 seconds.", type: "h" as const },
    { time: "1:08", text: "Pulls away.", type: "x" as const },
    { time: "1:14", text: "Leaves.", type: "x" as const },
  ];
  const colorMap = { n: "text-gray-400", w: "text-amber-500", h: "text-gray-900", x: "text-red-500 font-semibold" };
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const vis = useVisible(ref);
  useEffect(() => {
    if (!vis) return;
    const iv = setInterval(() => setShown(p => Math.min(p + 1, lines.length)), 600);
    return () => clearInterval(iv);
  }, [vis]);

  return (
    <div ref={ref} className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 mb-3">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-900">One visitor. One session.</span>
        <span className="text-xs text-gray-400">Real behavior</span>
      </div>
      <div className="min-h-[280px]">
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} className={`flex gap-3 py-1.5 transition-opacity duration-300 ${i >= shown - 2 ? "opacity-100" : "opacity-40"}`}>
            <span className="font-mono text-xs text-gray-400 w-8 text-right shrink-0">{l.time}</span>
            <span className={`text-sm leading-relaxed ${colorMap[l.type]}`}>{l.text}</span>
          </div>
        ))}
        {shown > 0 && shown < lines.length && (
          <div className="py-1.5 pl-11">
            <span className="inline-block w-1 h-1 rounded-full bg-gray-400 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdFigureOutWhy() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">
              For store owners who are tired of guessing
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-2">
              Finally understand why
            </h1>
            <h1 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              visitors are not buying.
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              Your analytics tools tell you people leave. They do not tell you why. Grunt does. It watches how every visitor behaves, figures out what is stopping them, and tells you in plain English.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex gap-3 justify-center flex-wrap">
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3.5 px-8 rounded-xl transition-colors text-sm"
              >
                Find Out Why <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#what-grunt-sees"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 font-semibold py-3.5 px-8 rounded-xl border border-gray-200 transition-colors text-sm"
              >
                See how it works
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="mt-10 sm:mt-12">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Over 10,000 stores using Grunt</p>
              <div className="flex items-center justify-center gap-8 flex-wrap">
                {_logos.map((src, i) => (
                  <div
                    key={i}
                    className="h-8 opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer"
                    style={{ backgroundImage: `url(${src})`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", width: 85 }}
                    role="presentation"
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2 text-center">
              Grunt vs. what you're using now
            </h2>
            <p className="text-sm text-gray-500 text-center mb-8">
              Same goal: more sales. Very different results.
            </p>

            {(() => {
              const rows = [
                { feature: "Tells you why visitors aren't buying", hotjar: false, clarity: false, grunt: true },
                { feature: "Shows you exactly what to fix on your page", hotjar: false, clarity: false, grunt: true },
                { feature: "Fixes problems on your site for you", hotjar: false, clarity: false, grunt: true },
                { feature: "Makes changes without a developer", hotjar: false, clarity: false, grunt: true },
                { feature: "Helps you increase conversions", hotjar: false, clarity: false, grunt: true },
                { feature: "Tells you which products to push", hotjar: false, clarity: false, grunt: true },
              ];
              return (
                <>
                  <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider w-[40%]"></th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                            <div className="flex items-center justify-center gap-1.5"><SiHotjar className="w-3.5 h-3.5 text-orange-500" /> Hotjar</div>
                          </th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                            <div className="flex items-center justify-center gap-1.5"><Eye className="w-3.5 h-3.5 text-blue-500" /> Clarity</div>
                          </th>
                          <th className="text-center py-3 px-3 text-xs font-medium text-emerald-600 uppercase tracking-wider bg-emerald-50/50">
                            <div className="flex items-center justify-center gap-1.5 font-semibold">Grunt</div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, i) => (
                          <tr key={i} className={`border-b border-gray-100 last:border-0 ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                            <td className="py-3 px-4 text-sm text-gray-700 font-medium">{row.feature}</td>
                            <td className="py-3 px-3 text-center">{row.hotjar ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                            <td className="py-3 px-3 text-center">{row.clarity ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                            <td className="py-3 px-3 text-center bg-emerald-50/30">{row.grunt ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-gray-300 text-lg">✕</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="md:hidden space-y-3">
                    {rows.map((row, i) => (
                      <div key={i} className="bg-white rounded-xl border border-gray-200 p-4">
                        <p className="text-sm text-gray-900 font-semibold mb-3">{row.feature}</p>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5">
                            <SiHotjar className="w-4 h-4 text-orange-500" />
                            <span className="text-[10px] text-gray-400 font-medium">Hotjar</span>
                            {row.hotjar ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                          <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg py-2.5">
                            <Eye className="w-4 h-4 text-blue-500" />
                            <span className="text-[10px] text-gray-400 font-medium">Clarity</span>
                            {row.clarity ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                          <div className="flex flex-col items-center gap-1 bg-emerald-50 rounded-lg py-2.5 border border-emerald-100">
                            <span className="text-[10px] font-bold text-emerald-700">Grunt</span>
                            <span className="text-[10px] text-emerald-600">&nbsp;</span>
                            {row.grunt ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <span className="text-gray-300 text-sm">✕</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}

            <p className="text-sm text-gray-500 text-center mt-6">
              Hotjar and Clarity show you what happened. Grunt tells you why — and fixes it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What Grunt Sees */}
      <section id="what-grunt-sees" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              What Grunt sees that they can not
            </div>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 leading-tight mb-2">
              This is what actually happens on your store.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              One real visitor. One session. Watch what Grunt picks up that no other tool shows you.
            </p>
          </FadeIn>

          <FadeIn delay={60}>
            <SessionReplay />
          </FadeIn>

          <FadeIn delay={100}>
            <div className="rounded-xl bg-gray-50 border border-gray-200 p-5 mb-3">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-900">Google Analytics says:</strong> <span className="text-gray-400">"1 bounce."</span>
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-1">
                <strong className="text-gray-900">Shopify Analytics says:</strong> <span className="text-gray-400">"Session: 1m 14s. No conversion."</span>
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-1">
                <strong className="text-gray-900">Hotjar says:</strong> <span className="text-gray-400">"Here is a video you can rewatch."</span>
              </p>
              <div className="h-px bg-gray-200 my-4" />
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-900">Grunt says:</strong> "This visitor wanted to buy. They went back to the price 3 times and read reviews looking for justification. They moved their cursor to Add to Cart and pulled away. <strong className="text-gray-900">Your product description is not selling the value at this price.</strong> Here is the fix."
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[680px] mx-auto">
          <FadeIn>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-5">
              How it works
            </div>
            <div className="space-y-0">
              {[
                { n: "1", t: "Install Grunt on your store", d: "30 seconds. One click from the Shopify App Store or WooCommerce. No code. Tiny script that will not slow anything down." },
                { n: "2", t: "Grunt watches every visitor", d: "Not just page views. It tracks where they hesitate, what they go back to, whether they approach the Buy button, how long they look at the price before leaving. 39 signals per session." },
                { n: "3", t: "You get a diagnosis in plain English", d: "No charts to interpret. No dashboards to learn. Grunt tells you: \"Here is what is wrong with this page, here is how many visitors it affected, here is what to do about it.\"" },
                { n: "4", t: "Grunt fixes it for you", d: "This is the part other tools do not do. Grunt writes the actual fix and deploys it to your live store via the official platform API. Takes about 12 seconds. One-click rollback if you do not like it." },
              ].map((step, i) => (
                <div key={i} className={`flex gap-4 py-5 ${i < 3 ? "border-b border-gray-200" : ""}`}>
                  <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-sm font-semibold text-gray-400 shrink-0">
                    {step.n}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-gray-900 mb-1">{step.t}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* This Is For You If */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mx-auto">
          <FadeIn>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
              <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-4">
                This is for you if
              </div>
              {[
                "You have a store and people visit but do not buy",
                "You have changed your prices, photos, or descriptions and nothing changed",
                "You are spending money on ads and the clicks are not turning into sales",
                "You look at your analytics and have no idea what to do next",
                "You have been told to \"optimize your conversion rate\" but you do not know where to start",
              ].map((line, i) => (
                <div key={i} className={`flex items-start gap-3 py-3 ${i < 4 ? "border-b border-gray-200" : ""}`}>
                  <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-gray-600 leading-relaxed">{line}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Cost of Not Knowing */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[680px] mx-auto">
          <FadeIn>
            <h3 className="font-bold tracking-tight text-xl sm:text-2xl text-gray-900 mb-4">
              The cost of not knowing.
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Every day you do not know why visitors are not buying, you are making changes based on hunches. Maybe you lower the price when the real problem is your product description. Maybe you change your photos when the real problem is that the Buy button is not visible when people are ready to click.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              You end up spending time, money, and energy on the wrong things. And the frustrating part? The answer was there the whole time. In how your visitors actually behaved. You just could not see it.
            </p>
            <p className="text-base font-medium text-gray-900">
              Now you can.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px] mx-auto text-center">
          <FadeIn>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-tight mb-2">
              Find out what is going wrong.
            </h2>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl md:text-4xl text-gray-400 italic leading-tight mb-6">
              For free.
            </h2>
            <p className="text-base text-gray-500 leading-relaxed max-w-md mx-auto mb-8">
              Install in 30 seconds. First diagnosis is free. Works whether you have 5 visitors a day or 5,000. If Grunt does not find anything useful, uninstall in one click.
            </p>
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3.5 px-8 rounded-xl transition-colors text-sm"
            >
              Try Grunt Free <ArrowRight className="w-4 h-4" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-4">
              {["30 second install", "No credit card", "Works with Shopify & WooCommerce"].map((text) => (
                <span key={text} className="text-xs text-gray-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  {text}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Free Analysis */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 text-center">
              <h3 className="text-base font-medium text-gray-900 mb-1">
                Not ready to install?
              </h3>
              <p className="text-sm text-gray-400 mb-6">
                Drop your store URL. We will show you what Grunt finds. Free. No strings.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(SIGNUP_URL, '_blank');
                }}
                className="flex gap-2 max-w-md mx-auto"
              >
                <input
                  type="text"
                  placeholder="yourstore.myshopify.com"
                  className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors shrink-0"
                >
                  Analyze
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}