import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Camera, Eye, ClipboardList, BarChart3, Users, ShoppingCart, ArrowDown, Zap, Clock, Brain, CheckCircle2, Store, Baby, MapPin } from "lucide-react";
import storeCameraImg from "@/assets/images/store-camera-ai.png";

function CameraViewMockup() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-gray-950 rounded-2xl border border-gray-800 p-3 sm:p-4 select-none pointer-events-none" draggable={false}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[11px] text-gray-500 font-mono">LIVE — Aisle 3 · Grocery</span>
          <span className="text-[11px] text-gray-600 ml-auto font-mono">CAM-03 · 14:32:07</span>
        </div>

        <div className="relative rounded-xl overflow-hidden">
          <img src={storeCameraImg} alt="AI-powered grocery store camera feed with detection overlays" className="w-full rounded-xl" />

          <div className="absolute top-[15%] left-[10%] w-[22%] h-[55%] border-2 border-emerald-400 rounded-md">
            <div className="absolute -top-5 left-0 bg-emerald-500 text-white text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap">
              Couple · Aisle 3
            </div>
          </div>

          <div className="absolute top-[20%] right-[12%] w-[20%] h-[50%] border-2 border-blue-400 rounded-md">
            <div className="absolute -top-5 right-0 bg-blue-500 text-white text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap">
              Parent + Child
            </div>
          </div>

          <div className="absolute bottom-[15%] left-[40%] w-[18%] h-[45%] border-2 border-amber-400 rounded-md">
            <div className="absolute -bottom-5 left-0 bg-amber-500 text-white text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap">
              Solo · Comparing
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-900 rounded-xl p-3 sm:p-4 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] text-emerald-400 font-medium">Researcher Insight</span>
          </div>
          <p className="text-[11px] sm:text-xs text-gray-400">Parents with kids go to snacks before the baby aisle 73% of the time. Moving baby essentials closer to snacks could increase basket size.</p>
        </div>
      </div>
    </div>
  );
}

function ComparisonSection() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <Eye className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-gray-900">Today</h3>
              <p className="text-sm text-gray-400">A person watching cameras</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              "Watches one camera at a time",
              "Takes handwritten notes",
              "Misses patterns across shifts",
              "Reports take days to compile",
              "Subjective observations",
              "Can't track individual journeys",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0" />
                <span className="text-sm text-gray-500">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-700 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Brain className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-white">With Researcher</h3>
              <p className="text-sm text-gray-400">AI watching every camera, 24/7</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              "Watches every camera simultaneously",
              "Logs data automatically in real-time",
              "Spots patterns across weeks and months",
              "Sends reports instantly to your team",
              "Evidence-backed recommendations",
              "Tracks full customer journeys through the store",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "How does Researcher connect to my cameras?",
    a: "Researcher connects to your existing CCTV system — no new hardware needed. It works with any IP-based camera setup, which most modern stores already have."
  },
  {
    q: "Does it record or store video footage?",
    a: "No. Researcher processes the video feed in real-time to extract behavioral data, but it doesn't store any footage. Only anonymized insights and patterns are logged."
  },
  {
    q: "How is this different from existing retail analytics?",
    a: "Most retail analytics tools count foot traffic. Researcher goes deeper — it tracks who walks in, what they're holding, where they go, who they're with, and how long they stay. Then it tells your team exactly what to change and why."
  },
  {
    q: "How long before I see actionable insights?",
    a: "Researcher starts logging data immediately. Within the first week, you'll have enough data to see clear patterns. By week two, you'll receive your first set of recommendations."
  },
  {
    q: "What size store does this work for?",
    a: "Researcher works for any store with camera coverage — from single-location boutiques to multi-location supermarket chains. The system scales with the number of cameras, not the store size."
  },
];

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="divide-y divide-gray-200">
      {faqs.map((faq, i) => (
        <div key={i} className="py-4">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-sm font-medium text-gray-900 pr-4">{faq.q}</span>
            <ArrowDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
          </button>
          {openIndex === i && (
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">{faq.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ResearcherEnterprise() {
  useEffect(() => {
    document.title = "Grunt Researcher — Enterprise · Physical Stores";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-amber-700 bg-amber-100 px-4 py-1.5 rounded-full mb-4">
            <Store className="w-3.5 h-3.5" />
            Enterprise · Physical Stores
            <span className="text-[9px] font-semibold bg-amber-200 text-amber-800 px-1.5 py-0.5 rounded-full leading-none normal-case tracking-normal">Coming Soon</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5">
            <span className="text-gray-900">Replace the guy</span><br />
            <span className="text-gray-400 italic">watching the cameras</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
            Right now, someone sits in your back office watching cameras and taking notes. Researcher does the same thing — but watches every camera, 24/7, and sends your team actionable data with evidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              size="lg"
            >
              Book a Demo
            </Button>
            <Button
              onClick={() => window.location.href = '/researcher'}
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-white rounded-full px-8"
              size="lg"
            >
              See Online Store Version
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CameraViewMockup />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-3">
            Same job. Done better.
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-xl mx-auto mb-10">
            Your camera watcher checks who comes in, what they hold, where they go, who they're with. Researcher does all of that — but never takes a break.
          </p>
          <ComparisonSection />
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-3">
            Everything it watches
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-md mx-auto mb-10">
            The same things your team tracks manually — automated and backed by data.
          </p>

          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: Users, title: "Who walks in", desc: "Demographics, group size, couples, families — logged automatically for every entrance.", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: ShoppingCart, title: "What they're holding", desc: "Competitor products, baskets vs. carts, items being compared — all captured.", color: "text-purple-500", bg: "bg-purple-50" },
              { icon: MapPin, title: "Where they go", desc: "Which aisles, which sections, how long they spend, and in what order.", color: "text-emerald-500", bg: "bg-emerald-50" },
              { icon: BarChart3, title: "What it means", desc: "Researcher doesn't just collect data — it tells your team exactly what to rearrange and why.", color: "text-amber-500", bg: "bg-amber-50" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <h3 className="font-serif font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-10">
            How it works
          </h2>
          <div className="max-w-3xl mx-auto">
            {[
              { step: "1", title: "Researcher watches your cameras", desc: "Connects to your existing CCTV system. No new hardware needed. It watches every angle, every entrance, every aisle — simultaneously.", icon: Camera },
              { step: "2", title: "Logs everything automatically", desc: "Who walks in, how many people they're with, what they're carrying, which sections they visit, how long they stay, and what they pick up.", icon: ClipboardList },
              { step: "3", title: "Spots the patterns", desc: "Families with kids go to snacks first? Couples skip the home aisle? Solo shoppers leave without buying from aisle 7? Researcher finds the patterns your team can't see.", icon: BarChart3 },
              { step: "4", title: "Sends your team the playbook", desc: "Your merchandising or operations team gets a report with exactly what to move, where to put it, and the evidence behind the recommendation.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 pb-10 relative">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {item.step}
                  </div>
                  {i < 3 && <div className="w-px h-full bg-gray-200 mt-2" />}
                </div>
                <div className="pt-1.5">
                  <h3 className="font-serif font-semibold text-gray-900 text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-10">
            Why not just keep the guy?
          </h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">They work 8 hours</h3>
              <p className="text-sm text-gray-500">Researcher works 24/7/365. No breaks, no sick days, no shift changes.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">They watch one screen</h3>
              <p className="text-sm text-gray-500">Researcher watches every camera at once. Nothing is missed.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">They guess patterns</h3>
              <p className="text-sm text-gray-500">Researcher shows you the pattern with weeks of evidence to back it up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-10">
            Frequently asked questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-4">
            Ready to see what your cameras are missing?
          </h2>
          <p className="text-gray-400 mb-8">Talk to our team about deploying Researcher in your stores.</p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8"
            size="lg"
          >
            Book a Demo
          </Button>
        </div>
      </section>

      <FooterGeneral
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
