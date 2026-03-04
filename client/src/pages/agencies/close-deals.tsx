import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, MessageCircle, Users, Clock, TrendingUp, Zap, BarChart3, CheckCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useEffect } from "react";

const benefits = [
  { icon: MessageCircle, title: "Every lead gets a reply", desc: "Grunt responds to inquiries on WhatsApp instantly — no more missed leads at 2am." },
  { icon: Clock, title: "Follow up without thinking", desc: "Automatic follow-ups on proposals, quotes, and cold leads. Grunt keeps the pipeline warm." },
  { icon: Users, title: "Manage all conversations", desc: "One dashboard for every client conversation. See who's hot, who's cold, who needs a nudge." },
  { icon: TrendingUp, title: "Close more, chase less", desc: "Grunt handles objections, answers FAQs, and moves leads toward a decision — 24/7." },
  { icon: Zap, title: "Set up in minutes", desc: "Connect your WhatsApp Business, import your contacts, and start closing deals today." },
  { icon: BarChart3, title: "Track everything", desc: "See response rates, deal velocity, and revenue attributed to every conversation." },
];

const steps = [
  { number: "01", title: "Connect WhatsApp Business", desc: "Link your agency's WhatsApp number. Grunt syncs with your existing contacts and conversations." },
  { number: "02", title: "Import your pipeline", desc: "Bring in your leads, proposals, and deal stages. Grunt picks up where you left off." },
  { number: "03", title: "Set follow-up rules", desc: "Define when Grunt reaches out — after proposals, after meetings, when deals go quiet." },
  { number: "04", title: "Close deals on autopilot", desc: "Grunt handles the back-and-forth while you focus on delivering great work for clients." },
];

const faqs = [
  { q: "Is this a full CRM?", a: "It's a WhatsApp-native CRM built specifically for closing deals through conversations. It tracks your pipeline, manages follow-ups, and gives you a clear view of every deal — all inside WhatsApp." },
  { q: "Can I use my existing WhatsApp number?", a: "Yes. Grunt connects to your WhatsApp Business account directly. No need to change numbers." },
  { q: "How is this different from a regular CRM?", a: "Traditional CRMs track deals but don't close them. Grunt actually has the conversations — following up, answering questions, and moving leads to a decision." },
  { q: "Can I hand off to a human mid-conversation?", a: "Absolutely. Grunt detects when a deal needs your personal touch and hands off with full context." },
  { q: "What kind of agencies is this for?", a: "Any agency that sells services — marketing, development, design, consulting. If you close deals over WhatsApp, this is for you." },
];

export default function CloseDeals() {
  useEffect(() => { document.title = "Close Deals — WhatsApp CRM for Agencies | Grunt AI"; }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="pt-28 pb-20 px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
                <SiWhatsapp className="w-3.5 h-3.5" />
                For Agencies
              </div>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
                Close deals<br />
                <em className="not-italic text-blue-600">while you sleep.</em>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8 max-w-md">
                A WhatsApp CRM that follows up, handles objections, and closes deals for your agency — 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                  Start Closing Deals <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 text-base px-8 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
                  Book a Demo
                </Button>
              </div>
              <p className="text-sm text-gray-400 mt-4">No credit card required · Set up in minutes</p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-lg w-full max-w-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><Users className="w-5 h-5 text-blue-600" /></div>
                  <div><p className="font-semibold text-gray-900">Your Pipeline</p><p className="text-xs text-gray-400">Live overview</p></div>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Website redesign proposal", status: "Followed up", color: "bg-green-100 text-green-700" },
                    { name: "SEO audit — $3,200/mo", status: "Objection handled", color: "bg-blue-100 text-blue-700" },
                    { name: "Social media management", status: "Closing today", color: "bg-purple-100 text-purple-700" },
                    { name: "Brand strategy package", status: "Meeting booked", color: "bg-amber-100 text-amber-700" },
                  ].map((deal) => (
                    <div key={deal.name} className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
                      <span className="text-sm text-gray-800 font-medium">{deal.name}</span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${deal.color}`}>{deal.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-950 text-white py-10 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
            {[{ stat: "24/7", label: "Deal follow-up" }, { stat: "3×", label: "Faster close rate" }, { stat: "0", label: "Missed leads" }].map((s) => (
              <div key={s.stat}><p className="text-3xl lg:text-4xl font-bold text-blue-400">{s.stat}</p><p className="text-sm text-gray-400 mt-1">{s.label}</p></div>
            ))}
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Built for agencies that sell on WhatsApp</h2>
              <p className="text-lg text-gray-500 max-w-xl mx-auto">Stop losing deals to slow follow-ups and forgotten leads.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((b) => (
                <div key={b.title} className="p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4"><b.icon className="w-5 h-5 text-blue-600" /></div>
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
              <p className="text-lg text-gray-500">Four steps from setup to closed deals.</p>
            </div>
            <div className="space-y-10">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{step.number}</div>
                  <div className="pt-2"><h3 className="font-semibold text-xl text-gray-900 mb-2">{step.title}</h3><p className="text-gray-500 leading-relaxed">{step.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16"><h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Before vs. After Grunt</h2></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
                <p className="font-bold text-red-600 text-sm uppercase tracking-wider mb-6">Without Grunt</p>
                <ul className="space-y-4">
                  {["Leads go cold after 24 hours", "Manual follow-ups you forget to send", "No visibility into deal progress", "Proposals sit unopened for days", "Revenue lost to slow responses"].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm"><span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
                <p className="font-bold text-green-600 text-sm uppercase tracking-wider mb-6">With Grunt</p>
                <ul className="space-y-4">
                  {["Every lead followed up within minutes", "Automatic, intelligent follow-up sequences", "Full pipeline visibility in one dashboard", "Objections handled before you wake up", "More deals closed, less time chasing"].map((item) => (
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

        <section className="py-24 px-4 bg-blue-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-5">Start closing deals today.</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">Your leads are waiting. Grunt makes sure they don't wait too long.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 text-base px-10 py-6 rounded-xl font-semibold" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}>
                Start Closing Deals <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 text-base px-10 py-6 rounded-xl" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}>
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
