import { useState, useEffect } from "react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Clock, CheckCircle2, Send, User, DollarSign, TrendingUp } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

function PipelineMockup() {
  const [activeRow, setActiveRow] = useState(0);
  const deals = [
    { name: "Website redesign", client: "Sarah M.", value: "$4,200", stage: "Followed up", stageColor: "bg-emerald-100 text-emerald-700", time: "2 min ago" },
    { name: "SEO retainer", client: "James K.", value: "$3,200/mo", stage: "Objection handled", stageColor: "bg-blue-100 text-blue-700", time: "8 min ago" },
    { name: "Brand strategy", client: "Lina R.", value: "$6,500", stage: "Closing today", stageColor: "bg-purple-100 text-purple-700", time: "12 min ago" },
    { name: "Social media mgmt", client: "Omar A.", value: "$1,800/mo", stage: "Meeting booked", stageColor: "bg-amber-100 text-amber-700", time: "25 min ago" },
    { name: "App development", client: "David W.", value: "$12,000", stage: "Proposal sent", stageColor: "bg-gray-100 text-gray-700", time: "1 hr ago" },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveRow((p) => (p + 1) % deals.length), 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Live Pipeline</span>
        </div>
        <span className="text-xs text-gray-400">5 active deals</span>
      </div>
      <div className="space-y-2">
        {deals.map((deal, i) => (
          <div
            key={deal.name}
            className={`rounded-xl p-3 transition-all duration-500 border ${
              i === activeRow ? 'bg-gray-50 border-gray-200 shadow-sm' : 'border-transparent opacity-60'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{deal.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-400">{deal.client}</span>
                  <span className="text-xs text-gray-300">·</span>
                  <span className="text-xs font-semibold text-gray-700">{deal.value}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${deal.stageColor}`}>{deal.stage}</span>
                {i === activeRow && <span className="text-[10px] text-gray-400">{deal.time}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatFlowMockup() {
  const [step, setStep] = useState(0);
  const flow = [
    { from: "lead", text: "I'm interested in the SEO retainer but $3,200 feels steep." },
    { from: "grunt", text: "Totally fair. Most clients see 2-3× ROI within 90 days. Want me to share a case study from a similar business?" },
    { from: "lead", text: "Yeah that would help" },
    { from: "grunt", text: "Here's a breakdown from a client in your space → grnt.co/seo-roi\n\nThey went from 200 to 1,400 organic visits/mo. Want to hop on a quick call this week?" },
    { from: "lead", text: "Thursday works" },
    { from: "grunt", text: "Done — booked for Thursday 2pm. You'll get a calendar invite shortly. 📅" },
  ];

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const runCycle = () => {
      if (cancelled) return;
      setStep(0);
      let delay = 800;
      flow.forEach((_, i) => {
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
        <span className="text-xs font-semibold">James K. — SEO Retainer</span>
        <span className="ml-auto text-[10px] text-gray-400">Grunt handling</span>
      </div>
      <div className="p-4 space-y-2 min-h-[300px] flex flex-col justify-end">
        {flow.slice(0, step).map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "grunt" ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm shadow-sm whitespace-pre-line leading-snug ${
              msg.from === "grunt" ? "bg-gray-100 text-gray-800 rounded-tl-sm" : "bg-blue-500 text-white rounded-tr-sm"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ value, label, icon: Icon }: { value: string; label: string; icon: typeof DollarSign }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 text-center">
      <Icon className="w-5 h-5 text-gray-400 mx-auto mb-2" />
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function CloseDeals() {
  const [showModal, setShowModal] = useState(false);
  useSEO({ title: "AI Deal Closer for Agencies | Grunt", description: "Stop chasing leads manually. Grunt follows up, handles objections, and closes deals on WhatsApp — so your agency can grow without burning out.", keywords: "AI deal closer, agency WhatsApp CRM, close deals automatically, sales follow up AI", path: "/agencies/close-deals" });

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Agencies</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Close deals
            <span className="block text-gray-400 italic">while you sleep.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            A WhatsApp CRM that follows up with every lead, handles objections, and books meetings — automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Closing Deals <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setShowModal(true)} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <PipelineMockup />
            <div className="space-y-5">
              <div>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  Your pipeline, always moving.
                </h2>
                <p className="text-gray-600">
                  Grunt follows up with every lead on WhatsApp — no more deals going cold because you forgot to reply.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Instant follow-up on every lead</p>
                    <p className="text-gray-600 text-sm">New inquiry? Grunt replies within seconds. Even at 3am.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Smart deal tracking</p>
                    <p className="text-gray-600 text-sm">See every deal's status, last touch, and next action at a glance.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Proposals that don't sit unopened</p>
                    <p className="text-gray-600 text-sm">Grunt nudges leads who haven't responded — with context, not spam.</p>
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
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  Handles objections
                  <span className="block text-gray-400 italic mt-1">before you wake up.</span>
                </h2>
                <p className="text-gray-600">
                  "Too expensive." "Need to think about it." Grunt handles these conversations naturally — and moves leads toward a decision.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Lead raises a concern</p>
                    <p className="text-gray-600 text-sm">Price, timing, scope — whatever it is.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Grunt responds with proof</p>
                    <p className="text-gray-600 text-sm">Case studies, ROI data, testimonials — specific to their objection.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Books the meeting</p>
                    <p className="text-gray-600 text-sm">Moves from "maybe" to "let's talk Thursday" — automatically.</p>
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
              <ChatFlowMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900">
              The numbers
              <span className="text-gray-400 italic"> speak for themselves.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="24/7" label="Follow-up coverage" icon={Clock} />
            <StatCard value="3×" label="Faster close rate" icon={TrendingUp} />
            <StatCard value="0" label="Missed leads" icon={User} />
            <StatCard value="98%" label="Message open rate" icon={MessageSquare} />
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">
            Stop losing deals to slow replies.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Your leads are waiting. Grunt makes sure they don't wait too long.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Closing Deals <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setShowModal(true)} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
