import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function TheDifference() {
  useSEO({ title: "Why Grunt Beats ChatGPT for Business | Grunt", description: "ChatGPT tells you what to do. Grunt does it — and shows you the results. See why business owners choose Grunt over DIY AI tools.", keywords: "Grunt vs ChatGPT, why not use ChatGPT, AI business tool vs ChatGPT, better than ChatGPT for business", path: "/the-difference" });

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Why not just use ChatGPT?</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-6xl text-gray-900 leading-tight mb-6">
            ChatGPT gives you advice.
            <span className="block text-orange-500">Grunt gets it done.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-8">
            ChatGPT is a great assistant. But it can't click buttons, send messages, publish your site, or launch your app. Grunt can.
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

            {/* Get Customers */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Get Customers</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">"To get customers, try posting on Instagram, running Facebook ads, building an email list, and engaging in community forums..."</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">Just text. No action taken.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-[11px] text-gray-700">WhatsApp campaign sent to 340 leads</span>
                  </div>
                  <div className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="text-[11px] text-gray-700">AI follows up automatically</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Real customers. Real conversations.</span>
                </div>
              </div>
            </div>

            {/* Build Your Website */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Build Your Website</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <div className="bg-gray-900 rounded-lg p-2.5 font-mono text-[10px] text-green-400 leading-relaxed">
                  <span className="text-gray-500">{"<html>"}</span><br />
                  <span className="text-blue-400 ml-2">{"<head>..."}</span><br />
                  <span className="text-gray-500 ml-2">{"<body>..."}</span><br />
                  <span className="text-gray-600 text-[9px] mt-1 block">Copy this and host it yourself...</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">You still need to host it yourself.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="bg-white rounded-lg border border-emerald-100 overflow-hidden">
                  <div className="bg-gray-900 px-3 py-1.5 flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[10px] text-gray-400">yourstore.grunt.co</span>
                    <div className="ml-auto flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[9px] text-emerald-400">Live</span>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-[10px] font-bold text-gray-900">Your Store</p>
                    <p className="text-[9px] text-gray-400">Published in 60 seconds</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Live on the internet. Done.</span>
                </div>
              </div>
            </div>

            {/* Launch Your App */}
            <div className="rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Launch Your App</p>
              </div>
              <div className="mx-5 mb-4 rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">G</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">ChatGPT says...</span>
                </div>
                <div className="space-y-1.5">
                  {["1. Create an Apple developer account", "2. Build your app in Xcode", "3. Configure signing certs", "4. Submit via App Store Connect..."].map((s, i) => (
                    <p key={i} className="text-[10px] text-gray-500">{s}</p>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-[10px]">✕</span>
                  </div>
                  <span className="text-[10px] text-red-400 font-medium">Instructions only. No app built.</span>
                </div>
              </div>
              <div className="mx-5 mb-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                    <span className="text-orange-400 text-[9px] font-bold">g</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Grunt does...</span>
                </div>
                <div className="bg-white rounded-xl border border-emerald-100 p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-base font-bold">A</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-gray-900">YourApp</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[10px] text-emerald-600 font-medium">Submitted to App Store</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px]">✓</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">Real app. In the App Store.</span>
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
            Stop getting advice.<br />
            <span className="text-orange-500">Start getting results.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">One platform that actually does the work — for less than $20/month.</p>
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
