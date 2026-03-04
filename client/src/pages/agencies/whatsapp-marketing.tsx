import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Send, BarChart3, Users, Eye, MessageSquare, TrendingUp } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

function CampaignsDashboard() {
  const [activeRow, setActiveRow] = useState(0);
  const campaigns = [
    { client: "Beauty Co", campaign: "Flash Sale", sent: "2,400", opened: "98%", revenue: "+$8,400", color: "text-emerald-600" },
    { client: "FitGear", campaign: "New Arrivals", sent: "1,800", opened: "96%", revenue: "+$5,200", color: "text-emerald-600" },
    { client: "HomeStyle", campaign: "Re-engage", sent: "3,100", opened: "94%", revenue: "+$3,100", color: "text-emerald-600" },
    { client: "PetLove", campaign: "Holiday Promo", sent: "2,900", opened: "97%", revenue: "+$6,800", color: "text-emerald-600" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveRow((p) => (p + 1) % campaigns.length), 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Client Campaigns</span>
        </div>
        <span className="text-xs text-gray-400">This week</span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4 text-[10px] font-medium text-gray-400 uppercase tracking-wider px-3.5">
        <span>Client</span>
        <span>Sent</span>
        <span>Opened</span>
        <span className="text-right">Revenue</span>
      </div>

      <div className="space-y-2">
        {campaigns.map((c, i) => (
          <div
            key={c.client}
            className={`rounded-xl p-3.5 transition-all duration-500 border grid grid-cols-4 gap-2 items-center ${
              i === activeRow ? 'bg-gray-50 border-gray-200 shadow-sm' : 'border-transparent opacity-60'
            }`}
          >
            <div>
              <p className="text-sm font-medium text-gray-900">{c.client}</p>
              <p className="text-[10px] text-gray-400">{c.campaign}</p>
            </div>
            <p className="text-sm text-gray-700">{c.sent}</p>
            <p className="text-sm font-semibold text-gray-900">{c.opened}</p>
            <p className={`text-sm font-bold text-right ${c.color}`}>{c.revenue}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">Total campaign revenue</span>
        <span className="text-lg font-bold text-emerald-600">+$23,500</span>
      </div>
    </div>
  );
}

function MessagePreviewMockup() {
  const [step, setStep] = useState(0);
  const messages = [
    { from: "grunt", text: "Hey Sarah! 🔥 Beauty Co just dropped new arrivals — and you get first access." },
    { from: "customer", text: "Ooh what's new??" },
    { from: "grunt", text: "3 new serums just landed. The Vitamin C one is already trending 🧴\n\nWant to see them?" },
    { from: "customer", text: "Yes show me!" },
    { from: "grunt", text: "Here you go → grnt.co/beauty-new\n\nUse code FIRST20 for 20% off. Expires tonight!" },
    { from: "customer", text: "Just ordered the vitamin C one 🙌" },
  ];

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const runCycle = () => {
      if (cancelled) return;
      setStep(0);
      let delay = 800;
      messages.forEach((_, i) => {
        timers.push(setTimeout(() => { if (!cancelled) setStep(i + 1); }, delay));
        delay += 1200;
      });
      timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, delay + 2000));
    };
    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-900 text-white px-4 py-2.5 flex items-center gap-2">
        <SiWhatsapp className="w-4 h-4 text-green-400" />
        <span className="text-xs font-semibold">Beauty Co — Flash Sale Campaign</span>
        <span className="ml-auto text-[10px] text-gray-400">2,400 sent</span>
      </div>
      <div className="p-4 space-y-2 min-h-[300px] flex flex-col justify-end">
        {messages.slice(0, step).map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "grunt" ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm shadow-sm whitespace-pre-line leading-snug ${
              msg.from === "grunt" ? "bg-gray-100 text-gray-800 rounded-tl-sm" : "bg-purple-500 text-white rounded-tr-sm"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AgencyWhatsAppMarketing() {
  useEffect(() => { document.title = "WhatsApp Marketing for Agencies | Grunt AI"; }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Agencies</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            WhatsApp marketing
            <span className="block text-gray-400 italic">for every client.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Deploy campaigns that get 98% open rates. Two-way conversations that drive real revenue — not one-way blasts that get ignored.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <CampaignsDashboard />
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Every campaign. Every client.
                  <span className="block text-gray-400 italic mt-1">One dashboard.</span>
                </h2>
                <p className="text-gray-600">
                  See open rates, replies, and revenue per campaign. Show clients exactly what their investment generates.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">98% open rates</p>
                    <p className="text-gray-600 text-sm">WhatsApp messages get read. Email gets 20%. You do the math.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Revenue attribution</p>
                    <p className="text-gray-600 text-sm">Every sale tied back to the message that drove it. No guessing.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Deploy in seconds</p>
                    <p className="text-gray-600 text-sm">Create and launch a campaign for any client in under 5 minutes.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Button onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
                  Try FREE <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5 lg:order-1">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Not blasts.
                  <span className="block text-gray-400 italic mt-1">Conversations that sell.</span>
                </h2>
                <p className="text-gray-600">
                  Customers reply, ask questions, and buy — right inside the chat. This isn't email with a green icon.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Personalized messages</p>
                    <p className="text-gray-600 text-sm">Grunt tailors every message based on purchase history and behavior.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Two-way conversations</p>
                    <p className="text-gray-600 text-sm">Customers reply with questions. Grunt handles them and closes the sale.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Direct checkout links</p>
                    <p className="text-gray-600 text-sm">Send buy links right in the chat. No website visit needed.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Button onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
                  Try FREE <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden">
              <MessagePreviewMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">
              Email marketing is dead.
              <span className="text-gray-400 italic"> This is what replaced it.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <Eye className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">98%</p>
              <p className="text-xs text-gray-500 mt-1">Open rate</p>
            </div>
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <MessageSquare className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">45%</p>
              <p className="text-xs text-gray-500 mt-1">Reply rate</p>
            </div>
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <TrendingUp className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">12×</p>
              <p className="text-xs text-gray-500 mt-1">ROI vs email</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
            Stop sending emails no one opens.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Deploy WhatsApp campaigns for your clients that actually get read, get replies, and drive revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
