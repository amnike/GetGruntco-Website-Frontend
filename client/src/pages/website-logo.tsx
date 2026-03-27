import websiteScreenshot from "@assets/CleanShot_2026-03-25_at_10.53.07@2x_1774428819341.png";
import wonderLogo from "@assets/image_1774428986990.png";
import clientLogo1 from "@assets/1_1774433452049.png";
import clientLogo2 from "@assets/2_1774433452049.png";
import clientLogo3 from "@assets/3_1774433452050.png";
import clientLogo4 from "@assets/4_1774433452057.png";
import clientLogo5 from "@assets/5_1774433452058.png";
import clientLogo6 from "@assets/6_1774433452058.png";
import clientLogo7 from "@assets/7_1774433452058.png";
import { useSEO } from "@/hooks/use-seo";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Globe, Palette, Sparkles, Clock, X, Download, Users } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";

const LOGO_EXAMPLES = [
  "I run a bakery in Toronto",
  "Wedding photographer in Miami",
  "I sell handmade candles online",
  "I own a barbershop in London",
  "Fitness studio in Dubai",
];

function HeroPromptBox() {
  const [animText, setAnimText] = useState("");
  const [userText, setUserText] = useState("");
  const [focused, setFocused] = useState(false);
  const r = useRef({ exIdx: 0, deleting: false, text: "" });
  const handleSubmit = () => {
    const params = new URLSearchParams({ source: "website-logo" });
    if (userText.trim()) params.set("prompt", userText.trim());
    window.open(`https://app.getgrunt.co/?${params.toString()}`, "_blank");
  };
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = r.current;
      const target = LOGO_EXAMPLES[s.exIdx];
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
          s.exIdx = (s.exIdx + 1) % LOGO_EXAMPLES.length;
          timer = setTimeout(tick, 600);
        }
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="w-full max-w-lg mx-auto mb-6">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 pt-3 pb-2 border-b border-gray-100">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Describe your business</p>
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
            <Sparkles className="w-3 h-3" />
            <span className="hidden sm:inline">Design It</span>
            <span className="sm:hidden">Go</span>
          </button>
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

function PromptBox() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const [clicked, setClicked] = useState(false);
  const promptText = "I run a bakery in Toronto that sells bread and pastries";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(promptText.slice(0, i));
      if (i >= promptText.length) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 500);
        setTimeout(() => setClicked(true), 1600);
        setTimeout(() => setClicked(false), 1900);
      }
    }, 38);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center mb-8">
      <div className="relative w-full max-w-md">
        <style>{`
          @keyframes cursor-move {
            0%   { transform: translate(30px, 40px); opacity: 0; }
            20%  { opacity: 1; }
            70%  { transform: translate(0px, 0px); opacity: 1; }
            100% { transform: translate(0px, 0px); opacity: 1; }
          }
          @keyframes cursor-click {
            0%   { transform: translate(0px, 0px) scale(1); }
            50%  { transform: translate(0px, 0px) scale(0.82); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .cursor-idle  { animation: cursor-move 1s ease-out forwards; }
          .cursor-click { animation: cursor-click 0.22s ease-in-out forwards; }
        `}</style>

        <div className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
          <p className="flex-1 text-sm text-gray-700 min-h-[1.1rem] truncate">
            {typed}
            <span className={`inline-block w-px h-3.5 bg-gray-600 ml-px align-middle ${done ? "opacity-0" : "animate-pulse"}`} />
          </p>
          <div className="flex-shrink-0">
            <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${clicked ? "bg-gray-700 scale-95" : "bg-gray-900"} text-white`}>
              <Sparkles className="w-3 h-3" />
              Design It
            </div>
          </div>
        </div>

        {/* Animated cursor */}
        {done && (
          <div
            className={`absolute pointer-events-none ${clicked ? "cursor-click" : "cursor-idle"}`}
            style={{ right: 10, bottom: -18 }}
          >
            <svg width="22" height="26" viewBox="0 0 22 26" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L1 20L5.5 15.5L8.5 23L11 22L8 14.5L14 14.5L1 1Z" fill="white" stroke="#222" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
        )}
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
              {brand.img ? <img loading="lazy" decoding="async" src={brand.img} alt={brand.name} className="w-full h-full object-contain p-1" /> : brand.icon}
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
          <div className="flex-1 bg-gray-800 rounded text-[9px] text-gray-400 py-0.5 mx-2 flex items-center justify-center gap-1">
            <img loading="eager" decoding="async" src="https://www.google.com/s2/favicons?domain=wonderbread.ca&sz=16" alt="" className="w-2.5 h-2.5 rounded-sm flex-shrink-0" />
            <span>wonderbread.ca</span>
          </div>
        </div>
        <img loading="eager" decoding="async" src={websiteScreenshot} alt="Generated website preview" className="w-full object-cover object-top" />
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

export default function WebsiteLogo() {
  const [showTalkModal, setShowTalkModal] = useState(false);

  useSEO({
    title: "Get a Logo & Website for FREE | Grunt",
    description: "Get a professional logo and full business website completely free. Describe your business in one sentence — Grunt builds everything in under 30 seconds. No designer, no developer, no credit card.",
    keywords: "free logo maker, free website builder, get logo free, free business website, AI logo generator, free website for business, free brand kit",
    path: "/website-logo",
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
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Describe your business in one sentence. Grunt builds your logo, brand, and full website in under 30 seconds.
          </p>
          <HeroPromptBox />
          <div className="flex justify-center">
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

        {/* Logo marquee strip */}
        <p className="text-xs text-gray-400 text-center mt-12 mb-5 uppercase tracking-widest font-medium">Over 10,000 brands launched</p>
        <div className="max-w-3xl mx-auto relative overflow-hidden rounded-2xl">
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #f8f6f1, transparent)" }} />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #f8f6f1, transparent)" }} />
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-track {
              display: flex;
              width: max-content;
              animation: marquee 40s linear infinite;
            }
            .marquee-track:hover { animation-play-state: paused; }
          `}</style>
          <div className="marquee-track">
            {[
              { logo: clientLogo1, href: "https://www.carved.com", name: "Carved" },
              { logo: clientLogo2, href: "https://geometricgoods.com", name: "Geometric Goods" },
              { logo: clientLogo3, href: "https://ooni.com", name: "Ooni" },
              { logo: clientLogo4, href: "https://beekman1802.com", name: "Beekman 1802" },
              { logo: clientLogo5, href: "https://super73.com/", name: "Super73" },
              { logo: clientLogo6, href: "https://aroma360.com", name: "Aroma360" },
              { logo: clientLogo7, href: "https://nanamacs.com", name: "Nanamacs" },
              { logo: clientLogo1, href: "https://www.carved.com", name: "Carved" },
              { logo: clientLogo2, href: "https://geometricgoods.com", name: "Geometric Goods" },
              { logo: clientLogo3, href: "https://ooni.com", name: "Ooni" },
              { logo: clientLogo4, href: "https://beekman1802.com", name: "Beekman 1802" },
              { logo: clientLogo5, href: "https://super73.com/", name: "Super73" },
              { logo: clientLogo6, href: "https://aroma360.com", name: "Aroma360" },
              { logo: clientLogo7, href: "https://nanamacs.com", name: "Nanamacs" },
            ].map((item, i) => (
              <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 mx-6 sm:mx-12 flex items-center justify-center" style={{ height: 52 }}>
                <img loading="eager" decoding="async" src={item.logo} alt={item.name} className="max-h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" style={{ maxWidth: 110 }} />
              </a>
            ))}
          </div>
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
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
          >
            Get mine free <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-gray-600 text-sm mt-4">No credit card · Takes 30 seconds · Yours to keep</p>
        </div>
      </section>

      <FooterGeneral />

      {showTalkModal && <SpeakToExpertModal onClose={() => setShowTalkModal(false)} />}
    </div>
  );
}
