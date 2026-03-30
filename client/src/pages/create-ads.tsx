import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import frankBodyLogo from "@assets/frank-body-logo-black-cmyk_1771389838353.png";
import appLogo1 from "@assets/Tazikis_Logo-Blue_1774436706234.png";
import appLogo2 from "@assets/image_1774437601572.png";
import appLogo3 from "@assets/45066honeygrow-wordmark_black_R_1774437134740.png";
import appLogo4 from "@assets/TG-New-Logo_Transparent-Background_1200x300px_(1)_1774437210250.webp";
import appLogo5 from "@assets/lLXakZdwSQ6uVE7qz82h_pbklogo1_1774437273972.png";
import appLogo6 from "@assets/logo-w-pink_1774437390919.png";
import appLogo7 from "@assets/mellow_mushroom-logo_brandlogos.net_bhbtr_1774436994701.png";

import handCreamPoster from "@assets/hand_cream_1774862854104.avif";
import handCreamVideo  from "@assets/hand_cream_1774862854104.mp4";
import glassesPoster   from "@assets/glasses_1774862865192.avif";
import glassesVideo    from "@assets/glasses_1774862865194.mp4";
import luggagePoster   from "@assets/luggage_1774862874628.avif";
import luggageVideo    from "@assets/luggage_1774862874630.mp4";
import dhgatePoster    from "@assets/DHGate_1774862895303.avif";
import dhgateVideo     from "@assets/DHGate_1774862895305.mp4";
import denimPoster     from "@assets/denim_1774877071372.avif";
import denimVideo      from "@assets/denim_1774877071373.mp4";
import newDropPoster   from "@assets/NEW_DROP_1774877071373.avif";
import newDropVideo    from "@assets/NEW_DROP_1774877071374.mp4";
import pillsPoster     from "@assets/pills_1774877071374.avif";
import pillsVideo      from "@assets/pills_1774877071374.mp4";

const AD_VIDEOS = [
  { poster: handCreamPoster, src: handCreamVideo,  label: "Skincare",    spend: "$210",  sales: "$1,890",  roas: "9x"    },
  { poster: glassesPoster,   src: glassesVideo,    label: "Eyewear",     spend: "$340",  sales: "$3,740",  roas: "11x"   },
  { poster: luggagePoster,   src: luggageVideo,    label: "Travel",      spend: "$480",  sales: "$5,760",  roas: "12x"   },
  { poster: dhgatePoster,    src: dhgateVideo,     label: "Marketplace", spend: "$155",  sales: "$1,085",  roas: "7x"    },
  { poster: denimPoster,     src: denimVideo,      label: "Fashion",     spend: "$290",  sales: "$2,610",  roas: "9x"    },
  { poster: newDropPoster,   src: newDropVideo,    label: "New Drop",    spend: "$195",  sales: "$2,925",  roas: "15x"   },
  { poster: pillsPoster,     src: pillsVideo,      label: "Wellness",    spend: "$175",  sales: "$1,400",  roas: "8x"    },
];

const HOME_BRANDS = [
  { logo: frankBodyLogo, name: "Frank Body",     problem: "145 visitors browsing every week — zero adding to cart. 73% said they couldn't find the right product.",  result: "Grunt added 'Shop By Concern' nav. +23% revenue per visit. +18% add-to-cart rate. No developer needed." },
  { logo: appLogo1,      name: "Tazikis",         problem: "No digital loyalty system — regulars weren't coming back.",       result: "Branded app launched in 90 min. Repeat visits up 40% in 60 days." },
  { logo: appLogo2,      name: "B.Good",           problem: "High drop-off at checkout — customers were leaving mid-order.",    result: "AI sales chat added. Checkout completion up 28%." },
  { logo: appLogo3,      name: "Honeygrow",        problem: "New menu items weren't reaching existing customers.",              result: "WhatsApp campaign sent to 4,200 customers. 3× in-store traffic that week." },
  { logo: appLogo4,      name: "Tender Greens",    problem: "Long wait times during peak hours were turning customers away.",  result: "App-based pre-ordering cut average wait time by 22 minutes." },
  { logo: appLogo5,      name: "Protein Bar",      problem: "New city launch — didn't know which neighborhoods to target.",    result: "Market research identified top 3 zip codes. First location profitable in month 2." },
  { logo: appLogo6,      name: "Velvet Taco",      problem: "Nashville drive-thru line was turning people away at the door.",  result: "Mobile ordering app reduced avg wait from 18 min to 4 min." },
  { logo: appLogo7,      name: "Mellow Mushroom",  problem: "Low review count in new markets was killing Google rankings.",    result: "Automated post-visit messages doubled Google reviews in 30 days." },
];

function AdVideoCard({ poster, src, label, spend, sales, roas }: {
  poster: string; src: string; label: string;
  spend: string; sales: string; roas: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.play().catch(() => {}); else el.pause(); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex-shrink-0" style={{ width: 220 }}>
      {/* Video */}
      <div className="rounded-[8px] overflow-hidden shadow-xl relative">
        <video
          ref={videoRef}
          poster={poster}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          className="w-full block h-auto"
          style={{ aspectRatio: "9/16" }}
        />
        {/* AI Generated badge */}
        <div
          className="absolute top-2 left-2 px-2 py-0.5 rounded text-white select-none"
          style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.08em",
            background: "rgba(90, 80, 160, 0.82)",
            backdropFilter: "blur(4px)",
          }}
        >
          AI GENERATED
        </div>
      </div>

      {/* Sketch annotation below */}
      <div
        className="select-none pointer-events-none pt-2 pl-2"
        style={{ transform: "rotate(-2deg)", transformOrigin: "left top" }}
      >
        {/* Arrow pointing UP into the video */}
        <svg
          width="36" height="40"
          viewBox="0 0 36 40"
          fill="none"
          style={{ display: "block", marginLeft: 16, marginBottom: 2 }}
        >
          {/* Gentle S-curve going upward */}
          <path
            d="M 14 38 C 8 28, 26 16, 18 2"
            stroke="#c0392b"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Arrowhead pointing up */}
          <path
            d="M 10 10 L 18 0 L 26 10"
            stroke="#c0392b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <div style={{
          fontFamily: "'Segoe UI', system-ui, sans-serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 13,
          lineHeight: 1.5,
          color: "#c0392b",
          letterSpacing: "-0.01em",
        }}>
          <div>Ad Spend: <span style={{ fontWeight: 900 }}>{spend}</span></div>
          <div>Sales: <span style={{ fontWeight: 900, color: "#16a34a" }}>{sales}</span></div>
          <div style={{ fontSize: 11, color: "#7c3aed", fontWeight: 800 }}>ROAS {roas} 🔥</div>
        </div>
      </div>
    </div>
  );
}

export default function CreateAds() {
  useSEO({
    title: "Get Winning Ads That Convert | Grunt",
    description: "Get winning ads similar to top-performing brands so your business can start converting customers. Powered by Grunt AI.",
    path: "/create-ads",
  });

  const [hoveredBrand, setHoveredBrand] = useState<typeof HOME_BRANDS[0] | null>(null);
  const brandSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (brandSectionRef.current && !brandSectionRef.current.contains(e.target as Node)) {
        setHoveredBrand(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
              <Zap className="w-3.5 h-3.5 text-orange-400" />
              AI-powered ad creative
            </div>
          </div>

          <h1 className="font-bold text-5xl sm:text-6xl lg:text-7xl text-gray-900 leading-[1.05] mb-5 tracking-tight">
            Get Winning Ads
            <span className="block text-orange-500">To Start Making Money</span>
          </h1>

          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Get winning ads similar to these so your brand can start converting customers!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-full px-8 py-3 text-base font-semibold"
            >
              Create my ads
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
              No experience needed · Ready in minutes
            </div>
          </div>
        </div>
      </section>

      {/* ── Video ad marquee (pops up from bottom) ────────────── */}
      <section className="pt-16 pb-0 px-4 sm:px-8 overflow-hidden" style={{ backgroundColor: "#f8f6f1" }}>
        <style>{`
          @keyframes ads-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .ads-track {
            display: flex;
            width: max-content;
            animation: ads-scroll 140s linear infinite;
            align-items: flex-end;
          }
          .ads-track:hover { animation-play-state: paused; }
        `}</style>
        <div className="overflow-hidden" style={{ height: 530 }}>
          <div className="ads-track">
            {[0, 1, 2, 3, 4, 5].flatMap((g) =>
              AD_VIDEOS.map((v, i) => (
                <div key={`${g}-${i}`} className="flex-shrink-0 mx-3">
                  <AdVideoCard {...v} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── Supporting 15,000+ Brands + Logo Marquee ──────────── */}
      <section
        ref={brandSectionRef}
        className="bg-white"
        style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}
        onMouseLeave={() => setHoveredBrand(null)}
      >
        <div className="py-8">
          <p className="text-[11px] text-gray-400 text-center mb-5 uppercase tracking-widest font-semibold">
            Supporting 15,000+ Brands and Agencies
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, white, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, white, transparent)" }} />
            <style>{`
              @keyframes home-marquee {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .home-marquee-track {
                display: flex;
                width: max-content;
                animation: home-marquee 35s linear infinite;
              }
            `}</style>
            <div
              className="home-marquee-track"
              style={{ animationPlayState: hoveredBrand ? "paused" : "running" }}
            >
              {[...HOME_BRANDS, ...HOME_BRANDS].map((brand, i) => (
                <button
                  key={i}
                  className="flex-shrink-0 mx-10 flex items-center justify-center focus:outline-none"
                  style={{ height: 44 }}
                  onMouseEnter={() => setHoveredBrand(brand)}
                  onClick={() => setHoveredBrand(hoveredBrand?.name === brand.name ? null : brand)}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-7 w-auto object-contain transition-all duration-200"
                    style={{
                      maxWidth: 100,
                      opacity: hoveredBrand ? (hoveredBrand.name === brand.name ? 1 : 0.2) : 0.5,
                      filter: hoveredBrand?.name === brand.name ? "none" : "grayscale(100%)",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Case study slide-down */}
        <div
          className="overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: hoveredBrand ? 110 : 0, opacity: hoveredBrand ? 1 : 0 }}
        >
          {hoveredBrand && (
            <div className="px-6 pb-6">
              <div className="max-w-2xl mx-auto bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 flex items-center gap-5">
                <img
                  loading="lazy"
                  decoding="async"
                  src={hoveredBrand.logo}
                  alt={hoveredBrand.name}
                  className="max-h-6 w-auto object-contain flex-shrink-0 grayscale"
                  style={{ maxWidth: 72 }}
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-xs text-gray-500 leading-snug">
                    <span className="font-semibold text-red-500">Problem · </span>
                    {hoveredBrand.problem}
                  </p>
                  <p className="text-xs text-gray-700 leading-snug">
                    <span className="font-semibold text-emerald-600">Result · </span>
                    {hoveredBrand.result}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-3">
              Ads that actually convert
            </h2>
            <p className="text-gray-500 text-lg">Stop guessing. Start with creative that's proven to sell.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: "🎯", title: "Made for your product", desc: "Every ad is built around your specific product, audience, and offer — not a generic template." },
              { emoji: "⚡", title: "Ready in minutes", desc: "Describe your product and target customer. Get a full set of winning ad creatives ready to launch." },
              { emoji: "📈", title: "Proven formats", desc: "We use the same ad structures that top D2C brands use to scale — hooks, overlays, social proof, and CTAs." },
            ].map(f => (
              <div key={f.title} className="bg-[#f8f6f1] rounded-[20px] p-8">
                <div className="text-3xl mb-4">{f.emoji}</div>
                <p className="font-bold text-gray-900 text-lg mb-2">{f.title}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ──────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-3">Why Grunt beats the alternatives</p>
            <h2 className="font-bold text-3xl sm:text-4xl text-white leading-tight mb-4">
              Most brands waste thousands<br className="hidden sm:block" /> before getting it right.
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Creating a high-converting ad isn't just about visuals. It's about knowing the hook structure, the psychology, the proven formats — things that take agencies years to master and cost you a fortune.
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-5 text-gray-500 font-medium w-[34%]"></th>
                  <th className="py-4 px-5 text-center text-gray-400 font-semibold w-[22%]">
                    <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">Option 1</div>
                    Production Agency
                  </th>
                  <th className="py-4 px-5 text-center text-gray-400 font-semibold w-[22%]">
                    <div className="text-xs uppercase tracking-wider mb-1 text-gray-500">Option 2</div>
                    DIY AI Tools
                  </th>
                  <th className="py-4 px-5 text-center w-[22%]" style={{ background: "rgba(247,115,42,0.12)" }}>
                    <div className="text-xs uppercase tracking-wider mb-1 text-orange-400 font-bold">Best Choice</div>
                    <span className="text-white font-bold">Grunt AI</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    label: "Cost per campaign",
                    agency: "$10,000–$50,000+",
                    diy: "$1,000s Getting It Right",
                    grunt: "Affordable Packages",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Time to first ad",
                    agency: "4–8 weeks",
                    diy: "Days to weeks of trial & error",
                    grunt: "Minutes",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Ad strategy knowledge needed",
                    agency: "None (but briefs take time)",
                    diy: "A lot — hooks, structure, copy",
                    grunt: "Zero — we handle it",
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Proven winning formats",
                    agency: "Maybe",
                    diy: "❌ You have to figure it out",
                    grunt: "✅ Built-in",
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Hook + copy included",
                    agency: "✅ But costs extra",
                    diy: "❌ You write it yourself",
                    grunt: "✅ Fully generated",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Looks real to viewers?",
                    agency: "Yes, but costs a fortune",
                    diy: "❌ Obviously AI-generated",
                    grunt: "✅ Real-looking UGC style",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Risk of wasting ad budget",
                    agency: "High — no performance guarantee",
                    diy: "Very high — learning curve is expensive",
                    grunt: "Low — start with what works",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                  {
                    label: "Ready to launch",
                    agency: "After revisions and approvals",
                    diy: "After you figure everything out",
                    grunt: "Right now",
                    agencyBad: true,
                    diyBad: true,
                    gruntGood: true,
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 last:border-0"
                    style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}
                  >
                    <td className="py-4 px-5 text-gray-300 font-medium">{row.label}</td>
                    <td className={`py-4 px-5 text-center text-sm ${row.agencyBad ? "text-red-400" : "text-gray-400"}`}>
                      {row.agency}
                    </td>
                    <td className={`py-4 px-5 text-center text-sm ${row.diyBad ? "text-red-400" : "text-gray-400"}`}>
                      {row.diy}
                    </td>
                    <td
                      className="py-4 px-5 text-center text-sm font-semibold text-green-400"
                      style={{ background: "rgba(247,115,42,0.07)" }}
                    >
                      {row.grunt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            * Production agency estimates based on average US market rates for UGC + video ad production.
          </p>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-bold text-4xl sm:text-5xl text-gray-900 leading-tight mb-4">
            Your competitors are already<br />
            <span className="text-orange-500">running winning ads.</span>
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Get creatives that convert — built around your brand, ready to go live today.
          </p>
          <Button
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
            className="bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-full px-10 py-3 text-base font-semibold"
          >
            Create my ads now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
