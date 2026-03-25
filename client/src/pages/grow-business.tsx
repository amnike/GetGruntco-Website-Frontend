import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Smartphone, Bot, MessageCircle, Store } from "lucide-react";

const links = [
  {
    icon: TrendingUp,
    label: "Increase Your Sales",
    desc: "Turn visitors into buyers with AI that understands what your customers want and guides them to purchase.",
    href: "/how-it-works",
    cta: "See how it works",
  },
  {
    icon: Smartphone,
    label: "Build An App",
    desc: "A branded mobile app keeps customers coming back and gives you a direct channel to sell more.",
    href: "/build-an-app",
    cta: "Build my app",
  },
  {
    icon: Bot,
    label: "24/7 Sales Assistant",
    desc: "Grunt talks to visitors, qualifies leads, answers questions, and closes deals — while you sleep.",
    href: "/researcher",
    cta: "Try it free",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Sales",
    desc: "Close deals and follow up with customers on WhatsApp automatically — no manual effort needed.",
    href: "/product/sales",
    cta: "Explore WhatsApp sales",
  },
  {
    icon: Store,
    label: "For Physical Stores",
    desc: "Deploy Grunt in your storefront to understand customers in real time and increase in-store sales.",
    href: "/researcher/enterprise",
    cta: "Learn more",
  },
];

export default function GrowBusiness() {
  useSEO({ title: "Grow Your Business with AI | Grunt", description: "Get more customers, close more sales, and scale faster. Grunt's AI tools work 24/7 across your website, WhatsApp, and physical store.", keywords: "grow business with AI, get more customers AI, scale business automatically, business growth tools", path: "/grow-business" });
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-4">Grow Business</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
          Sell more.<br className="hidden sm:block" /> Grow faster.
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
          AI tools that work 24/7 to bring in customers, close deals, and keep them coming back.
        </p>
      </section>

      {/* Cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Start growing today</h2>
        <p className="text-gray-400 text-lg mb-8">No code. No complicated setup. Just more sales.</p>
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
