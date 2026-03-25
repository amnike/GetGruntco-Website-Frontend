import websiteScreenshot from "@assets/CleanShot_2026-03-25_at_10.53.07@2x_1774428819341.png";
import wonderLogo from "@assets/image_1774428986990.png";
import { useSEO } from "@/hooks/use-seo";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Globe, Palette, Sparkles, Clock, X, Download, Users, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
      {children}
    </div>
  );
}

function TalkToHumanModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formStep, setFormStep] = useState(1); // mobile sub-steps: 1 = name/email, 2 = biz/website/goal
  const [form, setForm] = useState({ name: "", email: "", business: "", hasWebsite: "", goal: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [expertCount, setExpertCount] = useState(() => Math.floor(Math.random() * 3) + 2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (expertCount >= 7) return;
    const delay = Math.random() * 6000 + 4000;
    const t = setTimeout(() => setExpertCount(n => Math.min(n + 1, 7)), delay);
    return () => clearTimeout(t);
  }, [expertCount]);

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!form.business.trim()) errs.business = "Tell us about your business";
    if (!form.hasWebsite) errs.hasWebsite = "Please select an option";
    if (!form.goal) errs.goal = "Please select a goal";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (isMobile) {
      if (formStep === 1 && validateStep1()) setFormStep(2);
    }
  };

  const handleSubmit = async () => {
    const valid = isMobile ? validateStep2() : (validateStep1() && validateStep2());
    if (!valid) return;
    setSubmitting(true);
    try {
      await fetch("/api/talk-to-expert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (_) {}
    setSubmitting(false);
    setStep(2);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-500">
              {expertCount} expert{expertCount !== 1 ? "s" : ""} available to assist you
            </span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 1 && (
          <div className="px-6 py-6">
            {/* Mobile step dots */}
            {isMobile && (
              <div className="flex items-center gap-1.5 mb-5">
                <div className={`h-1.5 rounded-full transition-all ${formStep === 1 ? "w-6 bg-gray-900" : "w-3 bg-gray-300"}`} />
                <div className={`h-1.5 rounded-full transition-all ${formStep === 2 ? "w-6 bg-gray-900" : "w-3 bg-gray-300"}`} />
              </div>
            )}

            <h2 className="font-bold text-xl text-gray-900 mb-1">
              {isMobile && formStep === 2 ? "Almost there." : "Let's get you set up right."}
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              {isMobile && formStep === 2 ? "Just a couple more things." : "A few quick questions so we can make the most of your time."}
            </p>

            <div className="flex flex-col gap-4">
              {/* Name + Email — shown on desktop always, mobile formStep 1 only */}
              {(!isMobile || formStep === 1) && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600 block mb-1">Your name</label>
                      <input
                        value={form.name}
                        onChange={e => set("name", e.target.value)}
                        placeholder="Nick"
                        className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                      />
                      {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600 block mb-1">Email</label>
                      <input
                        value={form.email}
                        onChange={e => set("email", e.target.value)}
                        placeholder="nick@example.com"
                        type="email"
                        className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                      />
                      {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>
                </>
              )}

              {/* Business + Website + Goal — shown on desktop always, mobile formStep 2 only */}
              {(!isMobile || formStep === 2) && (
                <>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">What kind of business do you run?</label>
                    <input
                      value={form.business}
                      onChange={e => set("business", e.target.value)}
                      placeholder="e.g. dental clinic, clothing brand, real estate agency…"
                      className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.business ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.business && <p className="text-[10px] text-red-500 mt-1">{errors.business}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-2">Do you currently have a website?</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["No", "Yes, outdated", "Yes, it's fine"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => set("hasWebsite", opt)}
                          className={`rounded-xl px-3 py-2.5 text-xs font-medium border transition-all ${form.hasWebsite === opt ? "bg-gray-900 text-white border-gray-900" : errors.hasWebsite ? "border-red-300 text-gray-600" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.hasWebsite && <p className="text-[10px] text-red-500 mt-1">{errors.hasWebsite}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-2">What's your main goal right now?</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Get online", "Grow my sales", "Rebrand", "Launch something new"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => set("goal", opt)}
                          className={`rounded-xl px-3 py-2.5 text-xs font-medium border transition-all text-left ${form.goal === opt ? "bg-gray-900 text-white border-gray-900" : errors.goal ? "border-red-300 text-gray-600" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.goal && <p className="text-[10px] text-red-500 mt-1">{errors.goal}</p>}
                  </div>
                </>
              )}
            </div>

            {/* Mobile formStep 1 → Next; mobile formStep 2 / desktop → Submit */}
            {isMobile && formStep === 1 ? (
              <button
                onClick={handleNext}
                className="w-full mt-6 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 bg-gray-900 text-white hover:bg-gray-800 transition-all"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full mt-6 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60"
              >
                {submitting ? "Sending…" : <>Speak To Expert <ChevronRight className="w-4 h-4" /></>}
              </button>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col">
            <div className="px-6 py-4">
              <p className="text-sm font-medium text-gray-700">Pick a time that works for you, {form.name}.</p>
              <p className="text-xs text-gray-400 mt-0.5">30 min · Zoom link sent with confirmation</p>
            </div>
            <iframe
              src={`https://calendly.com/nick-getgrunt/schedule-demo?name=${encodeURIComponent(form.name)}&email=${encodeURIComponent(form.email)}&hide_gdpr_banner=1`}
              className="w-full border-0"
              style={{ height: 520 }}
              title="Book a time"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PromptBox() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const promptText = "I run a bakery in Toronto that sells bread and pastries";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(promptText.slice(0, i));
      if (i >= promptText.length) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 400);
      }
    }, 38);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center mb-8">
      <div className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm w-full max-w-md">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
        <p className="flex-1 text-sm text-gray-700 min-h-[1.1rem] truncate">
          {typed}
          <span className={`inline-block w-px h-3.5 bg-gray-600 ml-px align-middle ${done ? "opacity-0" : "animate-pulse"}`} />
        </p>
        <div className="flex-shrink-0">
          <div className="flex items-center gap-1.5 bg-gray-900 text-white rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap">
            <Sparkles className="w-3 h-3" />
            Design It
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">Your Branding — generated instantly</p>
      <div className="flex flex-col gap-4">
        {[
          { label: "Here's your logo:", name: "Wonder Bakery", color: "#e11d48", img: wonderLogo, sub: "PNG · SVG · Dark & light versions" },
          { label: "Here's your app icon:", name: "Wonder Bakery", color: "#e11d48", icon: "📱", sub: "iOS · Android · 1024×1024" },
          { label: "Here's your branding kit:", name: "Wonder Bakery", color: "#e11d48", icon: "🎨", sub: "Logos · Colours · Fonts · Guidelines" },
        ].map((brand: any, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 overflow-hidden" style={{ backgroundColor: brand.color + "18" }}>
              {brand.img ? <img src={brand.img} alt={brand.name} className="w-full h-full object-contain p-1" /> : brand.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 mb-0.5">{brand.label}</p>
              <p className="font-bold text-sm" style={{ color: brand.color }}>{brand.name}</p>
              <p className="text-[10px] text-gray-400">{brand.sub}</p>
            </div>
            <div className="ml-auto flex-shrink-0">
              <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-1.5 text-[10px] font-medium text-gray-400 opacity-50 cursor-default select-none">
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebsiteMockup() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-3">Your website — live in seconds</p>
      <div className="bg-gray-950 rounded-xl overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-800">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <div className="flex-1 bg-gray-800 rounded text-[9px] text-gray-400 text-center py-0.5 mx-2">wonderbakery.getgrunt.co</div>
        </div>
        <img src={websiteScreenshot} alt="Generated website preview" className="w-full object-cover object-top" />
      </div>
    </div>
  );
}

const steps = [
  {
    number: "01",
    title: "Describe your business",
    desc: "One sentence is all it takes. \"I sell handmade candles online\" or \"I'm a freelance photographer in Dubai.\"",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Grunt builds everything",
    desc: "Your logo, colour palette, typography, and a full multi-page website — generated in under 30 seconds.",
    icon: Zap,
  },
  {
    number: "03",
    title: "You're live",
    desc: "Share your link immediately. No hosting fees, no domain costs, no annual renewal. It's yours, free.",
    icon: Globe,
  },
];

const included = [
  "Custom logo",
  "Brand colour palette",
  "Typography kit",
  "Multi-page website",
  "Mobile-optimised design",
  "Free hosting included",
  "Your own link (yourname.getgrunt.co)",
  "AI-written page content",
  "Contact form",
  "SEO-ready structure",
];

const notIncluded = [
  { label: "Hiring a designer", cost: "$500–$5,000" },
  { label: "Wix or Squarespace", cost: "$16–$49/month" },
  { label: "Shopify", cost: "$39–$105/month" },
  { label: "WordPress + hosting", cost: "$200+/year" },
];

export default function GetLogoWebsite() {
  const [showTalkModal, setShowTalkModal] = useState(false);

  useSEO({
    title: "Get a Logo & Website for FREE | Grunt",
    description: "Get a professional logo and full business website completely free. Describe your business in one sentence — Grunt builds everything in under 30 seconds. No designer, no developer, no credit card.",
    keywords: "free logo maker, free website builder, get logo free, free business website, AI logo generator, free website for business, free brand kit",
    path: "/get-logo-website",
  });

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-0 px-4 sm:px-8 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            +10,000 brands launched
          </div>
          <h1 className="font-bold tracking-tight text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-tight mb-6">
            Get a logo &amp; website
            <span className="block relative text-orange-500 pb-4">
              for free.
              <svg
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[160px] md:w-[260px] lg:w-[320px]"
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
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Describe your business in one sentence. Grunt builds your logo, brand, and full website in under 30 seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              className="bg-gray-900 text-white hover:bg-gray-800 rounded-xl px-8 py-4 text-base font-semibold h-auto"
              onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
            >
              Build mine free <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 rounded-xl px-8 py-4 text-base font-semibold h-auto"
              onClick={() => setShowTalkModal(true)}
            >
              <Users className="w-4 h-4 mr-2" />
              Speak to an expert
            </Button>
          </div>
          <p className="text-sm text-gray-400 mt-4">Ready in 30 seconds · No designer needed · No hosting costs</p>
        </div>

        {/* Fading logo wall */}
        <div className="relative mt-14 max-w-3xl mx-auto" style={{ height: 200 }}>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {[
              { name: "Bloom Bakery", icon: "🌸", color: "#f97316" },
              { name: "Nova Studio", icon: "⚡", color: "#6366f1" },
              { name: "Peak Fitness", icon: "🏔️", color: "#10b981" },
              { name: "Luna Spa", icon: "🌙", color: "#8b5cf6" },
              { name: "Bolt Delivery", icon: "🚀", color: "#3b82f6" },
              { name: "Sage Kitchen", icon: "🌿", color: "#22c55e" },
              { name: "Flint Co.", icon: "🔥", color: "#ef4444" },
              { name: "Drift Agency", icon: "🌊", color: "#0ea5e9" },
              { name: "Oak & Stone", icon: "🪨", color: "#78716c" },
              { name: "Zest Market", icon: "🍋", color: "#eab308" },
              { name: "Neon Labs", icon: "💡", color: "#a855f7" },
              { name: "Cedar Homes", icon: "🏡", color: "#f59e0b" },
            ].map((brand, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 rounded-xl px-3 py-2.5 flex items-center gap-2 shadow-sm"
              >
                <span className="text-lg">{brand.icon}</span>
                <span className="font-bold text-xs truncate" style={{ color: brand.color }}>{brand.name}</span>
              </div>
            ))}
          </div>
          {/* Fade to background */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent, #f8f6f1)" }}
          />
        </div>
      </section>

      {/* What you get */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">Everything you need to look professional</h2>
            <p className="text-gray-500 text-lg">One prompt. Grunt handles the rest.</p>
          </div>
          <FadeIn>
            <PromptBox />
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn>
              <LogoMockup />
            </FadeIn>
            <FadeIn>
              <WebsiteMockup />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">How it works</h2>
            <p className="text-gray-500">Three steps. Under a minute.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <FadeIn key={i}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-gray-400">{step.number}</span>
                    <div className="w-8 h-8 bg-gray-900 rounded-xl flex items-center justify-center">
                      <step.icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What's included vs competitors */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">What's included — for free</h2>
            <p className="text-gray-500">Everything other tools charge you for.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Included */}
            <FadeIn>
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="font-bold text-emerald-800">With Grunt — Free</p>
                </div>
                <div className="space-y-3">
                  {included.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-800 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Competitors */}
            <FadeIn>
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="font-bold text-gray-700">What others charge</p>
                </div>
                <div className="space-y-3">
                  {notIncluded.map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                      <div className="flex items-center gap-2.5">
                        <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{item.label}</span>
                      </div>
                      <span className="font-semibold text-red-500 text-sm">{item.cost}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-400 text-center">vs $0 with Grunt</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Speed callout */}
      <section className="py-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-4 text-center">
            {[
              { stat: "30 sec", label: "Average time to build", icon: Clock },
              { stat: "Free", label: "Logo + website + hosting", icon: CheckCircle2 },
              { stat: "0", label: "Lines of code needed", icon: Palette },
            ].map(({ stat, label, icon: Icon }, i) => (
              <FadeIn key={i}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <Icon className="w-5 h-5 text-orange-500 mx-auto mb-3" />
                  <p className="font-bold text-3xl text-gray-900 mb-1">{stat}</p>
                  <p className="text-gray-500 text-sm">{label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-8" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-4xl md:text-5xl text-white mb-4">
            Your logo &amp; website.<br />Ready in 30 seconds.
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            No designer. No developer. No monthly fee. Just describe your business and Grunt does the rest.
          </p>
          <Button
            className="bg-orange-500 hover:bg-orange-400 text-white rounded-xl px-10 py-4 text-lg font-semibold h-auto"
            onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
          >
            Get mine free <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-gray-600 text-sm mt-4">No credit card · Takes 30 seconds · Yours to keep</p>
        </div>
      </section>

      <FooterGeneral />

      {showTalkModal && <TalkToHumanModal onClose={() => setShowTalkModal(false)} />}
    </div>
  );
}
