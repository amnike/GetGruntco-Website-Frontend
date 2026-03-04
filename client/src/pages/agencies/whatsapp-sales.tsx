import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Rocket, DollarSign, Clock, Users, Zap, ShieldCheck, CheckCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useEffect } from "react";

const benefits = [
  { icon: Rocket, title: "Deploy in seconds", desc: "Build a WhatsApp sales agent for any client. Connect their store, set their tone, and launch — all in under 5 minutes." },
  { icon: DollarSign, title: "Charge monthly revenue", desc: "Offer WhatsApp sales as a managed service. Grunt does the work, you collect the recurring fee." },
  { icon: Users, title: "Unlimited clients", desc: "Manage dozens of client WhatsApp agents from one dashboard. Each with their own products, tone, and rules." },
  { icon: Clock, title: "24/7 selling for every client", desc: "Every client's store gets a sales agent that follows up, answers questions, and closes deals around the clock." },
  { icon: Zap, title: "White-label ready", desc: "Your clients see your brand. Grunt powers the conversations behind the scenes." },
  { icon: ShieldCheck, title: "Official WhatsApp API", desc: "Every agent uses Meta's official API. No bans, no compliance headaches for you or your clients." },
];

const steps = [
  { number: "01", title: "Connect your client's store", desc: "Link their Shopify, WooCommerce, or any store. Grunt pulls products, customers, and order history automatically." },
  { number: "02", title: "Set their voice and rules", desc: "Define the brand tone, product focus, and trigger rules — abandoned carts, post-purchase, promos." },
  { number: "03", title: "Launch the agent", desc: "Hit deploy. Their WhatsApp sales agent goes live instantly, ready to sell." },
  { number: "04", title: "Bill your client", desc: "Charge a monthly fee for the service. Track performance and show clients the revenue Grunt generates." },
];

const faqs = [
  { q: "How many clients can I manage?", a: "There's no limit. Each client gets their own WhatsApp agent with separate products, tone, and triggers — all managed from your dashboard." },
  { q: "Can I white-label this?", a: "Yes. Your clients interact with your brand. Grunt is the engine behind the scenes." },
  { q: "How do I charge my clients?", a: "That's up to you. Most agencies charge a monthly retainer for WhatsApp sales as a managed service — typically $500–$2,000/month per client." },
  { q: "Do my clients need WhatsApp Business?", a: "Yes. Each client needs a verified WhatsApp Business number. We help with the setup process." },
  { q: "What if a client's customer wants a human?", a: "Grunt detects when a conversation needs a human and hands off to the client's team with full context." },
];

export default function AgencyWhatsAppSales() {
  useEffect(() => { document.title = "WhatsApp Sales for Agencies — Build & Deploy for Clients | Grunt AI"; }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="pt-28 pb-20 px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
                <SiWhatsapp className="w-3.5 h-3.5" />
                For Agencies
              </div>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
                Deploy sales agents<br />
                <em className="not-italic text-green-600">for every client.</em>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-md">
                Build WhatsApp sales agents for your clients in seconds. They sell products 24/7 — you charge a monthly fee.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                  Start Building <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
                  Book a Demo
                </Button>
              </div>
              <p className="text-sm text-gray-400 mt-4">No credit card required · Deploy your first agent in 5 minutes</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-lg w-full max-w-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"><Rocket className="w-5 h-5 text-green-600" /></div>
                  <div><p className="font-semibold text-gray-900">Your Client Agents</p><p className="text-xs text-gray-400">All active</p></div>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Beauty Co — Skincare", revenue: "$4,200/mo", status: "Active" },
                    { name: "FitGear — Supplements", revenue: "$2,800/mo", status: "Active" },
                    { name: "HomeStyle — Décor", revenue: "$1,950/mo", status: "Active" },
                    { name: "PetLove — Accessories", revenue: "$3,100/mo", status: "Active" },
                  ].map((client) => (
                    <div key={client.name} className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <div><span className="text-sm text-gray-800 font-medium block">{client.name}</span><span className="text-xs text-gray-400">{client.revenue} generated</span></div>
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-700">{client.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-950 text-white py-10 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
            {[{ stat: "5 min", label: "To deploy an agent" }, { stat: "∞", label: "Clients per account" }, { stat: "$$$", label: "Monthly recurring revenue" }].map((s) => (
              <div key={s.stat}><p className="text-3xl lg:text-4xl font-bold text-green-400">{s.stat}</p><p className="text-sm text-gray-400 mt-1">{s.label}</p></div>
            ))}
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">A new revenue stream for your agency</h2>
              <p className="text-lg text-gray-500 max-w-xl mx-auto">Deploy WhatsApp sales agents for your clients and charge a monthly fee.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((b) => (
                <div key={b.title} className="p-6 rounded-2xl border border-gray-100 hover:border-green-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-4"><b.icon className="w-5 h-5 text-green-600" /></div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{b.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">How it works</h2>
              <p className="text-lg text-gray-500">From zero to deployed in four steps.</p>
            </div>
            <div className="space-y-10">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{step.number}</div>
                  <div className="pt-2"><h3 className="font-semibold text-xl text-gray-900 mb-2">{step.title}</h3><p className="text-gray-500 leading-relaxed">{step.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16"><h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Without Grunt vs. With Grunt</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
                <p className="font-bold text-red-600 text-sm uppercase tracking-wider mb-6">Without Grunt</p>
                <ul className="space-y-4">
                  {["Building chatbots from scratch for each client", "Weeks of development per deployment", "No recurring revenue — just one-time project fees", "Clients churn because results are hard to prove", "Managing separate tools for every client"].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm"><span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
                <p className="font-bold text-green-600 text-sm uppercase tracking-wider mb-6">With Grunt</p>
                <ul className="space-y-4">
                  {["Deploy a sales agent in 5 minutes", "One platform for all client agents", "Recurring monthly revenue per client", "Clear revenue attribution to prove ROI", "Scale to 50+ clients without extra staff"].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm"><CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12"><h2 className="font-serif text-4xl font-bold text-gray-900 mb-3">Common questions</h2></div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-gray-100 rounded-2xl px-6">
                  <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-gray-500 pb-5 leading-relaxed">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-24 px-4 bg-green-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-5">Start building for clients today.</h2>
            <p className="text-green-100 text-lg mb-10 max-w-xl mx-auto">Deploy your first WhatsApp sales agent in 5 minutes. Charge clients monthly. Scale without limits.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 text-base px-10 py-6 rounded-xl font-semibold" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                Start Building <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-green-700 text-base px-10 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
                Book a Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      <FooterGeneral />
    </div>
  );
}
