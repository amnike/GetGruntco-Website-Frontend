import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Camera, Eye, ClipboardList, BarChart3, Users, ShoppingCart, ArrowRight, Zap, Clock, Brain, CheckCircle2, Store, Baby, Heart, MapPin } from "lucide-react";

function CameraViewMockup() {
  return (
    <div className="bg-gray-950 rounded-2xl border border-gray-800 p-4 max-w-2xl mx-auto select-none pointer-events-none" draggable={false}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-[11px] text-gray-500 font-mono">LIVE — Aisle 3 · Skincare</span>
        <span className="text-[11px] text-gray-600 ml-auto font-mono">14:32:07</span>
      </div>
      <div className="bg-gray-900 rounded-xl p-6 relative">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] text-gray-400">Couple, 30s</span>
            </div>
            <p className="text-[10px] text-gray-500">Browsing moisturizers</p>
            <p className="text-[10px] text-amber-400 mt-1">Hesitating 2+ min</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Baby className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-[10px] text-gray-400">Parent + toddler</span>
            </div>
            <p className="text-[10px] text-gray-500">Went to snacks first</p>
            <p className="text-[10px] text-emerald-400 mt-1">Now in baby aisle</p>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingCart className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] text-gray-400">Solo shopper</span>
            </div>
            <p className="text-[10px] text-gray-500">Holding competitor brand</p>
            <p className="text-[10px] text-red-400 mt-1">Comparing prices</p>
          </div>
        </div>
        <div className="mt-4 bg-gray-800/30 rounded-lg p-3 border border-dashed border-gray-700">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] text-emerald-400 font-medium">Researcher Insight</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Parents with kids go to snacks before baby aisle 73% of the time. Moving baby essentials closer to snacks could increase basket size.</p>
        </div>
      </div>
    </div>
  );
}

function ComparisonSection() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center">
              <Eye className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Today</h3>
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
              <h3 className="font-semibold text-white">With Researcher</h3>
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

function WhatItTracksSection() {
  const items = [
    {
      icon: Users,
      title: "Who walks in",
      desc: "Demographics, group size, couples, families — logged automatically for every entrance.",
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      icon: ShoppingCart,
      title: "What they're holding",
      desc: "Competitor products, baskets vs. carts, items being compared — all captured.",
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      icon: MapPin,
      title: "Where they go",
      desc: "Which aisles, which sections, how long they spend, and in what order.",
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
    {
      icon: BarChart3,
      title: "What it means",
      desc: "Researcher doesn't just collect data — it tells your team exactly what to rearrange and why.",
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {items.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
              <item.icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResearcherEnterprise() {
  return (
    <div className="min-h-screen bg-white font-serif">
      <Navbar />

      <section className="pt-32 pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-6">
            <Store className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-700">Enterprise · Physical Stores</span>
            <span className="text-[9px] font-semibold bg-amber-200 text-amber-800 px-1.5 py-0.5 rounded-full leading-none">Coming Soon</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
            Replace the guy
            <br />
            <span className="text-gray-400">watching the cameras</span>
          </h1>

          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed">
            Right now, someone sits in your back office watching cameras and taking notes. Researcher does the same thing — but watches every camera, 24/7, and sends your team actionable data with evidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              size="lg"
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-base rounded-xl"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={() => window.location.href = '/researcher'}
              size="lg"
              variant="outline"
              className="border-gray-200 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-6 text-base rounded-xl"
            >
              See Online Store Version
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <CameraViewMockup />
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Same job. Done better.
          </h2>
          <p className="text-gray-500 text-lg">
            Your camera watcher checks who comes in, what they hold, where they go, who they're with. Researcher does all of that — but never takes a break.
          </p>
        </div>
        <ComparisonSection />
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Everything it watches
          </h2>
          <p className="text-gray-500 text-lg">
            The same things your team tracks manually — automated and backed by data.
          </p>
        </div>
        <WhatItTracksSection />
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            How it works
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-0">
            {[
              {
                step: "1",
                title: "Researcher watches your cameras",
                desc: "Connects to your existing CCTV system. No new hardware needed. It watches every angle, every entrance, every aisle — simultaneously.",
                icon: Camera,
              },
              {
                step: "2",
                title: "Logs everything automatically",
                desc: "Who walks in, how many people they're with, what they're carrying, which sections they visit, how long they stay, and what they pick up.",
                icon: ClipboardList,
              },
              {
                step: "3",
                title: "Spots the patterns",
                desc: "Families with kids go to snacks first? Couples skip the home aisle? Solo shoppers leave without buying from aisle 7? Researcher finds the patterns your team can't see.",
                icon: BarChart3,
              },
              {
                step: "4",
                title: "Sends your team the playbook",
                desc: "Your merchandising or operations team gets a report with exactly what to move, where to put it, and the evidence behind the recommendation.",
                icon: Zap,
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 pb-10 relative">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {item.step}
                  </div>
                  {i < 3 && <div className="w-px h-full bg-gray-200 mt-2" />}
                </div>
                <div className="pt-1.5">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Why not just keep the guy?
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">They work 8 hours</h3>
              <p className="text-sm text-gray-500">Researcher works 24/7/365. No breaks, no sick days, no shift changes.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">They watch one screen</h3>
              <p className="text-sm text-gray-500">Researcher watches every camera at once. Nothing is missed.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">They guess patterns</h3>
              <p className="text-sm text-gray-500">Researcher shows you the pattern with weeks of evidence to back it up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Ready to see what your cameras are missing?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Talk to our team about deploying Researcher in your stores.
          </p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            size="lg"
            className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-8 py-6 text-base rounded-xl"
          >
            Book a Demo
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
