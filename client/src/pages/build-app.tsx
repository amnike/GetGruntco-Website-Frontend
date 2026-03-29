import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import BuildAppDemo from "@/components/demo-components/BuildAppDemo";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2, Zap, Clock, Smartphone, Globe, ShoppingCart, MessageSquare, Star, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import velvetTacoPhoto from "@assets/image_1774438446763.png";
import appScreenshot1 from "@assets/image_1_1774540818998.png";
import appScreenshot2 from "@assets/image_2_1774540819000.png";
import appScreenshot3 from "@assets/image_3_1774540819000.png";
import appScreenshot4 from "@assets/image_4_1774540819001.png";
import appScreenshot5 from "@assets/image_5_1774540819001.png";
import appLogo1 from "@assets/Tazikis_Logo-Blue_1774436706234.png";
import appLogo2 from "@assets/image_1774437601572.png";
import appLogo3 from "@assets/45066honeygrow-wordmark_black_R_1774437134740.png";
import appLogo4 from "@assets/TG-New-Logo_Transparent-Background_1200x300px_(1)_1774437210250.webp";
import appLogo5 from "@assets/lLXakZdwSQ6uVE7qz82h_pbklogo1_1774437273972.png";
import appLogo6 from "@assets/logo-w-pink_1774437390919.png";
import appLogo7 from "@assets/mellow_mushroom-logo_brandlogos.net_bhbtr_1774436994701.png";

const BUILD_APP_EXAMPLES = [
  "Loyalty rewards for my café",
  "Booking system for my salon",
  "Delivery tracker for my restaurant",
  "Customer portal for my gym",
  "Inventory manager for my store",
];

function HeroPromptBox() {
  const [animText, setAnimText] = useState("");
  const [userText, setUserText] = useState("");
  const [focused, setFocused] = useState(false);
  const r = useRef({ exIdx: 0, deleting: false, text: "" });
  const handleSubmit = () => {
    const params = new URLSearchParams({ source: "build-app" });
    if (userText.trim()) params.set("prompt", userText.trim());
    window.open(`https://app.getgrunt.co/?${params.toString()}`, "_blank");
  };
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = r.current;
      const target = BUILD_APP_EXAMPLES[s.exIdx];
      if (!s.deleting) {
        if (s.text.length < target.length) {
          s.text = target.slice(0, s.text.length + 1);
          setAnimText(s.text);
          timer = setTimeout(tick, 52);
        } else {
          timer = setTimeout(() => { s.deleting = true; tick(); }, 2400);
        }
      } else {
        if (s.text.length > 0) {
          s.text = s.text.slice(0, -1);
          setAnimText(s.text);
          timer = setTimeout(tick, 30);
        } else {
          s.deleting = false;
          s.exIdx = (s.exIdx + 1) % BUILD_APP_EXAMPLES.length;
          timer = setTimeout(tick, 600);
        }
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 pt-3 pb-2 border-b border-gray-100">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">What app does your business need?</p>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-3 cursor-text" onClick={() => !focused && setFocused(true)}>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
          {focused ? (
            <input
              autoFocus
              type="text"
              value={userText}
              onChange={e => setUserText(e.target.value)}
              onBlur={() => { setFocused(false); setUserText(""); }}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              className="flex-1 text-left text-sm text-gray-700 min-w-0 bg-transparent outline-none"
            />
          ) : (
            <p className="flex-1 text-left text-sm text-gray-700 min-w-0 min-h-[1.25rem] overflow-hidden whitespace-nowrap select-none">
              {animText || "\u00A0"}
              <span className="inline-block w-px h-3.5 bg-gray-600 ml-px align-middle animate-pulse" />
            </p>
          )}
          <button
            onClick={e => { e.stopPropagation(); handleSubmit(); }}
            className="flex-shrink-0 flex items-center gap-1 bg-gray-900 hover:bg-gray-800 text-white rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
          >
            <Zap className="w-3 h-3" />
            <span className="hidden sm:inline">Build It</span>
            <span className="sm:hidden">Go</span>
          </button>
        </div>
      </div>
    </div>
  );
}

type AppBrand = {
  logo: string;
  name: string;
  ios?: string;
  android?: string;
  href?: string;
  darkBg?: boolean;
};

const APP_BRANDS: AppBrand[] = [
  { logo: appLogo1, name: "Tazikis",           ios: "https://apps.apple.com/us/app/tazikis-cafe/id767108890",          android: "https://play.google.com/store/apps/details?id=com.togoorder.tazikis" },
  { logo: appLogo2, name: "B.Good",            ios: "https://apps.apple.com/us/app/bgood/id1017305984",                android: "https://play.google.com/store/apps/details?id=com.beengo.bgood&hl=en_US", darkBg: true },
  { logo: appLogo3, name: "Honeygrow",         ios: "https://apps.apple.com/us/app/honeygrow/id1391932075",            android: "https://play.google.com/store/apps/details?id=com.honeygrow.hgmg.android.app" },
  { logo: appLogo4, name: "Tender Greens",     ios: "https://apps.apple.com/us/app/tender-greens",                    android: "https://play.google.com/store/apps/details?id=com.punchh.tendergreens&pcampaignid=web_share", darkBg: true },
  { logo: appLogo5, name: "Protein Bar",       ios: "https://itunes.apple.com/us/app/protein-bar/id781540729?mt=8",   android: "https://play.google.com/store/apps/details?id=com.ce.android.brand.proteinbar" },
  { logo: appLogo6, name: "Velvet Taco",       ios: "https://apps.apple.com/us/app/velvet-taco/id1245219744",         android: "https://play.google.com/store/apps/details?id=com.olo.velvettaco", darkBg: true },
  { logo: appLogo7, name: "Mellow Mushroom",   href: "https://www.mellowmushroom.com/", darkBg: true },
];

function detectPlatform(): "ios" | "android" | "desktop" {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream) return "ios";
  if (/android/i.test(ua)) return "android";
  return "desktop";
}

function AppStoreModal({ brand, onClose }: { brand: AppBrand; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-2xl mb-6 sm:mb-0" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-bold text-gray-900 text-base">{brand.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">Select a store to view app</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-col gap-2.5">
          {brand.ios && (
            <a href={brand.ios} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gray-900 text-white rounded-xl px-4 py-3 text-sm font-medium hover:bg-gray-700 transition-colors"
              onClick={onClose}>
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
          )}
          {brand.android && (
            <a href={brand.android} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white border border-gray-200 text-gray-900 rounded-xl px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
              onClick={onClose}>
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.28.15.59.19.9.12l11.35-11.35L12 9.09zM.4 2.45C.15 2.71 0 3.11 0 3.65v16.7c0 .54.15.94.41 1.2l.07.06 9.35-9.35v-.22zM19.34 10.26l-2.66-1.52-3.14 3.14 3.14 3.14 2.67-1.53c.76-.44.76-1.14 0-1.58zM4.08.25L15.43 11.6l-3.43-3.43L4.08.25z"/></svg>
              Google Play
            </a>
          )}
          {brand.href && !brand.ios && !brand.android && (
            <a href={brand.href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gray-900 text-white rounded-xl px-4 py-3 text-sm font-medium hover:bg-gray-700 transition-colors"
              onClick={onClose}>
              Visit Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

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
    <div ref={ref} className={`outline-none transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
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
    a: "The mobile app plan is $99/mo — your app built, hosted, and live.",
  },
  {
    q: "Can I connect payments?",
    a: "Yes. Grunt integrates with Stripe so your app can collect payments, deposits, or subscription fees right out of the box.",
  },
];

export default function BuildApp() {
  const [showModal, setShowModal] = useState(false);
  const [pickerBrand, setPickerBrand] = useState<AppBrand | null>(null);
  useSEO({ title: "Build a Mobile App Without a Developer | Grunt", description: "Launch a fully branded mobile app for your business in minutes. Grunt builds, hosts, and maintains it — no coding required.", keywords: "build mobile app AI, no code app builder, branded app, business app no developer", path: "/build-app" });

  function handleBrandClick(brand: AppBrand) {
    if (brand.android) {
      window.open(brand.android, "_blank");
    } else if (brand.href) {
      window.open(brand.href, "_blank");
    } else {
      setPickerBrand(brand);
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden" dir="ltr">
      <Navbar />
      {pickerBrand && <AppStoreModal brand={pickerBrand} onClose={() => setPickerBrand(null)} />}

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
              <Zap className="w-3 h-3 text-violet-400" />
              Build An App
            </div>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-10">
            Get a mobile app
            <span className="block relative text-orange-500 pb-4">
              for under $99
              <svg
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[260px] md:w-[360px] lg:w-[440px]"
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
          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Describe what your business needs. Grunt builds the app in under 90 minutes — no code, no developers, no waiting.
          </p>
          <HeroPromptBox />
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => setShowModal(true)}
              className="rounded-full px-8 py-3 text-base border-gray-300"
            >
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      {/* App brand marquee */}
      <div style={{ backgroundColor: "#f8f6f1" }} className="pb-12">
        <p className="text-xs text-gray-400 text-center mb-5 uppercase tracking-widest font-medium">Apps already built with Grunt</p>
        <div className="max-w-3xl mx-auto relative overflow-hidden rounded-2xl">
          <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #f8f6f1, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #f8f6f1, transparent)" }} />
          <style>{`
            @keyframes app-marquee {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .app-marquee-track {
              display: flex;
              width: max-content;
              animation: app-marquee 40s linear infinite;
            }
            .app-marquee-track:hover { animation-play-state: paused; }
          `}</style>
          <div className="app-marquee-track">
            {[...APP_BRANDS, ...APP_BRANDS].map((brand, i) => (
              <button
                key={i}
                onClick={() => handleBrandClick(brand)}
                className="flex-shrink-0 mx-6 sm:mx-10 flex items-center justify-center cursor-pointer"
                style={{ height: 52 }}
                title={brand.name}
              >
                <img loading="eager" decoding="async"
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                  style={{ maxWidth: 120 }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* App Builder Mockup */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">How It Works</p>
                <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
                  Build with a single prompt.
                </h2>
                <p className="text-gray-500 text-lg">
                  Type what your business needs. Grunt handles the screens, logic, payments, and branding — then gives you a link to share.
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

            <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ height: 420 }}>
              <BuildAppDemo />
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots - What You Can Build */}
      <section className="pt-20 pb-0 px-4 sm:px-8 bg-[#f8f6f1] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">
            What you can build
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            These are examples of apps businesses you can build.
          </p>
        </div>

        {/* Screenshots marquee — continuous scroll left, bottom 25% clipped */}
        <style>{`
          @keyframes screenshot-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .screenshot-track {
            display: flex;
            width: max-content;
            animation: screenshot-scroll 22s linear infinite;
          }
          .screenshot-track:hover { animation-play-state: paused; }
        `}</style>
        <div className="overflow-hidden" style={{ height: 390 }}>
          <div className="screenshot-track gap-4 flex items-end">
            {[0, 1].flatMap((group) =>
              [appScreenshot1, appScreenshot2, appScreenshot3, appScreenshot4, appScreenshot5].map((src, i) => (
                <div
                  key={`${group}-${i}`}
                  className="flex-shrink-0 rounded-t-[28px] overflow-hidden shadow-xl"
                  style={{ width: 220 }}
                >
                  <img loading="eager" decoding="async"
                    src={src}
                    alt={`App screenshot ${i + 1}`}
                    className="w-full block h-auto"
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* What You Can Build */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Ideas to get started</p>
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Start Building Today!
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Let's build you something to help your business grow!</p>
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
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Everything included.
            </h2>
            <p className="text-gray-500 text-lg">What's included in every app Grunt builds.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Smartphone, title: "Works on any device", body: "Apps run in the browser — no download needed. Works on phones, tablets, and desktops." },
              { icon: Globe, title: "No app store needed", body: "Customers get a link. They open it and it works. Nothing to install." },
              { icon: ShoppingCart, title: "Payments built in", body: "Connect Stripe to collect payments, deposits, or recurring fees directly in your app." },
              { icon: MessageSquare, title: "WhatsApp notifications", body: "Send automatic booking confirmations, reminders, and follow-ups via WhatsApp." },
              { icon: Clock, title: "Ready in 90 minutes", body: "Write a prompt. Grunt builds the screens, logic, and branding — usually in under 90 minutes." },
              { icon: Star, title: "Branded to your business", body: "Your logo, your colours, your name. Grunt builds it to match your brand." },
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

      {/* Case Study - Velvet Taco */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide mb-6">
              Case Study
            </div>
          </FadeIn>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Story */}
            <FadeIn>
              <div>
                <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                  How Velvet Taco stopped turning away customers at the drive-thru
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 mt-0.5 inline-flex items-center bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full h-fit">Problem</span>
                    <p className="text-gray-500 text-base leading-relaxed">Their Nashville location on Division Street was turning customers away at peak hours — 25+ minute waits, cars blocking the street, revenue walking out the door.</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 mt-0.5 inline-flex items-center bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full h-fit">Solution</span>
                    <p className="text-gray-500 text-base leading-relaxed">A mobile pre-order app. Customers order ahead, skip the queue, pick up in under 3 minutes. Revenue went up. No extra staff needed.</p>
                  </div>
                </div>

                <Button
                  onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-7 py-3"
                >
                  Build your app
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </FadeIn>

            {/* Photo */}
            <FadeIn className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img loading="eager" decoding="async"
                  src={velvetTacoPhoto}
                  alt="Velvet Taco Nashville location"
                  className="w-full object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3">
                    <img loading="lazy" decoding="async" src={appLogo6} alt="Velvet Taco" className="h-8 w-auto object-contain brightness-0 invert" />
                  </div>
                  <p className="text-white/70 text-xs mt-1">Nashville, TN — Division Street</p>
                </div>
              </div>
              {/* Pull quote */}
              <div className="absolute -bottom-5 -left-4 bg-gray-900 text-white rounded-2xl px-5 py-4 max-w-[220px] shadow-xl hidden lg:block">
                <p className="text-sm font-medium leading-snug">"We went from turning people away to running two lanes smoothly."</p>
                <p className="text-xs text-gray-400 mt-2">— General Manager, Nashville</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Dark pricing section */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-violet-400 mb-4 tracking-wide">Mobile App Plan</p>
          <h2 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
            Skip the developer.<br />Under $99/mo.
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            No developer. No agency. No $50,000 bill. Just describe what you need and Grunt builds it.
          </p>

          {/* Comparison table */}
          <div className="bg-white/5 border border-white/10 rounded-[20px] overflow-hidden mb-8">
            {/* Header row */}
            <div className="grid grid-cols-3 border-b border-white/10">
              <div className="py-4 px-5 text-left" />
              <div className="py-4 px-5 text-center border-l border-white/10">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Hiring a Developer</p>
              </div>
              <div className="py-4 px-5 text-center border-l border-white/10 bg-white/5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Grunt</p>
              </div>
            </div>
            {[
              { label: "Cost",                 dev: "$5,000 – $50k+",       grunt: "$99/mo" },
              { label: "Time to launch",       dev: "3 – 6 months",         grunt: "90 minutes" },
              { label: "Making changes",       dev: "Pay & wait",           grunt: "Request anytime" },
              { label: "App Store publishing", dev: "You figure it out",     grunt: "We handle it" },
              { label: "Maintenance",          dev: "Extra monthly cost",    grunt: "Included" },
              { label: "Tech skills needed",   dev: "High",                  grunt: "None" },
            ].map(({ label, dev, grunt }, i) => (
              <div key={label} className={`grid grid-cols-3 ${i < 5 ? "border-b border-white/10" : ""}`}>
                <div className="py-4 px-5 text-left">
                  <p className="text-gray-400 text-sm">{label}</p>
                </div>
                <div className="py-4 px-5 text-center border-l border-white/10">
                  <p className="text-red-400 text-sm font-medium">{dev}</p>
                </div>
                <div className="py-4 px-5 text-center border-l border-white/10 bg-white/5">
                  <p className="text-emerald-400 text-sm font-semibold">{grunt}</p>
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
            className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-10 py-3 text-base font-semibold mb-10"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="flex items-end justify-center gap-16 sm:gap-24">
            <div className="text-center">
              <p className="text-gray-500 text-sm mb-1">Typical dev cost</p>
              <p className="text-3xl font-bold text-red-500 line-through opacity-80">$5,000+</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">With Grunt</p>
              <p className="text-3xl font-bold text-white">$99/mo</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">Common questions</h2>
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
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">
            Start building today.
          </h2>
          <p className="text-gray-500 text-lg mb-8">Type your prompt. Grunt does the rest.</p>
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
              onClick={() => setShowModal(true)}
              className="rounded-full px-8 py-3 text-base border-gray-300"
            >
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
