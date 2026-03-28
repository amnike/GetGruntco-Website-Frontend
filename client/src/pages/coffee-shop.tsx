import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Zap, Wallet, Gift, ShoppingBag, Star, Bell, Smartphone } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import appScreenshot1 from "@assets/image_1_1774540818998.png";
import appScreenshot2 from "@assets/image_2_1774540819000.png";
import appScreenshot3 from "@assets/image_3_1774540819000.png";
import appScreenshot4 from "@assets/image_4_1774540819001.png";
import appScreenshot5 from "@assets/image_5_1774540819001.png";

const PROMPTS = [
  "Loyalty rewards for my café",
  "Preloaded wallet for regulars",
  "Mobile pre-orders for my coffee shop",
  "Digital gift cards for my café",
  "Push rewards on slow days",
];

function HeroPromptBox() {
  const [animText, setAnimText] = useState("");
  const [userText, setUserText] = useState("");
  const [focused, setFocused] = useState(false);
  const r = useRef({ exIdx: 0, deleting: false, text: "" });

  const handleSubmit = () => {
    const params = new URLSearchParams({ source: "coffee-shop" });
    if (userText.trim()) params.set("prompt", userText.trim());
    window.open(`https://app.getgrunt.co/?${params.toString()}`, "_blank");
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = r.current;
      const target = PROMPTS[s.exIdx];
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
          s.exIdx = (s.exIdx + 1) % PROMPTS.length;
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
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">What does your coffee shop need?</p>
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
            Build It
          </button>
        </div>
      </div>
    </div>
  );
}

function AppBuilderMockup() {
  const prompts = [
    "loyalty rewards for my café",
    "preloaded wallet for my regulars",
    "mobile pre-orders for pickup",
    "digital gift cards customers can buy",
    "push rewards on my slow days",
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
    { step: "Loyalty stamp & points system", done: true },
    { step: "Preloaded wallet + Stripe payments", done: true },
    { step: "Mobile ordering flow", done: true },
    { step: "Push notifications & rewards", done: false },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex" style={{ minHeight: 380 }}>
      <div className="w-36 flex-shrink-0 border-r border-gray-100 bg-gray-50 py-4 px-3 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="w-5 h-5 rounded-full bg-orange-400 flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">G</span>
          </div>
          <span className="text-gray-800 text-[11px] font-bold">grunt</span>
        </div>
        <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1">My App</p>
        {["Home", "Order"].map((item) => (
          <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-gray-300" />
            {item}
          </div>
        ))}
        <div className="text-[10px] text-orange-700 font-semibold bg-orange-50 py-0.5 px-1.5 rounded flex items-center gap-1">
          <div className="w-2 h-2 rounded-sm bg-orange-400" />
          ☕ Coffee Shop
        </div>
        <p className="text-[9px] text-gray-400 uppercase tracking-wider mt-2 mb-1">Features</p>
        {["Loyalty", "Gift Cards", "Wallet"].map((item) => (
          <div key={item} className="text-[10px] text-gray-500 py-0.5 px-1.5 rounded flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm bg-gray-300" />
            {item}
          </div>
        ))}
      </div>

      <div className="flex-1 px-5 py-5 flex flex-col">
        <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-700 text-[10px] font-medium px-3 py-1 rounded-full mb-3 self-start">
          <span>☕</span> Building your coffee shop app
        </div>

        <p className="text-gray-700 text-[11px] font-medium mb-1.5">I need an app that has</p>
        <div className="w-full border-b-2 border-orange-400 pb-1 mb-3 flex items-center gap-0.5" style={{ minHeight: 22 }}>
          <span className="text-gray-700 text-[11px]">{displayed}</span>
          <span className="inline-block w-0.5 h-3.5 bg-orange-500 animate-pulse ml-0.5" />
        </div>

        <div className="w-full bg-orange-500 text-white text-[11px] font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1 mb-4">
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

const FEATURES = [
  { icon: Wallet,     title: "Preloaded Funds",   line: "Customers pay you before they walk in. You keep any unused balance." },
  { icon: Gift,       title: "Gift Cards",         line: "Every gift card sold is a guaranteed sale — often to a brand new customer." },
  { icon: ShoppingBag,title: "Mobile Pre-Orders",  line: "More orders per hour. No extra staff. Higher average spend." },
  { icon: Star,       title: "Loyalty Points",     line: "A regular who visits 3x a week spends $780 a year. Points keep them choosing you." },
  { icon: Bell,       title: "Push Rewards",       line: "Fill your slowest hour with a single offer. You control who gets it." },
  { icon: Smartphone, title: "Launch New Products",  line: "Prompt a seasonal drink or new item and push it to every customer's phone in seconds." },
];

const FAQ_ITEMS = [
  { q: "Do I need to know how to code?", a: "No. Describe what you want and Grunt builds it. Most coffee shop apps go live the same day." },
  { q: "How do customers access it?", a: "A link — no download, no app store. Put it on a QR code at the counter and they're in instantly." },
  { q: "Does it handle real payments?", a: "Yes. Preloaded funds, gift cards, and orders all go through Stripe — same as Amazon and Shopify." },
  { q: "How much does it cost?", a: "$99/mo flat. No setup fee, no commission on sales, no contract. Cancel anytime." },
  { q: "Can I send offers to customers?", a: "Yes. Push rewards, double-points days, or any offer — directly to your customers from a simple dashboard." },
];

export default function CoffeeShop() {
  const [showModal, setShowModal] = useState(false);

  useSEO({
    title: "Mobile App for Coffee Shops | Grunt",
    description: "Your own branded coffee shop app — loyalty points, gift cards, mobile orders, preloaded funds, and rewards. Live in 90 minutes. $99/mo.",
    keywords: "coffee shop app, loyalty app for cafe, mobile ordering coffee, gift cards coffee shop",
    path: "/coffee-shop",
  });

  return (
    <div className="min-h-screen overflow-x-hidden" dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
              ☕ Built for Coffee Shops
            </div>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-5">
            Give your regulars
            <span className="block text-orange-500">their own app.</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
            Loyalty. Gift cards. Mobile orders. Preloaded funds. Rewards. Live in 90 minutes — $99/mo.
          </p>
          <HeroPromptBox />
          <Button variant="outline" onClick={() => setShowModal(true)} className="rounded-full px-8 border-gray-300">
            Speak to an expert
          </Button>
        </div>
      </section>

      {/* Mockup + bullets */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">
                Built for your shop.<br />Ready in 90 minutes.
              </h2>
              <div className="space-y-4">
                {[
                  "Your logo, your colours, your name",
                  "No app store — customers get a link",
                  "Payments built in via Stripe",
                  "WhatsApp order notifications",
                  "Cancel anytime",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-600 text-xs font-bold">✓</span>
                    </div>
                    <p className="text-gray-700">{point}</p>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Get My Coffee Shop App
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ height: 420 }}>
              <AppBuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Screenshot marquee */}
      <section className="pt-16 pb-0 px-4 sm:px-8 bg-[#f8f6f1] overflow-hidden">
        <p className="text-center text-xs text-gray-400 uppercase tracking-widest font-medium mb-10">What your app could look like</p>
        <style>{`
          @keyframes cs-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          .cs-track { display: flex; width: max-content; animation: cs-scroll 22s linear infinite; }
          .cs-track:hover { animation-play-state: paused; }
        `}</style>
        <div className="overflow-hidden" style={{ height: 390 }}>
          <div className="cs-track gap-4 flex items-end">
            {[0, 1].flatMap((g) =>
              [appScreenshot1, appScreenshot2, appScreenshot3, appScreenshot4, appScreenshot5].map((src, i) => (
                <div key={`${g}-${i}`} className="flex-shrink-0 rounded-t-[28px] overflow-hidden shadow-xl" style={{ width: 220 }}>
                  <img loading="eager" src={src} alt={`App ${i + 1}`} className="w-full block h-auto" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Feature cards — short */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">Everything in one app.</h2>
            <p className="text-gray-500 text-lg">Each feature built to make you more money.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-[#f8f6f1] rounded-[20px] p-6">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-semibold text-gray-900 mb-1">{f.title}</p>
                <p className="text-sm text-gray-500">{f.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark pricing */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-orange-400 mb-4 tracking-wide">Coffee Shop App Plan</p>
          <h2 className="font-bold tracking-tight text-4xl sm:text-5xl text-white leading-tight mb-4">
            Skip the developer.<br /><span className="text-orange-400">$99 a month.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">No setup fee. No commission. Cancel anytime.</p>

          <div className="bg-white/5 border border-white/10 rounded-[20px] overflow-hidden mb-8">
            <div className="grid grid-cols-3 border-b border-white/10">
              <div className="py-4 px-5" />
              <div className="py-4 px-5 text-center border-l border-white/10">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Custom Developer</p>
              </div>
              <div className="py-4 px-5 text-center border-l border-white/10 bg-white/5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Grunt</p>
              </div>
            </div>
            {[
              { label: "Cost",           dev: "$10,000 – $50k+",  grunt: "$99/mo" },
              { label: "Time to launch", dev: "3 – 6 months",     grunt: "90 minutes" },
              { label: "Updates",        dev: "Pay & wait",       grunt: "Request anytime" },
              { label: "Commitment",     dev: "Locked in",        grunt: "Cancel anytime" },
            ].map(({ label, dev, grunt }, i) => (
              <div key={label} className={`grid grid-cols-3 ${i < 3 ? "border-b border-white/10" : ""}`}>
                <div className="py-4 px-5"><p className="text-gray-400 text-sm">{label}</p></div>
                <div className="py-4 px-5 text-center border-l border-white/10"><p className="text-red-400 text-sm font-medium">{dev}</p></div>
                <div className="py-4 px-5 text-center border-l border-white/10 bg-white/5"><p className="text-emerald-400 text-sm font-semibold">{grunt}</p></div>
              </div>
            ))}
          </div>

          <Button
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
            className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-10 py-3 text-base font-semibold"
          >
            Get Started — $99/mo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">Common questions</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-gray-100 rounded-[16px] px-6 overflow-hidden">
                <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 leading-relaxed">{item.a}</AccordionContent>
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
          <p className="text-gray-500 text-lg mb-8">Live in 90 minutes. $99/mo. No contract.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => window.open("https://app.getgrunt.co/", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base">
              Get My Coffee Shop App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => setShowModal(true)} className="rounded-full px-8 py-3 text-base border-gray-300">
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
