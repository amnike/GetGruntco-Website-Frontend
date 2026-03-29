import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Zap, MessageCircle, Calendar, Star, Gift, Bell, Users } from "lucide-react";

const FEATURES = [
  {
    icon: Calendar,
    title: "WhatsApp Bookings",
    desc: "Clients book appointments over WhatsApp. Grunt confirms, sends reminders, and follows up after — automatically.",
  },
  {
    icon: Bell,
    title: "Fill Empty Slots",
    desc: "Got a cancellation? Grunt messages your waitlist and fills the gap within minutes.",
  },
  {
    icon: Star,
    title: "Loyalty Rewards",
    desc: "Points on every visit. Free treatments, discounts, birthday rewards. Clients come back because it pays to.",
  },
  {
    icon: Gift,
    title: "Digital Gift Cards",
    desc: "Sell gift cards through WhatsApp. Clients buy for friends and family — you get new customers automatically.",
  },
  {
    icon: MessageCircle,
    title: "Automated Follow-Ups",
    desc: "'It's been 6 weeks — time to book?' Grunt messages clients who haven't returned and brings them back.",
  },
  {
    icon: Users,
    title: "Know Your Best Clients",
    desc: "See who books most, who spends most, and who's about to churn. Reward the right people at the right time.",
  },
];

const BEFORE_AFTER = [
  { before: "Clients forget to rebook until their hair is a mess", after: "Automated reminder sent at the perfect time — they rebook before they leave" },
  { before: "Cancellations leave gaps in your diary all day", after: "Grunt contacts your waitlist automatically and fills the slot" },
  { before: "No way to reward loyal clients beyond a paper stamp card", after: "Digital loyalty points on their phone — never lost, never forgotten" },
  { before: "Chasing clients over Instagram DMs and phone calls", after: "Automated WhatsApp follow-ups handle it while you're with another client" },
];

const FAQ = [
  {
    q: "Do I need technical skills to set this up?",
    a: "None at all. Grunt is designed for salon owners, not developers. Setup takes less than a day and we walk you through it.",
  },
  {
    q: "Do my clients need to download anything?",
    a: "For WhatsApp features, no download needed. If you want a branded loyalty app, clients download it from the App Store or Google Play.",
  },
  {
    q: "Does it work for a single-chair salon or a large team?",
    a: "Both. Whether it's just you or a team of 20 stylists, Grunt scales to your business.",
  },
  {
    q: "Can I manage multiple staff members' bookings?",
    a: "Yes. Each team member can have their own booking calendar within your Grunt setup.",
  },
  {
    q: "What does Grunt cost?",
    a: "Plans start at $99/month. No setup fees, no contracts. Cancel anytime.",
  },
];

export default function Salons() {
  useSEO({
    title: "AI for Salons & Beauty | Grunt",
    description: "WhatsApp bookings, loyalty rewards, and automated follow-ups. Grunt helps salons reduce no-shows and bring clients back on autopilot.",
    path: "/salons",
  });

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 bg-[#111111] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" /> For Salons & Beauty
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Fully booked.<br />Zero chasing.
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Grunt fills your diary, reduces no-shows, and brings clients back automatically — through WhatsApp and a loyalty app they'll actually use.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-[#FBBF24] hover:bg-[#F59E0B] text-black font-bold px-8 py-4 h-auto rounded-xl text-base"
            >
              Get started free <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 h-auto rounded-xl text-base bg-transparent"
            >
              Book a demo
            </Button>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#FBBF24] py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-black">70%</p>
            <p className="text-sm text-black/70 mt-0.5">fewer no-shows</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-black">2.4×</p>
            <p className="text-sm text-black/70 mt-0.5">more repeat bookings</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-black">90 min</p>
            <p className="text-sm text-black/70 mt-0.5">to go live</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything your salon needs to stay fully booked
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              WhatsApp bookings, loyalty rewards, cancellation filling, and automated follow-ups — all in one place.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-[#FBBF24]/20 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-[#D97706]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-20 px-4 bg-gray-950 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">Before Grunt vs. After Grunt</h2>
          <div className="space-y-4">
            {BEFORE_AFTER.map((item, i) => (
              <div key={i} className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <p className="text-xs font-medium text-red-400 uppercase tracking-wide mb-2">Before</p>
                  <p className="text-white/70">{item.before}</p>
                </div>
                <div className="bg-[#FBBF24]/10 border border-[#FBBF24]/30 rounded-xl p-5">
                  <p className="text-xs font-medium text-[#FBBF24] uppercase tracking-wide mb-2">After</p>
                  <p className="text-white">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-14">Live in 90 minutes</h2>
          <div className="space-y-8 text-left">
            {[
              { n: "1", title: "Tell Grunt about your salon", desc: "Services, team size, location. Takes 5 minutes." },
              { n: "2", title: "Connect your WhatsApp Business number", desc: "Your clients message the same number. Nothing changes for them." },
              { n: "3", title: "Set up your loyalty program", desc: "Points per visit, rewards, birthday perks. Fully customised to your brand." },
              { n: "4", title: "Share and go live", desc: "Share your booking link. Clients book, Grunt handles the rest." },
            ].map((step) => (
              <div key={step.n} className="flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-950 text-white font-bold text-sm flex items-center justify-center">
                  {step.n}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Common questions</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-gray-200 rounded-xl px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 py-5 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[#111111] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to stay fully booked?
          </h2>
          <p className="text-gray-400 mb-8">Start free. No credit card needed. Live in 90 minutes.</p>
          <Button
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
            className="bg-[#FBBF24] hover:bg-[#F59E0B] text-black font-bold px-10 py-4 h-auto rounded-xl text-base"
          >
            Get started free <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
