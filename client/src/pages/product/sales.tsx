import { useState, useEffect } from "react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, MessageCircle, Zap, Clock, Users, TrendingUp, CheckCircle, ShieldCheck } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const CHAT_STEPS = [
  { from: "grunt", text: "Hi Sarah! Still thinking about the skincare bundle? 🌿" },
  { from: "sarah", text: "Yes actually — does it work for sensitive skin?" },
  { from: "grunt", text: "Absolutely. It's fragrance-free and dermatologist tested. Want me to add a free sample to your order?" },
  { from: "sarah", text: "Yes please!" },
  { from: "grunt", text: "Done! Your bundle + free sample is ready. Shall I send you the checkout link?" },
  { from: "sarah", text: "Send it 🙏" },
  { from: "grunt", text: "Here you go → grnt.co/sarah-bundle\n\nOrder valid for 30 mins. 🎉" },
];

function WhatsAppAnimation() {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      if (cancelled) return;
      setVisibleMessages(0);
      setTyping(false);

      let delay = 600;
      CHAT_STEPS.forEach((_, i) => {
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setTyping(true);
        }, delay));
        delay += 700;
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setTyping(false);
          setVisibleMessages(i + 1);
        }, delay));
        delay += 400;
      });

      timers.push(setTimeout(() => {
        if (!cancelled) runCycle();
      }, delay + 2500));
    };

    runCycle();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative mx-auto max-w-sm">
      <div className="bg-[#ECE5DD] rounded-3xl shadow-2xl overflow-hidden border border-gray-200" style={{ minHeight: 480 }}>
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0">
            <SiWhatsapp className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">Grunt AI</p>
            <p className="text-xs text-green-200">online</p>
          </div>
        </div>

        <div className="p-4 space-y-2 min-h-[380px] flex flex-col justify-end">
          {CHAT_STEPS.slice(0, visibleMessages).map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "grunt" ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[78%] px-3 py-2 rounded-2xl text-sm shadow-sm whitespace-pre-line leading-snug ${
                  msg.from === "grunt"
                    ? "bg-white text-gray-800 rounded-tl-sm"
                    : "bg-[#DCF8C6] text-gray-800 rounded-tr-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-white px-4 py-2 rounded-2xl rounded-tl-sm shadow-sm flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
        Live
      </div>
    </div>
  );
}

const benefits = [
  {
    icon: Clock,
    title: "Follow up automatically",
    desc: "Grunt messages every abandoned cart, inquiry, and past buyer — without you lifting a finger.",
  },
  {
    icon: MessageCircle,
    title: "Real conversations, not blasts",
    desc: "Two-way WhatsApp threads that answer questions, handle objections, and close sales.",
  },
  {
    icon: TrendingUp,
    title: "Higher open rates",
    desc: "WhatsApp messages get 98% open rates. Email gets 20%. You do the math.",
  },
  {
    icon: Users,
    title: "Works at any scale",
    desc: "Whether you have 50 customers or 50,000 — Grunt handles every conversation simultaneously.",
  },
  {
    icon: Zap,
    title: "Set up in minutes",
    desc: "Connect your store, write your tone of voice once, and Grunt does the rest.",
  },
  {
    icon: ShieldCheck,
    title: "100% WhatsApp compliant",
    desc: "Grunt uses the official WhatsApp Business API — no bans, no risks.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect your store",
    desc: "Link Shopify, WooCommerce, or any store. Grunt pulls your products, customers, and order history automatically.",
  },
  {
    number: "02",
    title: "Set your triggers",
    desc: "Choose when Grunt reaches out — abandoned carts, post-purchase, re-engagement, promos. You control the rules.",
  },
  {
    number: "03",
    title: "Grunt starts selling",
    desc: "Real two-way conversations on WhatsApp. Grunt answers questions, handles objections, and sends checkout links.",
  },
  {
    number: "04",
    title: "Watch the sales come in",
    desc: "Track every conversation, conversion, and revenue attributed to Grunt in your dashboard.",
  },
];

const faqs = [
  {
    q: "Does this use the official WhatsApp API?",
    a: "Yes. Grunt uses Meta's official WhatsApp Business API, so your account is fully compliant and safe from bans.",
  },
  {
    q: "Can Grunt answer product questions?",
    a: "Yes. Grunt knows your catalog and can answer size, availability, ingredients, shipping — whatever customers ask.",
  },
  {
    q: "What happens if a customer wants to talk to a human?",
    a: "Grunt detects when a conversation needs a human and hands it off instantly with full context.",
  },
  {
    q: "How long does setup take?",
    a: "Most stores are live within 30 minutes. Connect your store, verify your WhatsApp number, set your triggers — done.",
  },
  {
    q: "Do I need to write all the messages?",
    a: "No. Grunt generates the messages based on your products and tone of voice. You review and approve before going live.",
  },
];

export default function WhatsAppSalesPage() {
  const [showModal, setShowModal] = useState(false);
  useSEO({ title: "WhatsApp AI Sales Assistant | Grunt", description: "Turn WhatsApp into your highest-converting sales channel. Grunt follows up with leads, answers questions, and closes sales automatically.", keywords: "WhatsApp sales automation, WhatsApp AI bot, WhatsApp sales assistant, sell on WhatsApp", path: "/product/sales" });
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-28 pb-20 px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
                <SiWhatsapp className="w-3.5 h-3.5" />
                WhatsApp Business API
              </div>
              <h1 className="font-bold tracking-tight text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
                Your store,<br />
                <em className="not-italic text-green-600">selling on WhatsApp.</em>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-md">
                Grunt follows up with every customer, answers every question, and sends checkout links — automatically, on WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-base px-8 py-6 rounded-xl"
                  onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
                >
                  Try WhatsApp Sales Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 py-6 rounded-xl"
                  onClick={() => setShowModal(true)}
                >
                  Speak to an expert
                </Button>
              </div>
              <p className="text-sm text-gray-400 mt-4">No credit card required · Live in 30 minutes</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <WhatsAppAnimation />
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-gray-950 text-white py-10 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
            {[
              { stat: "98%", label: "WhatsApp open rate" },
              { stat: "3×", label: "more revenue vs email" },
              { stat: "30 min", label: "to go live" },
            ].map((s) => (
              <div key={s.stat}>
                <p className="text-3xl lg:text-4xl font-bold text-green-400">{s.stat}</p>
                <p className="text-sm text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-bold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why WhatsApp Sales works
              </h2>
              <p className="text-lg text-gray-500 max-w-xl mx-auto">
                Your customers are already on WhatsApp. Grunt meets them there.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((b) => (
                <div key={b.title} className="p-6 rounded-2xl border border-gray-100 hover:border-green-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                    <b.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{b.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-bold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                How it works
              </h2>
              <p className="text-lg text-gray-500">
                Four steps from signup to sales.
              </p>
            </div>
            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={step.number} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-semibold text-xl text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before / After */}
        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-bold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Before vs. After Grunt
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
                <p className="font-bold text-red-600 text-sm uppercase tracking-wider mb-6">Without Grunt</p>
                <ul className="space-y-4">
                  {[
                    "Abandoned carts go cold — no follow-up",
                    "Customers get no reply after hours",
                    "Manual messages that don't scale",
                    "No visibility into why people don't buy",
                    "Revenue left on the table every day",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
                <p className="font-bold text-green-600 text-sm uppercase tracking-wider mb-6">With Grunt</p>
                <ul className="space-y-4">
                  {[
                    "Every cart followed up within minutes",
                    "24/7 replies — never miss a sale",
                    "Thousands of conversations at once",
                    "Clear data on what converts and what doesn't",
                    "More revenue, less effort",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-bold tracking-tight text-4xl font-bold text-gray-900 mb-3">Common questions</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-gray-100 rounded-2xl px-6">
                  <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-5 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 bg-green-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-bold tracking-tight text-4xl lg:text-5xl font-bold text-white mb-5">
              Start selling on WhatsApp today.
            </h2>
            <p className="text-green-100 text-lg mb-10 max-w-xl mx-auto">
              Join stores already using Grunt to recover carts, answer questions, and close deals — automatically.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-white text-green-700 hover:bg-green-50 text-base px-10 py-6 rounded-xl font-semibold"
                onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
              >
                Try WhatsApp Sales Free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-green-700 text-base px-10 py-6 rounded-xl"
                onClick={() => setShowModal(true)}
              >
                Speak to an expert
              </Button>
            </div>
          </div>
        </section>
      </main>

      <FooterGeneral />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
