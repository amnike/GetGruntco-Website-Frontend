import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Plus, Store, Settings, Rocket, Package, MessageSquare } from "lucide-react";
import { SiWhatsapp, SiShopify } from "react-icons/si";

function BuildAgentMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setPhase((p) => (p + 1) % 5), 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      label: "Select client",
      icon: Store,
      bg: "bg-blue-50",
      color: "text-blue-600",
      detail: (
        <div className="space-y-2 mt-3">
          {["Beauty Co", "FitGear", "PetLove"].map((name, i) => (
            <div key={name} className={`flex items-center gap-2 rounded-lg px-3 py-2 border transition-all ${i === 0 ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-100 opacity-60'}`}>
              <div className="w-6 h-6 rounded-md bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-500">{name[0]}</div>
              <span className="text-xs font-medium text-gray-800">{name}</span>
              {i === 0 && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 ml-auto" />}
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "Connect their store",
      icon: SiShopify,
      bg: "bg-green-50",
      color: "text-green-600",
      detail: (
        <div className="mt-3 bg-green-50 rounded-xl p-3 border border-green-100">
          <div className="flex items-center gap-2 mb-2">
            <SiShopify className="w-4 h-4 text-green-600" />
            <span className="text-xs font-semibold text-green-800">beauty-co.myshopify.com</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-lg p-2 text-center"><p className="text-sm font-bold text-gray-900">142</p><p className="text-[9px] text-gray-400">Products</p></div>
            <div className="bg-white rounded-lg p-2 text-center"><p className="text-sm font-bold text-gray-900">8.2k</p><p className="text-[9px] text-gray-400">Customers</p></div>
            <div className="bg-white rounded-lg p-2 text-center"><p className="text-sm font-bold text-gray-900">1.4k</p><p className="text-[9px] text-gray-400">Orders/mo</p></div>
          </div>
        </div>
      ),
    },
    {
      label: "Set agent personality",
      icon: Settings,
      bg: "bg-purple-50",
      color: "text-purple-600",
      detail: (
        <div className="mt-3 space-y-2">
          <div className="bg-white rounded-lg p-2.5 border border-gray-100">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Tone</span>
            <div className="flex gap-1.5 mt-1.5">
              {["Friendly", "Professional", "Casual"].map((t, i) => (
                <span key={t} className={`text-[10px] px-2 py-1 rounded-full ${i === 0 ? 'bg-purple-100 text-purple-700 font-semibold' : 'bg-gray-100 text-gray-500'}`}>{t}</span>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg p-2.5 border border-gray-100">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">Triggers</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {["Abandoned cart", "Post-purchase", "Re-engage"].map((t) => (
                <span key={t} className="text-[10px] px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" />{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "Configure products",
      icon: Package,
      bg: "bg-amber-50",
      color: "text-amber-600",
      detail: (
        <div className="mt-3 space-y-2">
          {[
            { name: "Vitamin C Serum", price: "$45", priority: "High" },
            { name: "Retinol Night Cream", price: "$68", priority: "High" },
            { name: "Snail Mucin Set", price: "$89", priority: "Medium" },
          ].map((p) => (
            <div key={p.name} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-gray-100">
              <div>
                <p className="text-xs font-medium text-gray-800">{p.name}</p>
                <p className="text-[10px] text-gray-400">{p.price}</p>
              </div>
              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${p.priority === 'High' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>{p.priority}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "Deploy agent",
      icon: Rocket,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
      detail: (
        <div className="mt-3 bg-emerald-50 rounded-xl p-4 border border-emerald-100 text-center">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <SiWhatsapp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-sm font-semibold text-emerald-800">Agent live for Beauty Co</p>
          <p className="text-[10px] text-emerald-600 mt-1">+1 (555) 012-3456 · Ready to sell</p>
          <div className="flex gap-2 justify-center mt-3">
            <span className="text-[10px] bg-white px-2 py-1 rounded-full text-gray-600">8,200 customers reachable</span>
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
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Build Agent</span>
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

function ManageAgentsMockup() {
  const [activeClient, setActiveClient] = useState(0);
  const clients = [
    { name: "Beauty Co", status: "Live", agents: 1, customers: "8.2k", conversations: "312 this week" },
    { name: "FitGear", status: "Live", agents: 1, customers: "4.1k", conversations: "189 this week" },
    { name: "HomeStyle", status: "Live", agents: 2, customers: "2.8k", conversations: "94 this week" },
    { name: "PetLove", status: "Deploying", agents: 1, customers: "6.5k", conversations: "—" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveClient((p) => (p + 1) % clients.length), 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Your Client Agents</span>
        </div>
        <div className="flex items-center gap-1 bg-gray-100 rounded-full px-2.5 py-1 cursor-pointer">
          <Plus className="w-3 h-3 text-gray-500" />
          <span className="text-[10px] font-medium text-gray-500">New Agent</span>
        </div>
      </div>
      <div className="space-y-2">
        {clients.map((c, i) => (
          <div key={c.name} className={`rounded-xl p-3.5 transition-all duration-500 border ${i === activeClient ? 'bg-gray-50 border-gray-200 shadow-sm' : 'border-transparent opacity-60'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <SiWhatsapp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{c.name}</p>
                  <p className="text-[10px] text-gray-400">{c.agents} agent · {c.customers} customers</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.status === 'Live' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{c.status}</span>
                <p className="text-[10px] text-gray-400 mt-1">{c.conversations}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">Active agents deployed</span>
        <span className="text-lg font-bold text-gray-900">5</span>
      </div>
    </div>
  );
}

export default function AgencyWhatsAppSales() {
  useEffect(() => { document.title = "WhatsApp Sales for Agencies | Grunt AI"; }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Agencies</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Build WhatsApp sales agents
            <span className="block text-gray-400 italic">for your clients.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            We're the infrastructure. You build and deploy WhatsApp agents for your clients in seconds — and charge them monthly.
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
            <BuildAgentMockup />
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Build an agent for any client
                  <span className="block text-gray-400 italic mt-1">in under 5 minutes.</span>
                </h2>
                <p className="text-gray-600">
                  Connect their store, set the personality, pick the triggers, and deploy. Their customers start getting WhatsApp messages immediately.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Connect any store</p>
                    <p className="text-gray-600 text-sm">Shopify, WooCommerce, or any platform. Products sync automatically.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Configure tone and triggers</p>
                    <p className="text-gray-600 text-sm">Set the agent's personality and when it reaches out — abandoned carts, promos, re-engagement.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Deploy and charge</p>
                    <p className="text-gray-600 text-sm">Agent goes live instantly. You charge the client a monthly fee for the service.</p>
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
                  Manage all your clients
                  <span className="block text-gray-400 italic mt-1">from one dashboard.</span>
                </h2>
                <p className="text-gray-600">
                  See every agent you've deployed, which clients are live, and how many conversations each agent is handling.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Deploy agents for multiple clients</p>
                    <p className="text-gray-600 text-sm">Each client gets their own agent with separate products, tone, and rules.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Monitor from one place</p>
                    <p className="text-gray-600 text-sm">Track conversations, agent status, and customer reach across all clients.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Scale without extra staff</p>
                    <p className="text-gray-600 text-sm">Go from 5 clients to 50 without hiring. Grunt handles every conversation.</p>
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
              <ManageAgentsMockup />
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
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <p className="text-2xl font-bold text-gray-900">5 min</p>
              <p className="text-xs text-gray-500 mt-1">To deploy an agent</p>
            </div>
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <p className="text-2xl font-bold text-gray-900">$$$</p>
              <p className="text-xs text-gray-500 mt-1">Monthly recurring revenue</p>
            </div>
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 text-center">
              <p className="text-2xl font-bold text-gray-900">∞</p>
              <p className="text-xs text-gray-500 mt-1">Clients per account</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
            Start deploying agents for your clients.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Build your first WhatsApp sales agent in 5 minutes. Charge your clients monthly. We handle the infrastructure.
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
