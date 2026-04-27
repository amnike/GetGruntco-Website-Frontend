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
import imgRefinery   from "@assets/stock_images/refinery_2.jpg";
import imgSteelMill  from "@assets/stock_images/steel_mill_3.jpg";
import imgControlRoom from "@assets/stock_images/control_room_1.jpg";
import imgFeatureIntake from "@assets/emailsent_1777292640733.png";
import imgFeatureClarify from "@assets/requesting_1777292699459.png";
import imgFeatureFollowUp from "@assets/response_1777292733085.png";
import imgFeatureAssemble from "@assets/fills_out_1777292773621.png";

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
  { icon: ClipboardCheck, label: "Planning",        desc: "Generates complete, approval-ready work order packages from a single intake request." },
  { icon: FileText,       label: "Document Control", desc: "Centralized visibility into every package, approval status, and revision across the organization." },
  { icon: Boxes,          label: "Inventory",        desc: "Validates material and parts availability at package build — flagging shortages before execution." },
  { icon: Wrench,         label: "Engineering & Production", desc: "Routes routine approvals automatically per policy. Engineers retain full control over exceptions and high-criticality items." },
];

const HOW_IT_WORKS = [
  { n: "01", title: "Detects new requests",            desc: "Captures incoming work order requests across email, Slack, Teams, and WhatsApp — no portal change required." },
  { n: "02", title: "Parses and validates",            desc: "Trained on industrial work order standards. Identifies missing scope, materials, routing, and reference documentation." },
  { n: "03", title: "Resolves missing information",    desc: "Engages the request originator on their existing channel to gather missing inputs — without involving your operations team." },
  { n: "04", title: "Compiles the package",            desc: "Generates the complete work order package, including supporting documentation, approvals routing, and references." },
  { n: "05", title: "Routes for approval",             desc: "Executes routine approvals per defined policy. Escalates exceptions and high-criticality items to the appropriate role." },
  { n: "06", title: "Validates inventory",             desc: "Confirms material and parts availability before package release — surfacing shortages prior to crew mobilization." },
];

export default function Pitch() {
  useSEO({
    title: "Grunt — Agentic Work Orders for Industries",
    description: "An agentic system for industrial work order operations — automating intake, validation, approval routing, and inventory checks across planning, document control, engineering, and production.",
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
            An agentic system that processes work order packages end-to-end — request, validation, approval, and inventory check — across planning, document control, engineering, and production.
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
              src={imgRefinery}
              alt="Petrochemical refinery towers and process infrastructure under blue sky"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">PURPOSE-BUILT FOR INDUSTRY</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Designed for industrial
              <span className="block text-orange-500">work order operations.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Manufacturing, energy, EPC, and MRO environments — operations where work order throughput directly determines plant output and asset uptime.
            </p>
            <p className="text-base text-gray-500 leading-relaxed">
              Grunt is trained on industrial work order standards and integrates with the systems your operations team already runs.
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
              Manual approval cycles are the
              <span className="text-orange-500"> primary source of execution delay.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              In most industrial environments, the constraint isn't the work front — it's the approval workflow upstream of it. Packages move between planning, document control, quality, engineering, and inventory through email, paper, and signatures. Crews stand by while documentation circulates.
            </p>

            <div className="space-y-4">
              {[
                { title: "Incomplete requests",   desc: "Work order requests arrive missing scope, materials, or routing — triggering rework before planning starts." },
                { title: "Approval cycle time",    desc: "Engineers and document controllers spend a meaningful share of their week on routine approvals that add review time, not technical value." },
                { title: "Execution delay",    desc: "Inventory shortages, stale data, and missing approvals surface only after a crew is mobilized — driving avoidable downtime." },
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
              src={imgSteelMill}
              alt="Steel mill blast furnace and heavy industrial pipework"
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
              Work order automation,
              <span className="block text-orange-500">end-to-end.</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Grunt operates inside your existing systems and runs the full work order workflow — from intake through approval — across every team in the chain.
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
              From intake to approved package —
              <span className="block text-orange-500">measured in seconds.</span>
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
            <span className="uppercase tracking-widest font-semibold text-gray-400">Operates across</span>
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

      {/* ══════════════════════════════════════════════════════════
           FEATURES — side-by-side product detail sections.
           Pattern: alternate text/image sides between features.
         ══════════════════════════════════════════════════════════ */}

      {/* ── Feature 01: Live intake monitoring (image RIGHT, text LEFT) ── */}
      <section className="bg-white py-20 md:py-24 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="md:order-1">
            <p className="text-[11px] text-orange-500 uppercase tracking-widest font-semibold mb-4">FEATURE 01 — INTAKE</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Continuous monitoring of your
              <span className="block text-orange-500">work order intake channels.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Grunt connects directly to the inboxes and channels your maintenance and operations teams already use. The moment a request lands — by email, Slack, Teams, or WhatsApp — Grunt detects it, parses the contents, and begins compiling the work order package.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>No new portal for your requesters to learn or adopt.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>No standard request format to enforce upstream.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Inbox monitoring runs 24/7 — across shifts, weekends, and turnarounds.</span>
              </li>
            </ul>
          </div>
          <div className="md:order-2 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100">
            <img
              src={imgFeatureIntake}
              alt="Grunt agent panel showing 'Waiting for intake' status while a maintenance work order request email arrives in the connected inbox"
              className="w-full h-auto block"
              draggable={false}
            />
          </div>
        </div>
      </section>

      {/* ── Feature 02: Clarification (image LEFT, text RIGHT) ── */}
      <section className="bg-white py-20 md:py-24 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100">
            <img
              src={imgFeatureClarify}
              alt="Grunt agent panel showing a drafted clarification question to the requester awaiting human approval before sending"
              className="w-full h-auto block"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-orange-500 uppercase tracking-widest font-semibold mb-4">FEATURE 02 — CLARIFICATION</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Closes information gaps
              <span className="block text-orange-500">without involving your team.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              When an incoming request is missing scope, sequencing, or release decisions, Grunt drafts a precise clarification question, routes it to the requester on the channel they already use, and waits for the response — keeping your planners and engineers out of the back-and-forth.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Detects missing scope, materials, routing, or release sequencing.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Drafts the clarification question — your team approves before it sends.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Auto-escalates via Teams or WhatsApp if the requester hasn't replied.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Feature 03: Requester engagement (text LEFT, phone image RIGHT) ── */}
      <section className="bg-white py-20 md:py-24 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="md:order-1">
            <p className="text-[11px] text-orange-500 uppercase tracking-widest font-semibold mb-4">FEATURE 03 — REQUESTER ENGAGEMENT</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Reaches the requester
              <span className="block text-orange-500">on the channel they actually use.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Once approved, the clarification goes out as a plain-language conversation — not a portal link, not a form. Grunt confirms its interpretation back to the requester before relaying the answer to Planning, so nothing is misread on the way through.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Sends through WhatsApp, Teams, Slack, or email — wherever the requester replies.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Conversational interaction — no forms, no logins, no new apps to install.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Confirms its interpretation back before relaying the decision downstream.</span>
              </li>
            </ul>
          </div>
          <div className="md:order-2 flex justify-center">
            <div className="rounded-[2.25rem] overflow-hidden shadow-2xl border-[10px] border-gray-900 bg-gray-900 max-w-[280px]">
              <img
                src={imgFeatureFollowUp}
                alt="WhatsApp conversation between Grunt and the maintenance shift lead clarifying whether all 18 brackets are needed at once or if the first 4 can be handed over early"
                className="w-full h-auto block"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature 04: Package assembly (image LEFT, text RIGHT) ── */}
      <section className="bg-white py-20 md:py-24 px-6 sm:px-8" style={{ borderTop: "1px solid #e5e7eb" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100">
            <img
              src={imgFeatureAssemble}
              alt="SAP Create Corrective Maintenance screen with header fields auto-populated by Grunt while a side panel checklist shows analyzing, attaching, autofilling, drafting, and sending steps completing in sequence"
              className="w-full h-auto block"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-orange-500 uppercase tracking-widest font-semibold mb-4">FEATURE 04 — PACKAGE ASSEMBLY</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Builds the complete work order
              <span className="block text-orange-500">in seconds, not hours.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Once the data is gathered, Grunt populates the ERP fields, attaches the right drawings and BOM, drafts the operations route, and assembles the full package — work that typically consumes a planner's morning, completed in seconds and ready for engineering review.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Populates ERP header fields — planner group, work center, asset, dates, priority.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Attaches the correct drawing revision, BOM, and supporting planning inputs.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Drafts the first-pass operations route — ready for engineering validation.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Impact split: image LEFT, text RIGHT ──────────────── */}
      <section className="py-20 md:py-24 px-6 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] md:aspect-auto md:h-[460px]">
            <img
              src={imgControlRoom}
              alt="Industrial plant control room with operator consoles and instrumentation panels"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-4">OPERATIONAL IMPACT</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Reduce cycle time.
              <span className="block text-orange-500">Recover engineering capacity.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Planning, document control, and engineering teams recover the hours previously absorbed by routine review. Crews receive packages that are complete, approved, and inventory-validated — reducing standby time at the work front.
            </p>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Package preparation cycle time reduced from days to seconds.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Missing-information follow-up handled by the system, not your operations team.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span>Inventory shortages identified at package build — not at the tool crib.</span>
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
                <p className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-3">DEPLOYMENT</p>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                  Integrates with your existing systems.
                </h2>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  Grunt connects via APIs and computer-use technology — deployable alongside your current ERP, CMMS, and document control platforms with no migration project. Grunt ERP is available as an integrated alternative for lighter-weight environments.
                </p>
              </div>
            </div>

            {/* ERP logo strip */}
            <div className="border-t border-gray-100 pt-8">
              <p className="text-[11px] text-gray-400 text-center uppercase tracking-widest font-semibold mb-6">
                Deployed alongside the ERPs your operations team already runs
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
            Run a walkthrough on
            <span className="block relative text-orange-500 pb-4">
              your work orders.
              {ORANGE_UNDERLINE}
            </span>
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto leading-relaxed">
            Schedule a 20-minute working session. We'll process a representative work order from your environment — intake through approval.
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
