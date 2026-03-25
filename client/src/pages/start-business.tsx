import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, Lightbulb, BarChart2, Smartphone, Palette } from "lucide-react";

const links = [
  {
    icon: Lightbulb,
    label: "Start New Business",
    desc: "Go from idea to a fully launched business — logo, website, and growth plan — from a single prompt.",
    href: "/studio",
    cta: "Get started",
  },
  {
    icon: BarChart2,
    label: "Market Research",
    desc: "Find trending products with real demand data and margins before anyone else enters the market.",
    href: "/market-research",
    cta: "Explore market research",
  },
  {
    icon: Smartphone,
    label: "Build An App",
    desc: "Design a custom website and app for your business for less than $20 — no coding needed.",
    href: "/build-an-app",
    cta: "Build my app",
  },
  {
    icon: Palette,
    label: "Get Logo Or Website",
    desc: "Generate a professional logo, brand identity, and website with one prompt in seconds.",
    href: "/studio",
    cta: "Generate my brand",
  },
];

export default function StartBusiness() {
  useSEO({ title: "Start a Business with AI | Grunt", description: "From idea to launch in days. Grunt handles your market research, logo, website, and first sales — all from one platform.", keywords: "start a business AI, launch business online, business idea to launch, AI business starter", path: "/start-business" });
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-4">Start Business</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
          Everything you need to<br className="hidden sm:block" /> launch your business
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
          From the first idea to a live website, app, and brand — Grunt builds it all for you.
        </p>
      </section>

      {/* Cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-6">
          {links.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center mb-5">
                <item.icon className="w-5 h-5 text-orange-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{item.label}</h2>
              <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">{item.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 group-hover:gap-2.5 transition-all">
                {item.cta} <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Dark CTA */}
      <section className="bg-[#111111] py-20 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to start?</h2>
        <p className="text-gray-400 text-lg mb-8">Your logo, website, and business plan — built in minutes.</p>
        <a
          href="https://app.getgrunt.co/sign-up"
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors"
        >
          Try it free <ArrowRight className="w-5 h-5" />
        </a>
      </section>

      <FooterGeneral />
    </div>
  );
}
