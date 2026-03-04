import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Megaphone, TrendingUp, Clock, Users, Zap, BarChart3, CheckCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useEffect } from "react";

const benefits = [
  { icon: Megaphone, title: "Campaigns that convert", desc: "Deploy targeted WhatsApp campaigns for your clients — product launches, flash sales, re-engagement — all automated." },
  { icon: TrendingUp, title: "98% open rates", desc: "WhatsApp messages get read. Your clients' marketing actually reaches their customers." },
  { icon: Users, title: "Personalized at scale", desc: "Every message feels personal. Grunt segments audiences and tailors content based on purchase history and behavior." },
  { icon: Clock, title: "Set it and forget it", desc: "Schedule campaigns, set drip sequences, and let Grunt run them for every client — while you sleep." },
  { icon: Zap, title: "Deploy in seconds", desc: "Create a marketing campaign for any client in under 5 minutes. No code, no complexity." },
  { icon: BarChart3, title: "Prove ROI instantly", desc: "Show clients exactly how much revenue each campaign generated. Retention just got easy." },
];

const steps = [
  { number: "01", title: "Connect your client's audience", desc: "Import their customer list or connect their store. Grunt segments the audience automatically." },
  { number: "02", title: "Create the campaign", desc: "Choose the campaign type — product launch, flash sale, re-engagement, seasonal promo. Grunt writes the messages." },
  { number: "03", title: "Launch on WhatsApp", desc: "Send personalized messages to thousands of customers. Two-way conversations, not one-way blasts." },
  { number: "04", title: "Track and report", desc: "See opens, replies, and revenue per campaign. Share beautiful reports with your clients." },
];

const faqs = [
  { q: "Is this different from WhatsApp broadcast?", a: "Yes. Broadcasts are one-way blasts. Grunt creates two-way conversations — customers can reply, ask questions, and buy directly in the chat." },
  { q: "How many clients can I manage?", a: "Unlimited. Each client has their own audience, campaigns, and reporting — all in your dashboard." },
  { q: "Can I schedule campaigns?", a: "Yes. Set campaigns to go out at specific times, or create drip sequences that trigger based on customer behavior." },
  { q: "What kind of campaigns work best?", a: "Product launches, flash sales, abandoned cart recovery, post-purchase upsells, and re-engagement campaigns consistently deliver the best results." },
  { q: "How do I price this to clients?", a: "Most agencies charge $500–$1,500/month per client for WhatsApp marketing as a managed service. With Grunt, your cost is a fraction of what you charge." },
];

export default function AgencyWhatsAppMarketing() {
  useEffect(() => { document.title = "WhatsApp Marketing for Agencies — Deploy for Clients | Grunt AI"; }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="pt-28 pb-20 px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
                <SiWhatsapp className="w-3.5 h-3.5" />
                For Agencies
              </div>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
                WhatsApp marketing<br />
                <em className="not-italic text-purple-600">for every client.</em>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-md">
                Deploy intelligent WhatsApp marketing campaigns for your clients in seconds. Increase their revenue. Grow yours.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                  Start Building <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
                  Book a Demo
                </Button>
              </div>
              <p className="text-sm text-gray-400 mt-4">No credit card required · Launch your first campaign in minutes</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-lg w-full max-w-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center"><Megaphone className="w-5 h-5 text-purple-600" /></div>
                  <div><p className="font-semibold text-gray-900">Client Campaigns</p><p className="text-xs text-gray-400">This week</p></div>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Beauty Co — Flash Sale", opens: "98% opened", revenue: "+$8,400" },
                    { name: "FitGear — New Arrivals", opens: "96% opened", revenue: "+$5,200" },
                    { name: "HomeStyle — Re-engage", opens: "94% opened", revenue: "+$3,100" },
                    { name: "PetLove — Holiday Promo", opens: "97% opened", revenue: "+$6,800" },
                  ].map((campaign) => (
                    <div key={campaign.name} className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <div><span className="text-sm text-gray-800 font-medium block">{campaign.name}</span><span className="text-xs text-gray-400">{campaign.opens}</span></div>
                      <span className="text-sm font-bold text-green-600">{campaign.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-950 text-white py-10 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
            {[{ stat: "98%", label: "Average open rate" }, { stat: "12×", label: "ROI vs email marketing" }, { stat: "Seconds", label: "To deploy a campaign" }].map((s) => (
              <div key={s.stat}><p className="text-3xl lg:text-4xl font-bold text-purple-400">{s.stat}</p><p className="text-sm text-gray-400 mt-1">{s.label}</p></div>
            ))}
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Marketing your clients will love</h2>
              <p className="text-lg text-gray-500 max-w-xl mx-auto">WhatsApp campaigns that get opened, get replies, and drive revenue.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((b) => (
                <div key={b.title} className="p-6 rounded-2xl border border-gray-100 hover:border-purple-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mb-4"><b.icon className="w-5 h-5 text-purple-600" /></div>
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
              <p className="text-lg text-gray-500">Four steps from audience to revenue.</p>
            </div>
            <div className="space-y-10">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-14 h-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{step.number}</div>
                  <div className="pt-2"><h3 className="font-semibold text-xl text-gray-900 mb-2">{step.title}</h3><p className="text-gray-500 leading-relaxed">{step.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16"><h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Email Marketing vs. WhatsApp Marketing</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
                <p className="font-bold text-red-600 text-sm uppercase tracking-wider mb-6">Email Marketing</p>
                <ul className="space-y-4">
                  {["20% open rates on a good day", "One-way — customers rarely reply", "Lost in promotions and spam folders", "Takes hours to design and set up", "Hard to prove ROI to clients"].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm"><span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
                <p className="font-bold text-green-600 text-sm uppercase tracking-wider mb-6">WhatsApp with Grunt</p>
                <ul className="space-y-4">
                  {["98% open rates — every message gets seen", "Two-way conversations that close sales", "Direct to their phone — no spam filters", "Deploy a campaign in seconds", "Revenue attributed to every message"].map((item) => (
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

        <section className="py-24 px-4 bg-purple-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-5">Start marketing on WhatsApp today.</h2>
            <p className="text-purple-100 text-lg mb-10 max-w-xl mx-auto">Deploy campaigns for your clients that actually get opened. Increase their revenue. Grow yours.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-purple-50 text-base px-10 py-6 rounded-xl font-semibold" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                Start Building <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-purple-700 text-base px-10 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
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
