import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function WebsiteDifference() {
  useSEO({ title: "Why Not Just Use Shopify or WooCommerce? | Grunt", description: "Shopify and WooCommerce give you a store. Grunt gives you a business — with AI that sells for you, 24/7, without the tech headaches.", keywords: "Grunt vs Shopify, Grunt vs WooCommerce, better than Shopify, AI website vs Shopify", path: "/website-difference" });

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Why not just use Shopify or WooCommerce?</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-6xl text-gray-900 leading-tight mb-6">
            They build you a store.
            <span className="block text-orange-500">Grunt builds you a business.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-8">
            Shopify and WooCommerce give you a place to sell. Grunt gets you the customers, manages your store from WhatsApp, and costs a fraction of the price.
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = "https://app.getgrunt.co/sign-up"}
            className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Comparison Cards */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">

            {/* Card 1 — Cost */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">The Cost</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[9px] font-bold">S</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">Shopify adds up...</span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { label: "Shopify Basic Plan", price: "$39/mo" },
                    { label: "Theme purchase", price: "$350 once" },
                    { label: "App plugins (avg)", price: "$80/mo" },
                    { label: "Payment fees", price: "2% per sale" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-500">{item.label}</span>
                      <span className="text-[10px] font-semibold text-red-500">{item.price}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 mt-2 pt-2 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-700">Year 1 total</span>
                    <span className="text-[11px] font-bold text-red-500">~$2,000+</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">Expensive before you make a sale.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt costs...</span>
                </div>
                <div className="bg-white rounded-xl border border-emerald-100 p-3 text-center">
                  <p className="text-3xl font-bold text-gray-900">$19.99</p>
                  <p className="text-[11px] text-gray-400">per month — everything included</p>
                  <div className="mt-2 grid grid-cols-2 gap-1">
                    {["Website", "Logo", "AI Sales", "Analytics"].map((f) => (
                      <div key={f} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[8px]">✓</span>
                        </div>
                        <span className="text-[10px] text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">No surprises. No transaction fees.</span>
                </div>
              </div>
            </div>

            {/* Card 2 — Making Changes */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Making Changes</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[9px] font-bold">S</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">Shopify requires...</span>
                </div>
                <div className="space-y-2">
                  {[
                    "Hire a Shopify developer",
                    "Wait days for changes",
                    "Pay $50–$150/hr",
                    "Hope they understood you",
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-red-500 text-[8px]">✕</span>
                      </div>
                      <span className="text-[10px] text-gray-500">{s}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">You can't do it yourself.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt lets you...</span>
                </div>
                {/* WhatsApp chat mockup */}
                <div className="bg-[#ece5dd] rounded-xl p-2.5 space-y-1.5">
                  <div className="flex justify-end">
                    <div className="bg-[#dcf8c6] rounded-2xl rounded-tr-sm px-2.5 py-1.5 max-w-[80%]">
                      <p className="text-[10px] text-gray-800 leading-snug">📸 [photo of new shoes]</p>
                      <p className="text-[10px] text-gray-800 leading-snug">Nike Air Max, size 8–12, $120</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-white rounded-2xl rounded-tl-sm px-2.5 py-1.5 max-w-[80%] shadow-sm">
                      <div className="flex items-center gap-1 mb-0.5">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[7px]">✓</span>
                        </div>
                        <span className="text-[9px] font-semibold text-gray-700">Grunt</span>
                      </div>
                      <p className="text-[10px] text-gray-600 leading-snug">Product added to your store! ✅</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Manage your store from WhatsApp.</span>
                </div>
              </div>
            </div>

            {/* Card 3 — Getting Sales */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Getting Sales</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[9px] font-bold">S</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">Shopify says...</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">"Your store is ready. Now go market it yourself — run ads, do SEO, build a following, send emails..."</p>
                <div className="mt-3 space-y-1">
                  {["Marketing tools: not included", "AI sales agent: not included", "WhatsApp follow-up: not included"].map((s, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-red-500 text-[8px]">✕</span>
                      </div>
                      <span className="text-[10px] text-gray-500">{s}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">You're on your own for sales.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="space-y-2">
                  {[
                    "AI sales agent talks to every visitor",
                    "WhatsApp follow-ups sent automatically",
                    "Abandoned cart recovered by AI",
                    "SEO optimised from day one",
                  ].map((s, i) => (
                    <div key={i} className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-100">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span className="text-[11px] text-gray-700">{s}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Grunt sells for you. 24/7.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing comparison */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-purple-600 mb-4 tracking-wide uppercase">Everything included</p>
          <h2 className="font-bold tracking-tight text-4xl sm:text-5xl text-gray-900 leading-tight mb-4">
            Why pay for<br />multiple tools?
          </h2>
          <p className="text-gray-500 text-lg mb-16">Replace 7 subscriptions with one simple plan.</p>
          <div className="relative h-52 sm:h-56 mb-16 select-none">
            {[
              { label: "Website Builder", price: "$20",  bg: "bg-purple-600",  style: { left: "2%",  top: "55%", transform: "rotate(-8deg)" } },
              { label: "SEO Tools",       price: "$249", bg: "bg-orange-500",  style: { left: "22%", top: "10%", transform: "rotate(4deg)"  } },
              { label: "Logo Design",     price: "$13",  bg: "bg-orange-400",  style: { left: "38%", top: "38%", transform: "rotate(-5deg)" } },
              { label: "AI Chat",         price: "$24",  bg: "bg-emerald-600", style: { left: "30%", top: "62%", transform: "rotate(6deg)"  } },
              { label: "Lead Gen",        price: "$49",  bg: "bg-red-500",     style: { left: "60%", top: "20%", transform: "rotate(-6deg)" } },
              { label: "Analytics",       price: "$19",  bg: "bg-purple-500",  style: { left: "64%", top: "55%", transform: "rotate(8deg)"  } },
              { label: "Email Marketing", price: "$20",  bg: "bg-orange-500",  style: { left: "82%", top: "38%", transform: "rotate(-4deg)" } },
            ].map(({ label, price, bg, style }) => (
              <span key={label} className={`absolute ${bg} text-white text-[13px] font-bold px-4 py-2 rounded-full whitespace-nowrap shadow-lg`} style={style}>
                {label} <span className="opacity-70 font-normal">{price}</span>
              </span>
            ))}
          </div>
          <div className="flex items-end justify-center gap-16 sm:gap-24">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Typical spend</p>
              <p className="text-3xl font-bold text-red-500 line-through opacity-80">$394/m</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Grunt Studio</p>
              <p className="text-3xl font-bold text-gray-900">$19.99/mo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-5xl text-white mb-4">
            Stop paying more.<br />
            <span className="text-orange-500">Start selling more.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">Your website, your logo, and an AI sales team — for less than $20/month.</p>
          <Button
            size="lg"
            onClick={() => window.location.href = "https://app.getgrunt.co/sign-up"}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-10 text-base font-semibold"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
