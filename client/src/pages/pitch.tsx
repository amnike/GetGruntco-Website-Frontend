import { useSEO } from "@/hooks/use-seo";
import { NavbarPitch } from "@/components/navbar-pitch";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Clock, DollarSign, TrendingUp, Mail, Phone, Globe, Cpu, ClipboardCheck, Boxes, Wrench, MessageSquare, FileText, ShieldCheck } from "lucide-react";

const ORANGE_UNDERLINE = (
  <svg
    aria-hidden="true"
    className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[220px] md:w-[340px] lg:w-[420px]"
    viewBox="0 0 440 18"
    fill="none"
    preserveAspectRatio="none"
  >
    <path
      d="M4 10 C30 5, 60 13, 90 8 C120 3, 150 12, 180 7 C210 2, 240 11, 270 7 C300 3, 330 12, 360 8 C390 4, 420 11, 436 8"
      stroke="#f97316"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 13 C35 10, 65 15, 95 11 C125 7, 155 14, 185 10 C215 6, 245 14, 275 10 C305 6, 335 14, 365 10 C395 6, 425 13, 436 11"
      stroke="#f97316"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.35"
    />
  </svg>
);

const STAKEHOLDERS = [
  { icon: ClipboardCheck, label: "Planning Teams", desc: "Builds work order packages from a single request — in seconds." },
  { icon: FileText,       label: "Document Control", desc: "Bird's-eye view of every package, every approval, every status." },
  { icon: Boxes,          label: "Inventory",        desc: "Auto-checks stock the moment a package is built. Flags shortages early." },
  { icon: Wrench,         label: "Engineering & Production", desc: "Routine approvals automated. Engineers focus on work that matters." },
];

const HOW_IT_WORKS = [
  { n: "01", title: "Listens for new work order requests",    desc: "Detects requests across email, Slack, Teams, and WhatsApp the moment they arrive." },
  { n: "02", title: "Reads and understands each request",     desc: "Trained on hundreds of real work orders — knows exactly what to look for." },
  { n: "03", title: "Requests missing information instantly", desc: "Reaches out on the team's preferred channel — no chasing, no delays." },
  { n: "04", title: "Builds the full package in seconds",     desc: "Accurately compiles approvals, signatures, and supporting docs end-to-end." },
  { n: "05", title: "Routes to engineering for approval",     desc: "Routine approvals can be fully automated. Exceptions go to the right person." },
  { n: "06", title: "Checks inventory and flags shortages",   desc: "Alerts the team of missing stock before execution starts — not after." },
];

const FUNDING_USE = [
  "Sales efforts in Saudi Arabia",
  "Training & onboarding for new partners",
  "Building new products to upsell",
  "Customer support & enhancements",
];

export default function Pitch() {
  useSEO({
    title: "Grunt — Agentic Work Orders for Industries",
    description: "Streamlining productivity and boosting profitability for industries. Grunt's agentic co-worker manages work orders end-to-end — saving teams 60+ hours per week.",
    path: "/",
  });

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <NavbarPitch />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">LIVE</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-500">4 manufacturing leaders · $260K in active contracts</span>
            </div>
          </div>

          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-8">
            Agentic Work Orders
            <span className="block relative text-orange-500 pb-4">
              For Industries
              {ORANGE_UNDERLINE}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Streamlining productivity and boosting profitability for the industries that build the world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
            <Button
              size="lg"
              onClick={() => window.location.href = "mailto:nick@getgrunt.co"}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              data-track="pitch-talk-cta"
            >
              Let's Talk
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-500">or call <span className="font-semibold text-gray-900">+1 416 904 7796</span></span>
          </div>

          {/* Stat strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { stat: "$70B", label: "lost annually to manual processes" },
              { stat: "60hrs", label: "saved per team per week" },
              { stat: "$10M", label: "annual recovery for partners" },
              { stat: "$25B", label: "deployed yearly to replace legacy software" },
            ].map((s, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl px-4 py-5">
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{s.stat}</div>
                <div className="text-[11px] uppercase tracking-wider text-gray-500 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Problem ───────────────────────────────────────── */}
      <section className="bg-white py-20 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">THE PROBLEM</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Most manufacturing delays start in the
            <span className="text-orange-500"> work order workflow.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Execution teams wait days for paper-based packages, signatures, and stamps from document control, quality, engineering, inventory, and production — before work can even start.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
            <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">50+</div>
            <p className="text-sm md:text-base text-gray-600">
              Even a small factory processes <span className="font-semibold text-gray-900">50+ work order packages every single day</span> — each requiring multiple manual approvals.
            </p>
          </div>
        </div>
      </section>

      {/* ── The Solution ──────────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">THE SOLUTION</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              An agentic co-worker that
              <span className="block text-orange-500">gets it done.</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Grunt manages and approves work orders end-to-end — replacing the manual handoffs across every team involved.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STAKEHOLDERS.map(({ icon: Icon, label, desc }, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{label}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-5 py-2.5 shadow-sm">
              <Cpu className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-700">Runs on any device, in the cloud — alongside existing systems via APIs and computer-use.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────── */}
      <section className="bg-white py-20 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">HOW IT WORKS</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              From request to approved package
              <span className="block text-orange-500">in seconds.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map(({ n, title, desc }) => (
              <div key={n} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-orange-300 transition-colors">
                <div className="text-xs font-bold text-orange-500 mb-3">{n}</div>
                <h3 className="font-bold text-gray-900 mb-2 leading-snug">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500">
            <span className="uppercase tracking-widest font-semibold text-gray-400">Listens across</span>
            <span className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
              <Mail className="w-3.5 h-3.5" /> Email
            </span>
            <span className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Slack
            </span>
            <span className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Teams
            </span>
            <span className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
            </span>
          </div>
        </div>
      </section>

      {/* ── Traction & Impact ─────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">WHERE WE ARE</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Live, deployed, and
              <span className="text-orange-500"> generating real results.</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Pilot projects underway with 4 Canadian manufacturing leaders — multi-year contracts worth over <span className="font-semibold text-gray-900">$260,000</span> at full rollout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            <div className="bg-gray-900 text-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-300" />
                </div>
                <p className="text-xs uppercase tracking-widest text-white/60 font-semibold">Time Saved</p>
              </div>
              <div className="text-5xl font-bold mb-2">60 hrs<span className="text-2xl text-white/60">/week</span></div>
              <p className="text-sm text-white/70 leading-relaxed">
                Industrial teams using Grunt save 60 hours per week on average — eliminated from manual approvals and chasing.
              </p>
            </div>
            <div className="bg-emerald-500 text-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs uppercase tracking-widest text-white/80 font-semibold">Annual Earnings Recovered</p>
              </div>
              <div className="text-5xl font-bold mb-2">$10M<span className="text-2xl text-white/70">/yr</span></div>
              <p className="text-sm text-white/90 leading-relaxed">
                Partners expect to recover $10 million annually through faster execution and improved planning accuracy.
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-orange-50 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-orange-500" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">MARKET SIZE</p>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                We're not building a flashy consumer app. We're building for an industry that already deploys
                <span className="font-bold text-gray-900"> $25 billion annually </span>
                to replace outdated software. <span className="text-orange-500 font-semibold">This is our wedge into it.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Ask ───────────────────────────────────────────── */}
      <section className="bg-white py-20 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">OUR REQUEST</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Seeking
              <span className="text-orange-500"> $200K seed </span>
              to expand into Saudi Arabia.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Our product is built and ready. We're targeting <span className="font-semibold text-gray-900">10 mid-sized industrial companies in Saudi Arabia by the end of 2026</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10 max-w-2xl mx-auto">
            {FUNDING_USE.map((item, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center max-w-2xl mx-auto">
            <ShieldCheck className="w-6 h-6 text-amber-600 mx-auto mb-2" />
            <p className="text-sm md:text-base text-gray-800 leading-relaxed">
              <span className="font-semibold">More importantly</span> — we're looking for partners with access to industries.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            We'd love to
            <span className="block relative text-orange-500 pb-4">
              talk.
              {ORANGE_UNDERLINE}
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto">
            <a href="tel:+14169047796" className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-orange-300 transition-colors group">
              <Phone className="w-5 h-5 text-orange-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Call</p>
              <p className="text-sm font-semibold text-gray-900">+1 416 904 7796</p>
            </a>
            <a href="mailto:nick@getgrunt.co" className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-orange-300 transition-colors group">
              <Mail className="w-5 h-5 text-orange-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Email</p>
              <p className="text-sm font-semibold text-gray-900">nick@getgrunt.co</p>
            </a>
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <Globe className="w-5 h-5 text-orange-500 mx-auto mb-2" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Web</p>
              <p className="text-sm font-semibold text-gray-900">getgrunt.co</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-gray-200 py-8 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Grunt. All rights reserved.</p>
          <p>Agentic Work Orders for Industries</p>
        </div>
      </footer>
    </div>
  );
}
