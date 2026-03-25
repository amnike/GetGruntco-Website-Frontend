import { useState } from "react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, Handshake, MessageCircle, Megaphone, Calendar } from "lucide-react";

const links = [
  {
    icon: Handshake,
    label: "Close Deals",
    desc: "CRM for WhatsApp — sell your agency services and close more deals around the clock, automatically.",
    href: "/agencies/close-deals",
    cta: "See how it works",
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Sales",
    desc: "Build and deploy WhatsApp sales agents for your clients in seconds. White-label ready.",
    href: "/agencies/whatsapp-sales",
    cta: "Explore WhatsApp sales",
    external: false,
  },
  {
    icon: Megaphone,
    label: "WhatsApp Marketing",
    desc: "Deploy intelligent WhatsApp marketing campaigns for your clients and grow their revenue at scale.",
    href: "/agencies/whatsapp-marketing",
    cta: "Explore marketing tools",
    external: false,
  },
  {
    icon: Calendar,
    label: "Book a Demo",
    desc: "Talk to our team about agency partnerships, white-label options, and volume pricing.",
    href: "https://calendly.com/nick-getgrunt/schedule-demo",
    cta: "Schedule a call",
    external: true,
  },
];

export default function ForAgencies() {
  const [showModal, setShowModal] = useState(false);
  useSEO({ title: "Grunt for Agencies — Sell More for Your Clients | Grunt", description: "Deliver better results with less manual work. Grunt helps agencies close deals, run WhatsApp campaigns, and scale client revenue automatically.", keywords: "AI for agencies, WhatsApp marketing agency, close deals AI, agency sales automation", path: "/for-agencies" });
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-4">For Agencies</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
          Grow your agency<br className="hidden sm:block" /> with Grunt AI
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
          White-label AI sales and marketing tools you can deploy for your clients in seconds — and charge a premium for.
        </p>
      </section>

      {/* Cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-6">
          {links.map((item) => (
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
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
              </a>
            ) : (
              <Link
                key={item.href}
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
            )
          ))}
        </div>
      </section>

      {/* Dark CTA */}
      <section className="bg-[#111111] py-20 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Partner with Grunt</h2>
        <p className="text-gray-400 text-lg mb-8">White-label AI tools your clients will love — and pay for.</p>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors"
        >
          Speak to an expert <ArrowRight className="w-5 h-5" />
        </button>
      </section>

      <FooterGeneral />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
