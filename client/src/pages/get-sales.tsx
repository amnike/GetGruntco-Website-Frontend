import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import {
  Phone, CheckCircle2, ArrowRight, Users, Calendar,
  TrendingUp, Zap, Globe, Smartphone, X, Clock,
} from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "We research your business",
    desc: "Tell us what you sell and who your ideal customer is. We study your market, competitors, and best prospects.",
  },
  {
    step: "02",
    title: "We do all the outreach",
    desc: "Our sales team handles cold outreach, follow-ups, and qualification — using proven scripts built around your offer.",
  },
  {
    step: "03",
    title: "You get booked calls",
    desc: "Qualified leads land directly on your calendar. You show up, pitch, and close. We don't charge a thing until call 5.",
  },
];

const WHAT_WE_HANDLE = [
  "Finding your ideal customers",
  "Cold email & LinkedIn outreach",
  "Follow-up sequences",
  "Lead qualification",
  "Calendar booking",
  "CRM tracking",
];

const FAQ_ITEMS = [
  {
    q: "What does 'free until 5 calls' mean?",
    a: "You pay absolutely nothing until we have delivered 5 qualified, booked calls to your calendar. If we don't hit that number, you owe us nothing.",
  },
  {
    q: "What counts as a qualified call?",
    a: "A qualified call is a scheduled meeting with a real decision-maker who fits your ideal customer profile — not a cold connection or an accidental booking.",
  },
  {
    q: "Do I need a website or app to work with you?",
    a: "No, but having a professional web presence helps conversion rates significantly. We'll let you know if we spot gaps that are costing you deals.",
  },
  {
    q: "What industries do you work with?",
    a: "We work across B2B and B2C — e-commerce, SaaS, professional services, restaurants, real estate, and more. If you have a product or service worth selling, we can sell it.",
  },
  {
    q: "How long until I start seeing calls?",
    a: "Most clients see their first qualified call within 7–14 days of onboarding. Outreach takes time to warm up, but we move fast.",
  },
  {
    q: "What happens after the first 5 calls?",
    a: "If you love the results, we move to a simple success-based pricing model. You only ever pay when we perform.",
  },
];

type FormState = "idle" | "submitting" | "done";

interface LeadForm {
  name: string;
  email: string;
  business: string;
  website: string;
  hasApp: string;
  whatYouSell: string;
  revenue: string;
}

const EMPTY_FORM: LeadForm = {
  name: "",
  email: "",
  business: "",
  website: "",
  hasApp: "",
  whatYouSell: "",
  revenue: "",
};

export default function GetSales() {
  useSEO({
    title: "Get Your First 5 Sales Calls Free | Grunt",
    description: "A dedicated sales person who handles outreach, qualification, and booking. You pay nothing until we deliver 5 qualified calls.",
    path: "/get-sales",
  });

  const [form, setForm]         = useState<LeadForm>(EMPTY_FORM);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors]     = useState<Partial<LeadForm>>({});

  const validate = () => {
    const e: Partial<LeadForm> = {};
    if (!form.name.trim())        e.name        = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.business.trim())    e.business    = "Required";
    if (!form.whatYouSell.trim()) e.whatYouSell = "Required";
    if (!form.revenue)            e.revenue     = "Required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setFormState("submitting");
    await new Promise(r => setTimeout(r, 900));
    setFormState("done");
  };

  const set = (k: keyof LeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
              <Zap className="w-3.5 h-3.5 text-orange-400" />
              Commission-only sales — you pay nothing upfront
            </div>
          </div>

          <h1 className="font-bold text-5xl sm:text-6xl lg:text-7xl text-gray-900 leading-[1.05] mb-6 tracking-tight">
            Your first 5 sales calls.
            <span className="block text-orange-500">Free.</span>
          </h1>

          <p className="text-xl text-gray-500 mb-10 max-w-xl mx-auto leading-relaxed">
            A dedicated sales person handles all the outreach, qualification, and booking. You only pay after we deliver 5 qualified calls to your calendar.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#apply">
              <Button className="bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-full px-8 py-3 text-base font-semibold">
                Get my free calls
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              No credit card · No contract · Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats strip ───────────────────────────────────────── */}
      <section className="py-12 px-4 sm:px-8 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { val: "5",   unit: "calls",   label: "before you pay a cent" },
              { val: "14",  unit: "days",    label: "average to first call" },
              { val: "100%", unit: "done-for-you", label: "outreach & booking" },
            ].map(s => (
              <div key={s.val}>
                <p className="font-bold text-3xl sm:text-4xl text-gray-900">
                  {s.val} <span className="text-orange-500 text-2xl sm:text-3xl">{s.unit}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-3">How it works</h2>
            <p className="text-gray-500 text-lg">We handle everything. You just show up and close.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="bg-[#f8f6f1] rounded-[20px] p-8 relative">
                <span className="text-6xl font-black text-gray-100 absolute top-5 right-6 select-none leading-none">{step.step}</span>
                <div className="relative">
                  <p className="font-bold text-gray-900 text-lg mb-2">{step.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we handle ────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
                Everything sales.<br />Off your plate.
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Most founders hate doing sales outreach. We love it. Hand us your product and ICP — we'll handle the rest while you focus on what you're actually good at.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {WHAT_WE_HANDLE.map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-600 text-xs font-bold">✓</span>
                    </div>
                    <p className="text-gray-700 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini comparison */}
            <div className="bg-[#111111] rounded-[20px] p-8 text-white">
              <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-6">Before vs. After</p>
              <div className="space-y-5">
                {[
                  { before: "Spending hours on cold outreach", after: "Calls land on your calendar" },
                  { before: "Chasing unqualified leads", after: "Only talking to decision-makers" },
                  { before: "Paying a sales rep $5k+/mo salary", after: "Pay nothing until you see results" },
                  { before: "Guessing what messaging works", after: "Proven scripts & sequences" },
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-400 text-sm">{row.before}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-200 text-sm font-medium">{row.after}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Lead capture form ─────────────────────────────────── */}
      <section id="apply" className="py-20 sm:py-28 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto">
          {formState === "done" ? (
            /* ── Booked out state ── */
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                Service currently booked out
              </div>
              <h2 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
                You're on the waitlist.
              </h2>
              <p className="text-gray-500 text-lg mb-4 leading-relaxed max-w-md mx-auto">
                We're at capacity right now and can't take on new clients immediately. We've added you to the priority waitlist — we'll reach out the moment a spot opens.
              </p>
              <p className="text-sm text-gray-400">
                We typically notify waitlisted clients within 3–5 business days.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h2 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-3">
                  Apply for free calls
                </h2>
                <p className="text-gray-500 text-lg">
                  Tell us about your business. We'll review and reach out within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Jane Smith"
                      className={`w-full px-4 py-3 border rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.name ? "border-red-400" : "border-gray-200"}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Work email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="jane@company.com"
                      className={`w-full px-4 py-3 border rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.email ? "border-red-400" : "border-gray-200"}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Business name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Business name</label>
                  <input
                    type="text"
                    value={form.business}
                    onChange={set("business")}
                    placeholder="Acme Corp"
                    className={`w-full px-4 py-3 border rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.business ? "border-red-400" : "border-gray-200"}`}
                  />
                  {errors.business && <p className="text-red-500 text-xs mt-1">{errors.business}</p>}
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Website <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={form.website}
                      onChange={set("website")}
                      placeholder="https://yoursite.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition"
                    />
                  </div>
                </div>

                {/* Do you have an app */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Do you have a mobile app?</label>
                  <div className="flex gap-3">
                    {["Yes", "No", "In progress"].map(opt => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setForm(f => ({ ...f, hasApp: opt }))}
                        className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition ${form.hasApp === opt ? "border-orange-400 bg-orange-50 text-orange-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                      >
                        <Smartphone className="w-3.5 h-3.5 inline mr-1.5 opacity-60" />{opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* What you sell */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">What do you sell?</label>
                  <textarea
                    rows={2}
                    value={form.whatYouSell}
                    onChange={set("whatYouSell")}
                    placeholder="e.g. SaaS project management tool for construction teams"
                    className={`w-full px-4 py-3 border rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition resize-none ${errors.whatYouSell ? "border-red-400" : "border-gray-200"}`}
                  />
                  {errors.whatYouSell && <p className="text-red-500 text-xs mt-1">{errors.whatYouSell}</p>}
                </div>

                {/* Revenue */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current monthly revenue</label>
                  <select
                    value={form.revenue}
                    onChange={set("revenue")}
                    className={`w-full px-4 py-3 border rounded-xl text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-orange-400 transition ${errors.revenue ? "border-red-400" : "border-gray-200"}`}
                  >
                    <option value="" disabled>Select range</option>
                    <option value="pre">Pre-revenue</option>
                    <option value="under10k">Under $10,000/mo</option>
                    <option value="10-50k">$10,000 – $50,000/mo</option>
                    <option value="50-100k">$50,000 – $100,000/mo</option>
                    <option value="100k+">$100,000+/mo</option>
                  </select>
                  {errors.revenue && <p className="text-red-500 text-xs mt-1">{errors.revenue}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-xl py-4 text-base font-semibold h-auto"
                >
                  {formState === "submitting" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Apply for free calls
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>

                <p className="text-center text-xs text-gray-400 pt-1">
                  No credit card required. We review every application within 24 hours.
                </p>
              </form>
            </>
          )}
        </div>
      </section>

      {/* ── Dark pricing strip ────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-orange-400 mb-4 tracking-wide">Simple pricing</p>
          <h2 className="font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
            Pay only when we perform.
          </h2>
          <p className="text-gray-400 text-lg mb-10">No retainer. No salary. No risk.</p>

          <div className="bg-white/5 border border-white/10 rounded-[20px] overflow-hidden mb-8">
            <div className="grid grid-cols-3 border-b border-white/10">
              <div className="py-4 px-5" />
              <div className="py-4 px-5 text-center border-x border-white/10">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">In-house sales rep</p>
              </div>
              <div className="py-4 px-5 text-center bg-white/5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Our service</p>
              </div>
            </div>
            {[
              { label: "Cost",            rep: "$5,000+/mo salary",     us: "Free until 5 calls" },
              { label: "Time to hire",    rep: "4–8 weeks",             us: "Start this week" },
              { label: "Risk",            rep: "High — fixed cost",     us: "Zero — pay on results" },
              { label: "Outreach volume", rep: "Limited bandwidth",     us: "High-volume, consistent" },
              { label: "Management",      rep: "You manage them",       us: "Fully done-for-you" },
            ].map(({ label, rep, us }, i) => (
              <div key={label} className={`grid grid-cols-3 ${i < 4 ? "border-b border-white/10" : ""}`}>
                <div className="py-4 px-5"><p className="text-gray-400 text-sm">{label}</p></div>
                <div className="py-4 px-5 text-center border-x border-white/10"><p className="text-red-400 text-sm font-medium">{rep}</p></div>
                <div className="py-4 px-5 text-center bg-white/5"><p className="text-emerald-400 text-sm font-semibold">{us}</p></div>
              </div>
            ))}
          </div>

          <a href="#apply">
            <Button className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-10 py-3 text-base font-semibold">
              Get my free calls
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bold text-3xl text-gray-900 mb-8 text-center">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-gray-100 rounded-[16px] px-6 overflow-hidden"
              >
                <AccordionTrigger className="font-medium text-gray-900 py-5 hover:no-underline text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Stop chasing leads.<br />Start closing deals.
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Free until 5 calls delivered. No contract. No risk.
          </p>
          <a href="#apply">
            <Button className="bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-full px-10 py-3 text-base font-semibold">
              Apply now — it's free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
