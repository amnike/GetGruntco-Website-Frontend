import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Zap, MessageCircle, TrendingUp, Users, Bell, ShoppingBag, Star } from "lucide-react";

const FEATURES = [
  {
    icon: MessageCircle,
    title: "WhatsApp Reservations",
    desc: "Customers book a table over WhatsApp. Grunt confirms, reminds, and follows up — automatically. No more no-shows.",
  },
  {
    icon: Bell,
    title: "Push Today's Specials",
    desc: "Send today's menu, happy hour deals, or sold-out alerts directly to customers' phones in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Turn Slow Nights Busy",
    desc: "Target customers who haven't visited in 2 weeks with a personalised offer. Fill seats you'd otherwise lose.",
  },
  {
    icon: Star,
    title: "Loyalty That Actually Works",
    desc: "Digital stamp cards, points, and rewards. Customers collect on every visit — and keep coming back.",
  },
  {
    icon: ShoppingBag,
    title: "Mobile Pre-Orders",
    desc: "Let customers order ahead — takeaway, delivery, or dine-in. Less wait time. Faster table turns.",
  },
  {
    icon: Users,
    title: "Know Your Best Customers",
    desc: "See who visits most, what they order, and what keeps them coming. Reward the right people.",
  },
];

const BEFORE_AFTER = [
  { before: "Customers forget you exist between visits", after: "Automated WhatsApp messages keep your restaurant top of mind" },
  { before: "No-shows with no warning", after: "Automatic reminders cut no-shows by up to 60%" },
  { before: "Slow Tuesday nights with empty seats", after: "Targeted deals fill the seats that would've stayed empty" },
  { before: "Loyal customers with no way to reward them", after: "Digital stamp cards — collected on their phone, no card to lose" },
];

const FAQ = [
  {
    q: "Do I need any technical skills?",
    a: "None. Grunt is built for restaurant owners, not developers. If you can send a WhatsApp message, you can use Grunt.",
  },
  {
    q: "How long does setup take?",
    a: "Most restaurants are up and running within a day. Grunt connects to your existing WhatsApp Business number — no new phone, no new number.",
  },
  {
    q: "Do my customers need to download an app?",
    a: "No. WhatsApp features work without any download. If you choose to have a branded loyalty app, customers download it from the App Store or Google Play.",
  },
  {
    q: "Does Grunt work for delivery and dine-in?",
    a: "Yes. Grunt works for any restaurant model — dine-in, takeaway, delivery, or all three.",
  },
  {
    q: "What does it cost?",
    a: "Plans start at $99/month. No setup fees, no long-term contracts. Cancel anytime.",
  },
];

export default function Restaurants() {
  useSEO({
    title: "AI for Restaurants | Grunt",
    description: "WhatsApp reservations, loyalty rewards, and automated follow-ups. Grunt helps restaurants fill more seats and bring customers back.",
    path: "/restaurants",
  });

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 bg-[#111111] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" /> For Restaurants
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            More covers.<br />More regulars.<br />Less effort.
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Grunt helps restaurants fill empty seats, reduce no-shows, and bring customers back automatically — through WhatsApp and a loyalty app that works.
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
            <p className="text-2xl sm:text-3xl font-bold text-black">60%</p>
            <p className="text-sm text-black/70 mt-0.5">fewer no-shows</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-black">3×</p>
            <p className="text-sm text-black/70 mt-0.5">more repeat visits</p>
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
              Everything your restaurant needs to grow
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              One platform. WhatsApp sales, loyalty rewards, mobile ordering, and more.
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
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-14">Up and running in 90 minutes</h2>
          <div className="space-y-8 text-left">
            {[
              { n: "1", title: "Tell Grunt about your restaurant", desc: "Your name, cuisine, location, and what you want to achieve. Takes 5 minutes." },
              { n: "2", title: "Connect your WhatsApp Business number", desc: "Grunt links to your existing number. Your customers message the same number they already know." },
              { n: "3", title: "Set up your loyalty program", desc: "Choose how points work, what rewards you offer, and how often to reach out to customers." },
              { n: "4", title: "Go live", desc: "Share your WhatsApp link and loyalty app link. Customers start engaging the same day." },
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
            Ready to fill more seats?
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
