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
              Group: 2 · Dwell: 3m12s
            </div>
          </div>

          <div className="absolute top-[20%] right-[12%] w-[20%] h-[50%] border-2 border-blue-400 rounded-md">
            <div className="absolute -top-5 right-0 bg-blue-500 text-white text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap">
              Family · Path: Snacks → Baby
            </div>
          </div>

          <div className="absolute bottom-[15%] left-[40%] w-[18%] h-[45%] border-2 border-amber-400 rounded-md">
            <div className="absolute -bottom-5 left-0 bg-amber-500 text-white text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap">
              Solo · Product comparison
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-900 rounded-xl p-3 sm:p-4 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] text-emerald-400 font-medium">Category Adjacency Signal</span>
          </div>
          <p className="text-[11px] sm:text-xs text-gray-400">73% of family groups (parent + child) route through snacks before baby essentials. Recommend relocating top baby SKUs to adjacent endcap — projected +8–12% basket size lift.</p>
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
              <h3 className="font-serif font-semibold text-gray-900">Manual Process</h3>
              <p className="text-sm text-gray-400">Staff monitoring camera feeds</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              "Single-feed monitoring per operator",
              "Unstructured, manual note-taking",
              "Gaps between shift changes",
              "Weekly or monthly reporting cycles",
              "Subjective interpretation of behavior",
              "No individual journey tracking",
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
              <p className="text-sm text-gray-400">Automated analysis across all feeds</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              "Simultaneous multi-feed analysis",
              "Structured data capture in real-time",
              "Pattern recognition across weeks and months",
              "Automated reporting to ops and merchandising",
              "Evidence-backed planogram recommendations",
              "Full shopper journey mapping, entrance to exit",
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
    q: "What infrastructure is required?",
    a: "Researcher integrates with any IP-based camera system. No new hardware, no additional installations. If your store has CCTV, it's compatible."
  },
  {
    q: "Is video footage stored or retained?",
    a: "No. Researcher processes feeds in real-time to extract structured behavioral data. No footage is stored or retained — only anonymized, aggregated insights."
  },
  {
    q: "How does this differ from foot traffic counters?",
    a: "Traffic counters measure volume. Researcher captures behavior — path sequencing, dwell time by zone, product interaction, group composition, and category adjacency patterns. The output isn't a count, it's a merchandising recommendation with evidence."
  },
  {
    q: "What's the time to first actionable insight?",
    a: "Data capture begins immediately on deployment. Within the first week, you'll have sufficient volume for initial pattern recognition. By week two, your team receives prioritized recommendations."
  },
  {
    q: "Does it scale across multiple locations?",
    a: "Yes. Researcher is designed for multi-location deployment. Each store feeds into a centralized dashboard, allowing your team to compare behavior patterns and performance across your entire portfolio."
  },
  {
    q: "What teams typically use the output?",
    a: "Merchandising, category management, and store operations are the primary consumers. Researcher's output is structured for planogram optimization, promotional placement, and layout decisions."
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
            <span className="text-gray-900">In-store behavior intelligence</span><br />
            <span className="text-gray-400 italic">without the headcount</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
            Continuous shopper behavior analysis across every camera feed — delivering planogram recommendations, dwell-time insights, and conversion data directly to your merchandising team.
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
            Manual observation vs. continuous intelligence
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-xl mx-auto mb-10">
            Your team already tracks shopper behavior through camera feeds. Researcher automates the entire process — with higher accuracy, zero gaps in coverage, and structured output your ops team can act on.
          </p>
          <ComparisonSection />
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-3">
            Data points captured
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-md mx-auto mb-10">
            Every metric your team currently tracks manually — structured, continuous, and ready for action.
          </p>

          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: Users, title: "Traffic composition", desc: "Group size, demographics, party type (solo, couple, family) — logged per entrance, per hour, per day.", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: ShoppingCart, title: "Product interaction", desc: "Items picked up, compared, returned to shelf. Basket vs. cart selection. Competitor brand handling.", color: "text-purple-500", bg: "bg-purple-50" },
              { icon: MapPin, title: "Path & dwell analysis", desc: "Section-by-section journey mapping. Dwell time per zone. Aisle sequence and repeat visits.", color: "text-emerald-500", bg: "bg-emerald-50" },
              { icon: BarChart3, title: "Actionable output", desc: "Structured recommendations for planogram changes, category adjacency, and promotional placement — with supporting evidence.", color: "text-amber-500", bg: "bg-amber-50" },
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
            Implementation
          </h2>
          <div className="max-w-3xl mx-auto">
            {[
              { step: "1", title: "Connect to existing infrastructure", desc: "Integrates with your current IP camera system. No additional hardware, no new installations. Researcher processes feeds from every camera simultaneously.", icon: Camera },
              { step: "2", title: "Continuous data capture", desc: "Shopper traffic composition, product interactions, path sequencing, dwell times, and zone-level conversion — logged automatically across every operating hour.", icon: ClipboardList },
              { step: "3", title: "Pattern detection & analysis", desc: "Cross-references behavior data across days, weeks, and seasons. Surfaces category adjacency opportunities, underperforming zones, and high-intent traffic patterns.", icon: BarChart3 },
              { step: "4", title: "Structured reporting to your team", desc: "Merchandising and operations receive prioritized recommendations with evidence — what to move, where to place it, and the projected impact on basket size and conversion.", icon: Zap },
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
            The cost of manual observation
          </h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">Limited coverage</h3>
              <p className="text-sm text-gray-500">Single-shift operators cover 8 hours. Researcher runs 24/7/365 with no coverage gaps.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">Single-feed bottleneck</h3>
              <p className="text-sm text-gray-500">One operator monitors one feed at a time. Researcher analyzes every camera simultaneously.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-serif font-semibold text-gray-900 mb-1">Anecdotal vs. evidence</h3>
              <p className="text-sm text-gray-500">Manual observations are subjective. Researcher delivers data-backed insights across weeks of continuous analysis.</p>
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
            Turn your camera infrastructure into a merchandising advantage.
          </h2>
          <p className="text-gray-400 mb-8">Schedule a walkthrough with our enterprise team.</p>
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
