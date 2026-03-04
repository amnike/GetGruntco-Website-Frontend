import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Plus, Users, Megaphone, Settings, Send, Eye, MessageSquare, TrendingUp } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

function BuildCampaignMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setPhase((p) => (p + 1) % 5), 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      label: "Select client",
      icon: Users,
      bg: "bg-blue-50",
      color: "text-blue-600",
      detail: (
        <div className="space-y-2 mt-3">
          {["Beauty Co", "FitGear", "PetLove"].map((name, i) => (
            <div key={name} className={`flex items-center gap-2 rounded-lg px-3 py-2 border transition-all ${i === 0 ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100 opacity-60'}`}>
              <div className="w-6 h-6 rounded-md bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-500">{name[0]}</div>
              <div>
                <span className="text-xs font-medium text-gray-800">{name}</span>
                <span className="text-[9px] text-gray-400 block">{i === 0 ? '8,200 customers' : i === 1 ? '4,100 customers' : '6,500 customers'}</span>
              </div>
              {i === 0 && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 ml-auto" />}
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "Choose campaign type",
      icon: Megaphone,
      bg: "bg-purple-50",
      color: "text-purple-600",
      detail: (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { name: "Flash Sale", selected: true },
            { name: "New Arrivals", selected: false },
            { name: "Re-engage", selected: false },
            { name: "Post-purchase", selected: false },
          ].map((t) => (
            <div key={t.name} className={`rounded-lg p-2.5 text-center border text-xs font-medium ${t.selected ? 'bg-purple-100 border-purple-200 text-purple-700' : 'bg-white border-gray-100 text-gray-500'}`}>
              {t.name}
              {t.selected && <CheckCircle2 className="w-3 h-3 text-purple-600 mx-auto mt-1" />}
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "Set audience & message",
      icon: Settings,
      bg: "bg-amber-50",
      color: "text-amber-600",
      detail: (
        <div className="mt-3 space-y-2">
          <div className="bg-white rounded-lg p-2.5 border border-gray-100">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Audience</span>
            <div className="flex gap-1.5 mt-1.5">
              <span className="text-[10px] px-2 py-1 rounded-full bg-amber-100 text-amber-700 font-semibold">All customers</span>
              <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-500">Repeat buyers</span>
              <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-500">Inactive</span>
            </div>
          </div>
          <div className="bg-white rounded-lg p-2.5 border border-gray-100">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Preview</span>
            <div className="mt-1.5 bg-gray-50 rounded-lg p-2 text-xs text-gray-700 leading-relaxed">
              "Hey Sarah! 🔥 Beauty Co just dropped new serums — and you get first access. Use code FIRST20 for 20% off!"
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "Launch campaign",
      icon: Send,
      bg: "bg-green-50",
      color: "text-green-600",
      detail: (
        <div className="mt-3 bg-green-50 rounded-xl p-4 border border-green-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-green-800">Sending...</span>
            <span className="text-[10px] text-green-600">8,200 recipients</span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-2 mb-2">
            <div className="bg-green-500 h-2 rounded-full animate-pulse" style={{ width: '72%' }} />
          </div>
          <div className="flex justify-between text-[10px] text-green-600">
            <span>5,904 delivered</span>
            <span>72%</span>
          </div>
        </div>
      ),
    },
    {
      label: "Track results",
      icon: TrendingUp,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
      detail: (
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="bg-white rounded-lg p-2.5 text-center border border-gray-100">
            <p className="text-sm font-bold text-gray-900">98%</p>
            <p className="text-[9px] text-gray-400">Opened</p>
          </div>
          <div className="bg-white rounded-lg p-2.5 text-center border border-gray-100">
            <p className="text-sm font-bold text-gray-900">42%</p>
            <p className="text-[9px] text-gray-400">Replied</p>
          </div>
          <div className="bg-white rounded-lg p-2.5 text-center border border-gray-100">
            <p className="text-sm font-bold text-emerald-600">+$8,400</p>
            <p className="text-[9px] text-gray-400">Revenue</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Build Campaign</span>
        </div>
        <span className="text-xs text-gray-400">Step {phase + 1} of 5</span>
      </div>

      <div className="flex gap-1 mb-4">
        {steps.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= phase ? 'bg-emerald-500' : 'bg-gray-200'}`} />
        ))}
      </div>

      <div className="transition-all duration-500">
        <div className="flex items-center gap-2 mb-1">
          {(() => { const StepIcon = steps[phase].icon; return <StepIcon className={`w-4 h-4 ${steps[phase].color}`} />; })()}
          <span className="text-sm font-semibold text-gray-900">{steps[phase].label}</span>
        </div>
        {steps[phase].detail}
      </div>
    </div>
  );
}

function ClientCampaignsMockup() {
  const [activeRow, setActiveRow] = useState(0);
  const campaigns = [
    { client: "Beauty Co", type: "Flash Sale", sent: "8.2k", status: "Sent", conversations: "3,444 replies" },
    { client: "FitGear", type: "New Arrivals", sent: "4.1k", status: "Sent", conversations: "1,722 replies" },
    { client: "HomeStyle", type: "Re-engage", sent: "2.8k", status: "Scheduled", conversations: "Launches 3pm" },
    { client: "PetLove", type: "Holiday Promo", sent: "6.5k", status: "Building", conversations: "Draft ready" },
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
        <div className="flex items-center gap-1 bg-gray-100 rounded-full px-2.5 py-1 cursor-pointer">
          <Plus className="w-3 h-3 text-gray-500" />
          <span className="text-[10px] font-medium text-gray-500">New Campaign</span>
        </div>
      </div>
      <div className="space-y-2">
        {campaigns.map((c, i) => (
          <div key={c.client} className={`rounded-xl p-3.5 transition-all duration-500 border ${i === activeRow ? 'bg-gray-50 border-gray-200 shadow-sm' : 'border-transparent opacity-60'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <Megaphone className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{c.client}</p>
                  <p className="text-[10px] text-gray-400">{c.type} · {c.sent} recipients</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  c.status === 'Sent' ? 'bg-emerald-100 text-emerald-700' : c.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                }`}>{c.status}</span>
                <p className="text-[10px] text-gray-400 mt-1">{c.conversations}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">Campaigns deployed this month</span>
        <span className="text-lg font-bold text-gray-900">12</span>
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
            Build WhatsApp campaigns
            <span className="block text-gray-400 italic">for your clients.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            We're the infrastructure. You build and deploy WhatsApp marketing campaigns for your clients — and grow their revenue.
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
            <BuildCampaignMockup />
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Build a campaign for any client
                  <span className="block text-gray-400 italic mt-1">in under 5 minutes.</span>
                </h2>
                <p className="text-gray-600">
                  Select the client, pick the campaign type, set the audience, and launch. Their customers start receiving personalized WhatsApp messages immediately.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Pick the client and audience</p>
                    <p className="text-gray-600 text-sm">All customers, repeat buyers, inactive — you choose who gets the message.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Grunt writes the messages</p>
                    <p className="text-gray-600 text-sm">Personalized to each customer based on purchase history and behavior.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Two-way conversations, not blasts</p>
                    <p className="text-gray-600 text-sm">Their customers reply, ask questions, and buy — right inside WhatsApp.</p>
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
                  Manage every client's campaigns
                  <span className="block text-gray-400 italic mt-1">from one dashboard.</span>
                </h2>
                <p className="text-gray-600">
                  See which campaigns are live, scheduled, or being built. Track replies and status across all your clients.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">All clients, one view</p>
                    <p className="text-gray-600 text-sm">See campaigns across every client — sent, scheduled, and in progress.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Results you can show clients</p>
                    <p className="text-gray-600 text-sm">Open rates, replies, and revenue per campaign. Retention made easy.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Scale without extra staff</p>
                    <p className="text-gray-600 text-sm">Go from 5 clients to 50. Grunt handles the conversations for all of them.</p>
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
              <ClientCampaignsMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">
              You build. You deploy. You bill.
              <span className="text-gray-400 italic"> We're the infra.</span>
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
            Start building campaigns for your clients.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Deploy your first WhatsApp marketing campaign in minutes. We handle the infrastructure — you handle the client relationship.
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
