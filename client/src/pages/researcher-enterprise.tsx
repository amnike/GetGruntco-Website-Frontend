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
            <span className="text-gray-900">Turn every shelf</span><br />
            <span className="text-gray-400 italic">into a profit driver</span>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none" draggable={false}>
              <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] text-gray-400 mx-auto">Researcher — Zone Performance</span>
              </div>
              <div className="flex">
                <div className="w-[140px] bg-gray-900 p-3 border-r border-gray-800 shrink-0 hidden sm:block">
                  <div className="flex items-center gap-1.5 mb-4">
                    <BarChart3 className="w-3.5 h-3.5 text-white" />
                    <span className="text-[10px] font-semibold text-white">Analytics</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] text-white bg-white/10 rounded px-2 py-1">Heatmap</div>
                    <div className="text-[9px] text-gray-500 px-2 py-1">Traffic</div>
                    <div className="text-[9px] text-gray-500 px-2 py-1">Dwell Time</div>
                    <div className="text-[9px] text-gray-500 px-2 py-1">Conversion</div>
                  </div>
                </div>
                <div className="flex-1 p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-gray-800">Store Heatmap</span>
                    <span className="text-[9px] text-gray-400">Last 7 days</span>
                  </div>
                  <div className="relative bg-white rounded-lg border border-gray-200 p-3 aspect-[4/3]">
                    <div className="absolute inset-3 grid grid-cols-4 grid-rows-3 gap-1">
                      <div className="rounded bg-red-400/60"></div>
                      <div className="rounded bg-red-500/70"></div>
                      <div className="rounded bg-blue-300/40"></div>
                      <div className="rounded bg-blue-200/30"></div>
                      <div className="rounded bg-red-300/50"></div>
                      <div className="rounded bg-amber-300/50"></div>
                      <div className="rounded bg-blue-400/50"></div>
                      <div className="rounded bg-blue-300/40"></div>
                      <div className="rounded bg-amber-200/40"></div>
                      <div className="rounded bg-red-400/60"></div>
                      <div className="rounded bg-blue-200/30"></div>
                      <div className="rounded bg-blue-400/50"></div>
                    </div>
                    <div className="absolute bottom-6 left-4 bg-white rounded-lg shadow-md border border-gray-100 px-2.5 py-1.5">
                      <p className="text-[8px] text-gray-400">Avg Dwell</p>
                      <p className="text-xs font-bold text-gray-900">4m 12s</p>
                    </div>
                    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md border border-gray-100 px-2.5 py-1.5">
                      <p className="text-[8px] text-gray-400">Peak Hours</p>
                      <p className="text-xs font-bold text-gray-900">11am–2pm</p>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md border border-gray-100 px-2.5 py-1.5">
                      <p className="text-[8px] text-gray-400">Dead Zone</p>
                      <p className="text-xs font-bold text-red-500">Aisle 7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-3 justify-center">
                    <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-red-400/70" /><span className="text-[8px] text-gray-500">High traffic</span></div>
                    <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-amber-300/50" /><span className="text-[8px] text-gray-500">Medium</span></div>
                    <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-blue-300/40" /><span className="text-[8px] text-gray-500">Low traffic</span></div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="inline-block text-xs font-medium uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">Zone-Level Intelligence</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 mb-4">
                See where shoppers spend time — and where they don't
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Real-time dwell-time heatmaps across every zone in your store. Identify high-traffic areas that underconvert, dead zones with untapped potential, and peak-hour bottlenecks — all without manual observation.
              </p>
              <div className="space-y-2">
                {["Dwell time per zone, per hour", "Traffic density by day and season", "Underperforming zones flagged automatically"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block text-xs font-medium uppercase tracking-widest text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-3">Shopper Journey Mapping</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 mb-4">
                Full path analysis, entrance to checkout
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Track how different customer segments move through your store. Families, couples, and solo shoppers follow different paths — Researcher maps each one and surfaces category adjacency opportunities your team can act on.
              </p>
              <div className="space-y-2">
                {["Journey flows segmented by group type", "Category adjacency patterns identified", "Cross-sell placement recommendations"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none order-1 lg:order-2" draggable={false}>
              <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] text-gray-400 mx-auto">Researcher — Journey Analysis</span>
              </div>
              <div className="p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-gray-800">Shopper Journey Flow</span>
                  <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-md px-2 py-0.5">
                    <Users className="w-3 h-3 text-gray-400" />
                    <span className="text-[9px] text-gray-600">Family</span>
                    <ArrowDown className="w-2.5 h-2.5 text-gray-400" />
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="space-y-3">
                    {[
                      { label: "Entrance", next: "Produce", pct: "100%", color: "bg-blue-500" },
                      { label: "Produce", next: "Snacks", pct: "87%", color: "bg-indigo-500" },
                      { label: "Snacks", next: "Baby", pct: "73%", color: "bg-purple-500" },
                      { label: "Baby", next: "Checkout", pct: "61%", color: "bg-violet-500" },
                      { label: "Checkout", next: "", pct: "52%", color: "bg-pink-500" },
                    ].map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`h-2 rounded-full ${step.color}`} style={{ width: step.pct }} />
                        <span className="text-[9px] text-gray-600 font-medium whitespace-nowrap w-14">{step.label}</span>
                        <span className="text-[9px] text-gray-400 ml-auto">{step.pct}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="bg-gray-50 rounded-md p-2 text-center">
                      <p className="text-[8px] text-gray-400">Conversion</p>
                      <p className="text-sm font-bold text-gray-900">30.8%</p>
                    </div>
                    <div className="bg-gray-50 rounded-md p-2 text-center">
                      <p className="text-[8px] text-gray-400">Avg Basket</p>
                      <p className="text-sm font-bold text-gray-900">$47.20</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-3 justify-center">
                  <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-blue-500" /><span className="text-[8px] text-gray-500">Family</span></div>
                  <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /><span className="text-[8px] text-gray-500">Solo</span></div>
                  <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded-sm bg-purple-500" /><span className="text-[8px] text-gray-500">Couples</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none" draggable={false}>
              <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] text-gray-400 mx-auto">Researcher — Planogram Recommendations</span>
              </div>
              <div className="p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-gray-800">Planogram Recommendation</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] text-gray-400">3 pending</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-[8px] text-gray-400 uppercase tracking-wider mb-1.5">Before</p>
                      <div className="bg-gray-50 rounded-md border border-gray-100 p-2 space-y-1">
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-amber-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-amber-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-amber-200"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-emerald-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-emerald-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-emerald-200"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-blue-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-blue-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-blue-200"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-pink-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-pink-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-pink-200"></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[8px] text-gray-400 uppercase tracking-wider mb-1.5">After</p>
                      <div className="bg-gray-50 rounded-md border border-emerald-200 p-2 space-y-1">
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-amber-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-pink-300 ring-1 ring-emerald-400"></div>
                          <div className="h-3 flex-1 rounded-sm bg-amber-300"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-emerald-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-emerald-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-emerald-200"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-blue-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-blue-300"></div>
                          <div className="h-3 flex-1 rounded-sm bg-blue-200"></div>
                        </div>
                        <div className="flex gap-1">
                          <div className="h-3 flex-1 rounded-sm bg-pink-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-amber-200"></div>
                          <div className="h-3 flex-1 rounded-sm bg-pink-200"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Brain className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-[10px] font-semibold text-emerald-700">AI Recommendation</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-900 mb-1">Move baby essentials to Aisle 4 endcap</p>
                    <p className="text-[9px] text-gray-500 mb-2">Adjacent to snacks — aligns with family path data</p>
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-[8px] text-gray-400">Confidence</p>
                        <p className="text-sm font-bold text-gray-900">94%</p>
                      </div>
                      <div>
                        <p className="text-[8px] text-gray-400">Projected Impact</p>
                        <p className="text-sm font-bold text-emerald-600">+12% basket size</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="inline-block text-xs font-medium uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-3">Actionable Output</span>
              <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 mb-4">
                Evidence-backed planogram recommendations
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Researcher doesn't just collect data. It delivers prioritized recommendations to your merchandising team — what to move, where to place it, and the projected impact on basket size and conversion, backed by weeks of behavioral evidence.
              </p>
              <div className="space-y-2">
                {["Projected impact per recommendation", "Before/after layout comparisons", "Confidence scoring based on data volume"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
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
