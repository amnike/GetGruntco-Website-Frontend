import { useSEO } from "@/hooks/use-seo";
import { NavbarPitch } from "@/components/navbar-pitch";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, Globe, Cpu, ClipboardCheck, Boxes, Wrench, MessageSquare, FileText } from "lucide-react";
import demoVideo from "@assets/WhatsApp_Video_2026-04-22_at_3.28.31_PM_1777251520621.mp4";
import logoSap    from "@assets/image_1777252235903.png";
import logoOdoo   from "@assets/image_1777252292012.png";
import logoOracle from "@assets/image_1777252303648.png";
import logoSage   from "@assets/image_1777252323960.png";
import logoEpicor from "@assets/image_1777252348931.png";
import imgWelder       from "@assets/stock_images/welder_sparks_1.jpg";
import imgFactoryFloor from "@assets/stock_images/factory_floor_1.jpg";
import imgEngineer     from "@assets/stock_images/engineer_tablet.jpg";
import imgWarehouse    from "@assets/stock_images/warehouse_inventory.jpg";

const ERP_LOGOS = [
  { src: logoSap,    name: "SAP" },
  { src: logoOracle, name: "Oracle" },
  { src: logoOdoo,   name: "Odoo" },
  { src: logoSage,   name: "Sage" },
  { src: logoEpicor, name: "Epicor" },
];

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
  { icon: ClipboardCheck, label: "Planning",        desc: "Builds the work order package from a single request — in seconds, not days." },
  { icon: FileText,       label: "Document Control", desc: "Bird's-eye view of every package, every approval, every status — in one place." },
  { icon: Boxes,          label: "Inventory",        desc: "Checks stock the moment a package is built. Flags shortages before execution starts." },
  { icon: Wrench,         label: "Engineering & Production", desc: "Routine approvals run on autopilot. Engineers stop stamping and get back to engineering." },
];

const HOW_IT_WORKS = [
  { n: "01", title: "Listens for new requests",         desc: "Picks up work order requests the moment they land in email, Slack, Teams, or WhatsApp." },
  { n: "02", title: "Reads and understands them",       desc: "Trained on real industrial work orders — knows exactly what a complete package looks like." },
  { n: "03", title: "Asks for what's missing",          desc: "Reaches out to the right person on the channel they already use. No chasing, no follow-ups from your team." },
  { n: "04", title: "Builds the full package",          desc: "Compiles approvals, signatures, and supporting docs end-to-end. Accurate. In seconds." },
  { n: "05", title: "Routes to the right approver",     desc: "Routine approvals can run automatically. Exceptions go straight to the person who needs to see them." },
  { n: "06", title: "Checks inventory before execution", desc: "Verifies stock the moment the package is ready. Your team finds out about shortages before the floor does." },
];

export default function Pitch() {
  useSEO({
    title: "Grunt — Agentic Work Orders for Industries",
    description: "An agentic co-worker that manages work orders end-to-end — so your planning, document control, inventory, and engineering teams stop waiting on paper and get back to building.",
    path: "/",
  });

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <NavbarPitch />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-0 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">For Industrial Operations</span>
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
            An AI co-worker that handles work order packages from request to approval — so your planning, engineering, and inventory teams stop waiting on paper and get back to building.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
            <Button
              size="lg"
              onClick={() => window.location.href = "mailto:nick@getgrunt.co"}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              data-track="pitch-talk-cta"
            >
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-500">or call <span className="font-semibold text-gray-900">+1 416 904 7796</span></span>
          </div>
        </div>

        {/* Demo video — software window mockup rising from bottom */}
        <div className="max-w-4xl mx-auto relative" style={{ height: '500px' }}>
          <div className="rounded-t-2xl shadow-[0_8px_60px_rgba(0,0,0,0.15)] border border-gray-200 bg-white overflow-hidden">
            {/* Window chrome */}
            <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-100 bg-white">
              <div className="flex gap-1.5 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-gray-100 rounded-md px-3 py-1 text-[11px] text-gray-500 font-medium max-w-xs truncate">
                  app.getgrunt.co — Work Order Co-Worker
                </div>
              </div>
              <span className="w-12 flex-shrink-0" />
            </div>
            {/* Video */}
            <div className="bg-black" style={{ height: 440 }}>
              <video
                src={demoVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
            style={{ background: "linear-gradient(to top, #f8f6f1 10%, transparent)" }}
          />
        </div>
      </section>

      {/* ── Industrial intro split: image LEFT, text RIGHT ───── */}
      <section className="bg-white py-20 md:py-24 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] md:aspect-auto md:h-[440px]">
            <img
              src={imgWelder}
              alt="Welder working on a metal fabrication with sparks flying"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">For the world that builds the world</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Built for the people who
              <span className="block text-orange-500">actually make things.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Manufacturing. Energy. Heavy industry. The teams who keep the world running shouldn't be stuck shuffling paperwork between desks.
            </p>
            <p className="text-base text-gray-500 leading-relaxed">
              Grunt is purpose-built for industrial operations — trained on real work orders, designed to live inside the tools your teams already use.
            </p>
          </div>
        </div>
      </section>

      {/* ── The Problem: image RIGHT, text LEFT ───────────────── */}
      <section className="py-20 md:py-24 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="md:order-1">
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">THE PROBLEM</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Your floor is waiting on a
              <span className="text-orange-500"> piece of paper.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every day, execution teams sit idle waiting for stamps, signatures, and approvals to move between document control, quality, engineering, inventory, and production — before a single tool gets picked up.
            </p>

            <div className="space-y-4">
              {[
                { title: "Requests pile up",   desc: "Work order requests sit in inboxes and chat threads — incomplete, unread, untouched." },
                { title: "Approvals stall",    desc: "Engineers and document controllers spend their day stamping packages instead of doing real work." },
                { title: "Execution slips",    desc: "By the time the package is ready, the inventory is missing, the team is on another job, and the day is gone." },
              ].map((p, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 rounded-full bg-orange-500" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:order-2 rounded-3xl overflow-hidden shadow-xl aspect-[4/3] md:aspect-auto md:h-[480px]">
            <img
              src={imgFactoryFloor}
              alt="Manufacturing factory floor with production line machinery"
              className="w-full h-full object-cover"
              draggable={false}
            />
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
              Grunt sits inside your existing tools and runs work orders end-to-end — so every team gets time back for the work they were actually hired to do.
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

      {/* ── Impact split: image LEFT, text RIGHT ──────────────── */}
      <section className="py-20 md:py-24 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] md:aspect-auto md:h-[460px]">
            <img
              src={imgEngineer}
              alt="Industrial engineer holding a tablet inspecting equipment on the plant floor"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">What changes for your team</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Engineers stop stamping.
              <span className="block text-orange-500">Crews stop waiting.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Your planners, document controllers, and engineers get back the hours they used to lose to admin. Crews show up to packages that are already approved, with inventory already confirmed.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Packages built and routed in seconds, not days.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Missing info chased automatically — without your team lifting a finger.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Inventory shortages caught before they become floor delays.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Works With What You Already Have ──────────────────── */}
      <section className="py-20 px-6 sm:px-8 bg-white" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center">
                <Cpu className="w-8 h-8 text-orange-500" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-3">Built for the way you already work</p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                  Works with your existing systems.
                </h2>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  Grunt connects through APIs and computer-use technology — no rip-and-replace, no migration project. Or use Grunt ERP for a more affordable end-to-end solution.
                </p>
              </div>
            </div>

            {/* ERP logo strip */}
            <div className="border-t border-gray-100 pt-8">
              <p className="text-[11px] text-gray-400 text-center uppercase tracking-widest font-semibold mb-6">
                Plays nicely with the ERPs your team already uses
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
                {ERP_LOGOS.map(({ src, name }) => (
                  <img
                    key={name}
                    src={src}
                    alt={name}
                    className="h-7 md:h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-8 bg-white" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            See it run on
            <span className="block relative text-orange-500 pb-4">
              your work orders.
              {ORANGE_UNDERLINE}
            </span>
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto leading-relaxed">
            Book a 20-minute walkthrough. We'll show you Grunt running on a real package — start to finish.
          </p>

          <div className="flex justify-center mb-12">
            <Button
              size="lg"
              onClick={() => window.location.href = "mailto:nick@getgrunt.co"}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <a href="tel:+14169047796" className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:border-orange-300 transition-colors group">
              <Phone className="w-5 h-5 text-orange-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Call</p>
              <p className="text-sm font-semibold text-gray-900">+1 416 904 7796</p>
            </a>
            <a href="mailto:nick@getgrunt.co" className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:border-orange-300 transition-colors group">
              <Mail className="w-5 h-5 text-orange-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Email</p>
              <p className="text-sm font-semibold text-gray-900">nick@getgrunt.co</p>
            </a>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
              <Globe className="w-5 h-5 text-orange-500 mx-auto mb-2" />
              <p className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold mb-1">Web</p>
              <p className="text-sm font-semibold text-gray-900">getgrunt.co</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#f8f6f1] border-t border-gray-200 py-8 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Grunt. All rights reserved.</p>
          <p>Agentic Work Orders for Industries</p>
        </div>
      </footer>
    </div>
  );
}
