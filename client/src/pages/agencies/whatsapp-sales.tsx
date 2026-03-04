import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, DollarSign, CheckCircle2, Plus, Store } from "lucide-react";
import { SiWhatsapp, SiShopify } from "react-icons/si";

function ClientAgentsDashboard() {
  const [activeClient, setActiveClient] = useState(0);
  const clients = [
    { name: "Beauty Co", product: "Skincare", revenue: "$4,200", conversations: "312", status: "Selling" },
    { name: "FitGear", product: "Supplements", revenue: "$2,800", conversations: "189", status: "Selling" },
    { name: "HomeStyle", product: "Décor", revenue: "$1,950", conversations: "94", status: "Selling" },
    { name: "PetLove", product: "Accessories", revenue: "$3,100", conversations: "247", status: "Selling" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveClient((p) => (p + 1) % clients.length), 3000);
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
          <span className="text-[10px] font-medium text-gray-500">Add Client</span>
        </div>
      </div>
      <div className="space-y-2">
        {clients.map((client, i) => (
          <div
            key={client.name}
            className={`rounded-xl p-3.5 transition-all duration-500 border ${
              i === activeClient ? 'bg-gray-50 border-gray-200 shadow-sm' : 'border-transparent opacity-60'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <SiWhatsapp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{client.name}</p>
                  <p className="text-[10px] text-gray-400">{client.product} · {client.conversations} chats</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-emerald-600">{client.revenue}<span className="text-[10px] text-gray-400 font-normal">/mo</span></p>
                <span className="text-[10px] text-emerald-600 font-medium">{client.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">Total monthly revenue</span>
        <span className="text-lg font-bold text-gray-900">$12,050</span>
      </div>
    </div>
  );
}

function DeployFlowMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setPhase((p) => (p + 1) % 4), 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: "Connect store", detail: "Shopify · pet-love.com", icon: SiShopify, color: "text-green-600", bg: "bg-green-50" },
    { label: "Set tone & rules", detail: "Friendly, casual · Abandoned carts, post-purchase", icon: Store, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Deploy agent", detail: "WhatsApp agent going live...", icon: Rocket, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Agent selling", detail: "14 conversations in first hour", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Rocket className="w-4 h-4 text-gray-400" />
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Deploy New Agent</span>
      </div>
      <div className="space-y-3">
        {steps.map((s, i) => {
          const StepIcon = s.icon;
          return (
            <div
              key={s.label}
              className={`rounded-xl p-3.5 transition-all duration-500 border flex items-center gap-3 ${
                i === phase ? `${s.bg} border-gray-200 shadow-sm` :
                i < phase ? 'bg-gray-50 border-transparent opacity-80' : 'border-transparent opacity-40'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                i <= phase ? s.bg : 'bg-gray-100'
              }`}>
                {i < phase ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <StepIcon className={`w-4 h-4 ${i === phase ? s.color : 'text-gray-400'}`} />
                )}
              </div>
              <div>
                <p className={`text-sm font-medium ${i <= phase ? 'text-gray-900' : 'text-gray-400'}`}>{s.label}</p>
                {i <= phase && <p className="text-[10px] text-gray-500">{s.detail}</p>}
              </div>
              {i === phase && (
                <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
              )}
            </div>
          );
        })}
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
            Deploy sales agents
            <span className="block text-gray-400 italic">for every client.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Build WhatsApp sales agents for your clients in seconds. They sell 24/7 — you charge a monthly fee.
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
            <ClientAgentsDashboard />
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  One dashboard. Every client.
                </h2>
                <p className="text-gray-600">
                  Manage all your client agents from one place. See who's selling, what's converting, and how much revenue each agent generates.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Revenue per client, at a glance</p>
                    <p className="text-gray-600 text-sm">Know exactly how much each agent is earning for your clients.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Unlimited agents</p>
                    <p className="text-gray-600 text-sm">Scale to 50+ clients without hiring extra staff.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">White-label ready</p>
                    <p className="text-gray-600 text-sm">Clients see your brand. Grunt powers everything behind the scenes.</p>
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
                  Deploy a new agent
                  <span className="block text-gray-400 italic mt-1">in under 5 minutes.</span>
                </h2>
                <p className="text-gray-600">
                  Connect their store, set the tone, hit deploy. The agent starts selling immediately.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Connect the store</p>
                    <p className="text-gray-600 text-sm">Shopify, WooCommerce, or any platform. Products sync automatically.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Set the rules</p>
                    <p className="text-gray-600 text-sm">Abandoned carts, post-purchase, promos. You define when Grunt reaches out.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Agent goes live</p>
                    <p className="text-gray-600 text-sm">Starts selling on WhatsApp instantly. You charge the client monthly.</p>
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
              <DeployFlowMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">
              New revenue stream.
              <span className="text-gray-400 italic"> Zero extra staff.</span>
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
            Start building for clients today.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Deploy your first WhatsApp sales agent in 5 minutes. Charge clients monthly. Scale without limits.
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
