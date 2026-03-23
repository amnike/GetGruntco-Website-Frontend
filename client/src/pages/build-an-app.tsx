import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2, Zap, Clock, Smartphone, Globe, ShoppingCart, MessageSquare, Star } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
      {children}
    </div>
  );
}

const APP_EXAMPLES = [
  { icon: "☕", label: "Loyalty Rewards", desc: "Digital stamp card & points system", bg: "bg-orange-50", border: "border-orange-100" },
  { icon: "✂️", label: "Salon Waitlist", desc: "Join the queue by phone", bg: "bg-pink-50", border: "border-pink-100" },
  { icon: "📍", label: "Live Tracker", desc: "Real-time GPS delivery tracking", bg: "bg-emerald-50", border: "border-emerald-100" },
  { icon: "📅", label: "Booking App", desc: "Appointments + WhatsApp reminders", bg: "bg-blue-50", border: "border-blue-100" },
  { icon: "🏠", label: "Tenant Portal", desc: "Repair requests & maintenance logs", bg: "bg-violet-50", border: "border-violet-100" },
  { icon: "💳", label: "Payment Links", desc: "Send invoices & collect online", bg: "bg-amber-50", border: "border-amber-100" },
  { icon: "📦", label: "Order Tracker", desc: "Status updates sent automatically", bg: "bg-cyan-50", border: "border-cyan-100" },
  { icon: "⭐", label: "Review Collector", desc: "Auto-ask happy customers for reviews", bg: "bg-yellow-50", border: "border-yellow-100" },
  { icon: "📋", label: "Staff Rota", desc: "Schedule shifts & share instantly", bg: "bg-rose-50", border: "border-rose-100" },
];

function AppBuilderMockup() {
  const prompts = [
    "lets tenants submit repair requests",
    "books cleaning appointments with payment",
    "tracks my delivery drivers in real time",
    "sends loyalty stamps to customers",
    "manages staff shift schedules",
  ];
  const [promptIdx, setPromptIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "erasing">("typing");

  useEffect(() => {
    const target = prompts[promptIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 45);
      } else {
        timeout = setTimeout(() => setPhase("pause"), 1800);
      }
    } else if (phase === "pause") {
      timeout = setTimeout(() => setPhase("erasing"), 500);
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 22);
      } else {
        setPromptIdx((i) => (i + 1) % prompts.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, promptIdx]);

  const steps = [
    { step: "Booking calendar with time slots", done: true },
    { step: "Stripe payment integration", done: true },
    { step: "WhatsApp confirmation flow", done: true },
    { step: "Admin dashboard & reports", done: false },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex" style={{ minHeight: 380 }}>
      {/* Sidebar */}
      <div className="w-36 flex-shrink-0 border-r border-gray-100 bg-gray-50 py-4 px-3 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="w-5 h-5 rounded-full bg-orange-400 flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">G</span>
          </div>
          <span className="text-gray-800 text-[11px] font-bold">grunt</span>
        </div>
        <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">Navigation</p>
        {["Home"].map((item) => (
          <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-gray-300" />
            {item}
          </div>
        ))}
        <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-2 mb-1">Services</p>
        {["Start Your Business", "Market Research"].map((item) => (
          <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-gray-300" />
            {item}
          </div>
        ))}
        <div className="text-[10px] text-violet-700 font-semibold bg-violet-50 py-0.5 px-1.5 rounded flex items-center gap-1">
          <div className="w-2 h-2 rounded-sm bg-violet-400" />
          Build An App
        </div>
        <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-2 mb-1">My Website</p>
        {["Website Activity", "Diagnosis"].map((item) => (
          <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-gray-300" />
            {item}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 px-5 py-5 flex flex-col">
        <div className="inline-flex items-center gap-1.5 bg-violet-50 border border-violet-200 text-violet-700 text-[10px] font-medium px-3 py-1 rounded-full mb-3 self-start">
          <span>⚡</span> Launch your app in 90 mins
        </div>

        <p className="text-gray-700 text-[11px] font-medium mb-1.5">I want to build an app that</p>
        <div className="w-full border-b-2 border-violet-400 pb-1 mb-3 flex items-center gap-0.5" style={{ minHeight: 22 }}>
          <span className="text-gray-700 text-[11px]">{displayed}</span>
          <span className="inline-block w-0.5 h-3.5 bg-violet-500 animate-pulse ml-0.5" />
        </div>

        <div className="w-full bg-violet-600 text-white text-[11px] font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1 mb-4">
          Next — Add Details →
        </div>

        <div className="space-y-1.5">
          {steps.map((item) => (
            <div key={item.step} className="bg-gray-50 rounded-lg border border-gray-100 p-2.5 flex items-center gap-2.5">
              <div className={`w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center ${item.done ? "bg-emerald-500" : "bg-gray-200"}`}>
                {item.done && <span className="text-white text-[8px]">✓</span>}
              </div>
              <p className={`text-[10px] flex-1 ${item.done ? "text-gray-700" : "text-gray-400"}`}>{item.step}</p>
              {!item.done && <span className="text-[9px] text-blue-500">Building...</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. Just describe what you need in plain English — Grunt handles the rest. If you can explain it to a friend, Grunt can build it.",
  },
  {
    q: "How long does it take to build?",
    a: "Most apps are ready in under 90 minutes. Simple tools like booking forms or loyalty cards can be live in minutes.",
  },
  {
    q: "What kinds of apps can I build?",
    a: "Booking systems, loyalty programs, waitlists, tenant portals, delivery trackers, payment links, review collectors, staff schedulers — and much more.",
  },
  {
    q: "Will my app work on mobile?",
    a: "Yes. Every app built with Grunt is fully mobile-responsive. Your customers can use it on any device without downloading anything.",
  },
  {
    q: "Can customers access it without an app store?",
    a: "Yes — your app runs in the browser. No app store, no download. Share a link and customers can use it instantly.",
  },
  {
    q: "How much does it cost?",
    a: "Build An App is included in Grunt's $19.99/mo plan — along with your website, AI sales chat, market research, and more. No hidden fees.",
  },
  {
    q: "Can I connect payments?",
    a: "Yes. Grunt integrates with Stripe so your app can collect payments, deposits, or subscription fees right out of the box.",
  },
];

export default function BuildAnApp() {
  return (
    <div className="min-h-screen overflow-x-hidden" dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
              <Zap className="w-3 h-3 text-violet-400" />
              Build An App
            </div>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Design a website + app
            <span className="block text-gray-400 italic">for less than $5</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Describe what your business needs. Grunt builds the app in under 90 minutes — no code, no developers, no waiting.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base"
            >
              Build My App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}
              className="rounded-full px-8 py-3 text-base border-gray-300"
            >
              Book a Demo
            </Button>
          </div>
          <p className="text-sm text-gray-400 mt-4">No credit card required · Ready in 90 minutes</p>
        </div>
      </section>

      {/* App Builder Mockup */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">How It Works</p>
                <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
                  One sentence.<br />One app.
                </h2>
                <p className="text-gray-500 text-lg">
                  Tell Grunt what you need. It builds the logic, the design, the payments — everything. You just share the link.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { n: "1", title: "Describe your app", body: "Type what your business needs in plain English. No technical knowledge required." },
                  { n: "2", title: "AI builds it in 90 minutes", body: "Grunt sets up the screens, logic, payments, and WhatsApp flows — fully branded." },
                  { n: "3", title: "Share the link", body: "No app store. No download. Send a link and customers can use it instantly on any device." },
                ].map(({ n, title, body }) => (
                  <div key={n} className="flex gap-4">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">{n}</div>
                    <div>
                      <p className="font-medium text-gray-900 mb-0.5">{title}</p>
                      <p className="text-gray-500 text-sm">{body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Build My App
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="min-w-0 overflow-hidden">
              <AppBuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Build */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Ideas to get started</p>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
              Apps your business<br />actually needs.
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Pick one. Describe it. We'll have it ready before your next meeting.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {APP_EXAMPLES.map((app) => (
              <FadeIn key={app.label}>
                <div
                  className={`${app.bg} border ${app.border} rounded-[20px] p-5 cursor-pointer hover:scale-[1.02] transition-transform`}
                  onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                >
                  <div className="text-2xl mb-3">{app.icon}</div>
                  <p className="font-semibold text-gray-900 mb-1">{app.label}</p>
                  <p className="text-sm text-gray-500">{app.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base"
            >
              Build My App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">
              Everything included.
            </h2>
            <p className="text-gray-500 text-lg">No add-ons. No developer. No waiting.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Smartphone, title: "Mobile-ready by default", body: "Every app works perfectly on phones, tablets, and desktops — no extra work." },
              { icon: Globe, title: "No app store needed", body: "Share a link. Customers open it in their browser. Done. No downloads required." },
              { icon: ShoppingCart, title: "Built-in payments", body: "Collect payments, deposits, or subscriptions via Stripe — fully integrated." },
              { icon: MessageSquare, title: "WhatsApp notifications", body: "Automatic confirmations, reminders, and follow-ups sent via WhatsApp." },
              { icon: Clock, title: "Ready in 90 minutes", body: "Describe it once. Grunt builds the full app — screens, logic, branding — in under 90 mins." },
              { icon: Star, title: "Fully branded", body: "Your logo, your colours, your domain. It looks like you built it from scratch." },
            ].map(({ icon: Icon, title, body }) => (
              <FadeIn key={title}>
                <div className="bg-[#f8f6f1] rounded-[20px] p-6">
                  <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-500">{body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Dark pricing section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-violet-400 mb-4 tracking-wide">All-in-one plan</p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
            Website + app.<br />Under $5 to start.
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            One plan covers your website, custom app, AI sales chat, market research, and more.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-[20px] p-8 mb-10">
            <div className="flex items-end justify-center gap-3 mb-2">
              <span className="text-5xl font-bold text-white">$19.99</span>
              <span className="text-gray-400 text-lg pb-1">/mo</span>
            </div>
            <p className="text-gray-500 text-sm mb-6">Everything included. Cancel any time.</p>
            <div className="grid sm:grid-cols-2 gap-2 text-left mb-6">
              {[
                "Website + logo builder",
                "Custom app builder",
                "AI sales chat",
                "Market research",
                "WhatsApp marketing",
                "Analytics dashboard",
                "Built-in payments",
                "Unlimited updates",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Button
              onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
              className="w-full bg-white text-gray-900 hover:bg-gray-100 rounded-full py-3 text-base font-semibold"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-end justify-center gap-16 sm:gap-24">
            <div className="text-center">
              <p className="text-gray-500 text-sm mb-1">Typical dev cost</p>
              <p className="text-3xl font-bold text-red-500 line-through opacity-80">$5,000+</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">With Grunt</p>
              <p className="text-3xl font-bold text-white">$19.99/mo</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-3">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-gray-100 rounded-[16px] px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">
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

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
            Your app could be<br />live by tonight.
          </h2>
          <p className="text-gray-500 text-lg mb-8">No developers. No waiting. No excuses.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base"
            >
              Build My App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")}
              className="rounded-full px-8 py-3 text-base border-gray-300"
            >
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
