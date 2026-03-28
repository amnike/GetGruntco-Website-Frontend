import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Wallet, Gift, ShoppingBag, Star, Bell, TrendingUp, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import appLogo1 from "@assets/Tazikis_Logo-Blue_1774436706234.png";
import appLogo2 from "@assets/image_1774437601572.png";
import appLogo3 from "@assets/45066honeygrow-wordmark_black_R_1774437134740.png";
import appLogo4 from "@assets/TG-New-Logo_Transparent-Background_1200x300px_(1)_1774437210250.webp";
import appLogo5 from "@assets/lLXakZdwSQ6uVE7qz82h_pbklogo1_1774437273972.png";
import appLogo6 from "@assets/logo-w-pink_1774437390919.png";
import appLogo7 from "@assets/mellow_mushroom-logo_brandlogos.net_bhbtr_1774436994701.png";
import velvetTacoPhoto from "@assets/image_1774438446763.png";

type AppBrand = {
  logo: string;
  name: string;
  ios?: string;
  android?: string;
  href?: string;
  darkBg?: boolean;
};

const APP_BRANDS: AppBrand[] = [
  { logo: appLogo1, name: "Tazikis",         ios: "https://apps.apple.com/us/app/tazikis-cafe/id767108890",        android: "https://play.google.com/store/apps/details?id=com.togoorder.tazikis" },
  { logo: appLogo2, name: "B.Good",          ios: "https://apps.apple.com/us/app/bgood/id1017305984",              android: "https://play.google.com/store/apps/details?id=com.beengo.bgood&hl=en_US", darkBg: true },
  { logo: appLogo3, name: "Honeygrow",       ios: "https://apps.apple.com/us/app/honeygrow/id1391932075",          android: "https://play.google.com/store/apps/details?id=com.honeygrow.hgmg.android.app" },
  { logo: appLogo4, name: "Tender Greens",   ios: "https://apps.apple.com/us/app/tender-greens",                  android: "https://play.google.com/store/apps/details?id=com.punchh.tendergreens&pcampaignid=web_share", darkBg: true },
  { logo: appLogo5, name: "Protein Bar",     ios: "https://itunes.apple.com/us/app/protein-bar/id781540729?mt=8", android: "https://play.google.com/store/apps/details?id=com.ce.android.brand.proteinbar" },
  { logo: appLogo6, name: "Velvet Taco",     ios: "https://apps.apple.com/us/app/velvet-taco/id1245219744",       android: "https://play.google.com/store/apps/details?id=com.olo.velvettaco", darkBg: true },
  { logo: appLogo7, name: "Mellow Mushroom", href: "https://www.mellowmushroom.com/", darkBg: true },
];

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

const FEATURES = [
  {
    icon: Wallet,
    title: "Preloaded Funds",
    hook: "Customers pay you before they even walk in.",
    body: "When someone loads $50 onto their account, that money is yours now — not when they spend it, now. If they ever forget to use it, you keep it. And because they have a balance to burn through, they come back more often than customers who don't.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
  },
  {
    icon: Gift,
    title: "Digital Gift Cards",
    hook: "The easiest sale you'll ever make.",
    body: "Every gift card sold is a guaranteed future sale — often to a brand new customer. On average, people spend 20% more than the card value. Your regulars become your salespeople. They buy cards for friends, and those friends become your new regulars.",
    color: "bg-pink-50",
    iconColor: "text-pink-600",
    iconBg: "bg-pink-100",
  },
  {
    icon: ShoppingBag,
    title: "Mobile Pre-Orders",
    hook: "Serve more people without hiring more staff.",
    body: "Customers who order ahead spend more. No queue pressure means they add the pastry, the extra shot, the second drink. And because their order's ready when they arrive, you turn tables faster — more customers served per hour, same staff, same space.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    icon: Star,
    title: "Loyalty Points",
    hook: "Turn a $5 coffee into a $500 customer.",
    body: "A loyal customer who visits 3x a week spends $780 a year. A points system is what keeps them choosing you over the shop next door. It costs almost nothing to run and it's the cheapest customer retention tool you'll ever have.",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
  },
  {
    icon: Bell,
    title: "Push Rewards",
    hook: "Bring customers back on your slowest days.",
    body: "Send a reward on a Tuesday at 2pm — your quietest hour — and watch the foot traffic spike. A free drink or a double-points offer costs you pennies and fills seats that would otherwise sit empty. You control when and who gets the offer.",
    color: "bg-violet-50",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
  },
  {
    icon: TrendingUp,
    title: "Your Own Branded App",
    hook: "Stop making Starbucks look good.",
    body: "Every time a customer opens a third-party app to find a coffee shop, they might find yours — or they might find your competitor. Your own app lives on their phone, shows your logo, and sends them straight to you. No middleman, no commissions, no competition.",
    color: "bg-orange-50",
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
  },
];

const FAQ_ITEMS = [
  {
    q: "Do I need to know how to code?",
    a: "No. Grunt builds and runs everything for you. You describe what you want, we build it, and your customers use it from day one.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most coffee shop apps are live within 90 minutes of signing up. Loyalty programs, gift cards, and preloaded funds can all be set up the same day.",
  },
  {
    q: "How do customers access the app?",
    a: "They get a link — no app store, no download. You can put it on a card at the counter, a QR code on your cups, or share it on Instagram. They tap, they're in.",
  },
  {
    q: "Can I run promotions and offers?",
    a: "Yes. You can push rewards, double-points days, or exclusive offers to specific customers — all from a simple dashboard. No technical skills needed.",
  },
  {
    q: "Does it handle real payments?",
    a: "Yes. Preloaded funds, gift card purchases, and mobile orders all go through Stripe — the same payment processor used by Amazon and Shopify.",
  },
  {
    q: "How much does it cost?",
    a: "One flat fee: $99/mo. No setup costs, no per-transaction cut, no hidden fees. Cancel anytime.",
  },
  {
    q: "What if I have multiple locations?",
    a: "Grunt supports multiple locations under one app. Customers earn and spend points across all your shops.",
  },
];

export default function CoffeeShop() {
  const [showModal, setShowModal] = useState(false);
  const [pickerBrand, setPickerBrand] = useState<AppBrand | null>(null);

  useSEO({
    title: "Mobile App for Coffee Shops | Grunt",
    description: "Give your coffee shop its own branded app — preloaded funds, gift cards, mobile orders, loyalty points, and rewards. Live in 90 minutes. $99/mo.",
    keywords: "coffee shop app, loyalty app for cafe, mobile ordering coffee, gift cards coffee shop, coffee loyalty program",
    path: "/coffee-shop",
  });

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
      <section className="pt-32 pb-20 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
              ☕ Built for Coffee Shops
            </div>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Your coffee shop.<br />
            <span className="text-orange-500">Your app. Your regulars</span><br />
            — for life.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Preloaded funds. Gift cards. Mobile orders. Loyalty points. Rewards. All in one branded app — live in 90 minutes, for $99/mo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-10 text-base"
            >
              Get My Coffee Shop App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowModal(true)}
              className="rounded-full px-8 text-base border-gray-300"
            >
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      {/* Social proof logos */}
      <div style={{ backgroundColor: "#f8f6f1" }} className="pb-14">
        <p className="text-xs text-gray-400 text-center mb-5 uppercase tracking-widest font-medium">Trusted by food & beverage brands</p>
        <div className="max-w-3xl mx-auto relative overflow-hidden rounded-2xl">
          <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #f8f6f1, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #f8f6f1, transparent)" }} />
          <style>{`
            @keyframes cafe-marquee {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .cafe-marquee-track {
              display: flex;
              width: max-content;
              animation: cafe-marquee 40s linear infinite;
            }
            .cafe-marquee-track:hover { animation-play-state: paused; }
          `}</style>
          <div className="cafe-marquee-track">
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

      {/* Features — money angle */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-500 mb-3">What's inside</p>
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Five features. One goal: more revenue.
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Every feature in your app is designed to make you more money — not just look pretty.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.title}>
                <div className={`${f.color} rounded-[24px] p-7 h-full`}>
                  <div className={`w-10 h-10 rounded-xl ${f.iconBg} flex items-center justify-center mb-4`}>
                    <f.icon className={`w-5 h-5 ${f.iconColor}`} />
                  </div>
                  <p className="font-bold text-gray-900 text-lg mb-1">{f.title}</p>
                  <p className={`text-sm font-semibold ${f.iconColor} mb-3`}>{f.hook}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Us vs Them */}
      <section className="py-20 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-3">Why not just use a stamp card?</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stamp cards get lost.<br />
              <span style={{ color: "#F97316" }}>Your app stays on their phone.</span>
            </h2>
            <p className="text-gray-500 text-base max-w-md mx-auto">A paper stamp card is free to print. It also loses you money every time a customer forgets it, loses it, or walks to a competitor. Here's the difference.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-5 font-medium text-gray-400 w-1/2"></th>
                  <th className="p-5 font-semibold text-gray-900 text-center bg-amber-50 border-x border-amber-100">Your Grunt App</th>
                  <th className="p-5 font-medium text-gray-400 text-center">Stamp Card / Nothing</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Customers can't lose it or forget it",
                  "You get paid before they even visit",
                  "Send offers to bring people in on slow days",
                  "Gift cards bring in brand new customers",
                  "You see who's coming, how often, how much",
                  "Works without installing anything from an app store",
                ].map((feature, i) => (
                  <tr key={i} className="border-b border-gray-100 last:border-0">
                    <td className="p-5 text-gray-700">{feature}</td>
                    <td className="p-5 text-center bg-amber-50 border-x border-amber-100">
                      <span className="text-emerald-500 font-bold text-base">✓</span>
                    </td>
                    <td className="p-5 text-center">
                      <span className="text-gray-300 font-bold text-base">✗</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide mb-6">
              Case Study
            </div>
          </FadeIn>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                  How a café stopped losing customers to the queue
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 mt-0.5 inline-flex items-center bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full h-fit">Problem</span>
                    <p className="text-gray-500 text-base leading-relaxed">Peak hours meant 15-minute queues. Customers were walking in, seeing the line, and walking straight back out. Revenue was capped by how fast the counter could move.</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex-shrink-0 mt-0.5 inline-flex items-center bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full h-fit">Solution</span>
                    <p className="text-gray-500 text-base leading-relaxed">Mobile pre-orders. Customers place their order before they arrive, pay on the app, and pick up in under 2 minutes. Revenue per hour went up. Queue stress went down.</p>
                  </div>
                </div>
                <Button
                  onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-7 py-3"
                >
                  Get my coffee shop app
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </FadeIn>

            <FadeIn className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img loading="eager" decoding="async"
                  src={velvetTacoPhoto}
                  alt="Coffee shop app"
                  className="w-full object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-semibold">Mobile pre-orders. Less waiting. More revenue.</p>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-4 bg-gray-900 text-white rounded-2xl px-5 py-4 max-w-[220px] shadow-xl hidden lg:block">
                <p className="text-sm font-medium leading-snug">"Our busiest hour used to be our most stressful. Now it's our most profitable."</p>
                <p className="text-xs text-gray-400 mt-2">— Coffee shop owner</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Dark pricing */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-orange-400 mb-4 tracking-wide">Coffee Shop App Plan</p>
          <h2 className="font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4">
            One app.<br />
            <span className="text-orange-400">$99 a month.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            No setup fee. No commission on sales. No contract. Just your app, live, with everything your regulars need to spend more money with you.
          </p>

          <div className="bg-white/5 border border-white/10 rounded-[20px] overflow-hidden mb-8">
            <div className="grid grid-cols-3 border-b border-white/10">
              <div className="py-4 px-5 text-left" />
              <div className="py-4 px-5 text-center border-l border-white/10">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Building Your Own</p>
              </div>
              <div className="py-4 px-5 text-center border-l border-white/10 bg-white/5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Grunt</p>
              </div>
            </div>
            {[
              { label: "Cost",           dev: "$10,000 – $50k+",  grunt: "$99/mo" },
              { label: "Time to launch", dev: "3 – 6 months",     grunt: "90 minutes" },
              { label: "Updates",        dev: "Pay a developer",  grunt: "Request anytime" },
              { label: "Commitment",     dev: "Locked in",        grunt: "Cancel anytime" },
            ].map(({ label, dev, grunt }, i) => (
              <div key={label} className={`grid grid-cols-3 ${i < 3 ? "border-b border-white/10" : ""}`}>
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
            Get Started — $99/mo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="flex items-end justify-center gap-16 sm:gap-24">
            <div className="text-center">
              <p className="text-gray-500 text-sm mb-1">Building it yourself</p>
              <p className="text-3xl font-bold text-red-500 line-through opacity-80">$10,000+</p>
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
            Your regulars deserve better than a stamp card.
          </h2>
          <p className="text-gray-500 text-lg mb-8">Give them an app. Give yourself more revenue. Live in 90 minutes.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base"
            >
              Get My Coffee Shop App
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
