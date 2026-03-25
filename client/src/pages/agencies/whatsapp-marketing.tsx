import { useState, useEffect } from "react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Plus, Brain, FileText, Link2, ShoppingBag, Gauge, Zap, Phone, Wifi, Send, TrendingUp, Clock, Users, DollarSign, SmilePlus, MessageSquare, Eye, Megaphone, Image, Gift, Calendar } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const SAMPLE_MESSAGES = [
  {
    style: "Promotional",
    message: "Hey Sarah! 🌟 Glow Beauty just dropped 3 new products — and you get first access before anyone else. Tap to see what's new!",
  },
  {
    style: "Re-engagement",
    message: "We miss you at Glow Beauty! 💕 It's been a while — here's 25% off your next order. Code: WELCOME25",
  },
  {
    style: "Post-purchase",
    message: "Hi Sarah! How are you liking your Vitamin C Serum? 🧴 Customers who love it also swear by our Hyaluronic Mist — want to see it?",
  },
];

function Step1ClientProfile() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [nameTyped, setNameTyped] = useState("");
  const fullName = "Glow Beauty";

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let charIndex = 0;

    const runCycle = () => {
      if (cancelled) return;
      setNameTyped("");
      setMsgIndex(0);
      charIndex = 0;

      const typeInterval = setInterval(() => {
        if (cancelled) return;
        charIndex++;
        setNameTyped(fullName.slice(0, charIndex));
        if (charIndex >= fullName.length) {
          clearInterval(typeInterval);
          timers.push(setTimeout(() => { if (!cancelled) setMsgIndex(1); }, 3000));
          timers.push(setTimeout(() => { if (!cancelled) setMsgIndex(2); }, 6000));
          timers.push(setTimeout(() => { if (!cancelled) setMsgIndex(0); }, 9000));
          timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, 11000));
        }
      }, 80);
      timers.push(typeInterval as unknown as ReturnType<typeof setTimeout>);
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  const current = SAMPLE_MESSAGES[msgIndex];

  return (
    <div className="grid lg:grid-cols-2 gap-4 md:gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Client Profile</span>
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Business Name</label>
            <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-200 text-sm font-medium text-gray-900 min-h-[36px]">
              {nameTyped}<span className="animate-pulse text-gray-400">|</span>
            </div>
          </div>
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Industry</label>
            <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-200 text-sm text-gray-700">Skincare & Beauty</div>
          </div>
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">WhatsApp Number</label>
            <div className="bg-gray-50 rounded-lg px-3 py-2.5 border border-gray-200 text-sm text-gray-700">+1 (555) 012-3456</div>
          </div>
          <div>
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Message Type</label>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-1">
              {SAMPLE_MESSAGES.map((m, i) => (
                <span
                  key={m.style}
                  className={`text-[10px] px-2 sm:px-2.5 py-1.5 rounded-full font-medium transition-all ${
                    i === msgIndex ? 'bg-gray-900 text-white shadow-sm' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {m.style}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          <div className="bg-[#075E54] text-white px-3 md:px-4 py-2 md:py-2.5 flex items-center gap-2">
            <SiWhatsapp className="w-4 h-4 text-green-300" />
            <span className="text-xs font-semibold truncate">{nameTyped || "..."}</span>
          </div>
          <div className="p-3 md:p-4 min-h-[160px] md:min-h-[180px] flex flex-col justify-end space-y-2 transition-all duration-500">
            <div className="flex justify-end">
              <div className="max-w-[90%] md:max-w-[85%] px-3 py-2 rounded-2xl rounded-tr-sm bg-[#DCF8C6] text-gray-800 text-xs md:text-sm shadow-sm leading-snug">
                {current.message}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const KNOWLEDGE_SOURCES = [
  { icon: ShoppingBag, label: "Product Catalog", detail: "142 products synced", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Gift, label: "Promotions & Offers", detail: "Active discounts loaded", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: FileText, label: "Brand Guidelines", detail: "brand-voice.pdf", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: Users, label: "Customer Segments", detail: "8,200 contacts imported", color: "text-green-600", bg: "bg-green-50" },
];

function Step2TeachAgent() {
  const [loadedSources, setLoadedSources] = useState(0);
  const [confidence, setConfidence] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      if (cancelled) return;
      setLoadedSources(0);
      setConfidence(0);

      KNOWLEDGE_SOURCES.forEach((_, i) => {
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setLoadedSources(i + 1);
          setConfidence([28, 52, 71, 94][i]);
        }, (i + 1) * 1800));
      });

      timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, KNOWLEDGE_SOURCES.length * 1800 + 3000));
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-4 md:gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-4 h-4 text-purple-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Campaign Knowledge Base</span>
        </div>
        <div className="space-y-2">
          {KNOWLEDGE_SOURCES.map((src, i) => {
            const Icon = src.icon;
            const loaded = i < loadedSources;
            return (
              <div
                key={src.label}
                className={`rounded-xl p-3 border flex items-center gap-3 transition-all duration-700 ${
                  loaded ? `${src.bg} border-gray-200 shadow-sm` : 'border-dashed border-gray-200 opacity-40'
                }`}
                style={{ transform: loaded ? 'translateY(0)' : 'translateY(8px)', opacity: loaded ? 1 : 0.3 }}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${loaded ? src.bg : 'bg-gray-100'}`}>
                  <Icon className={`w-4 h-4 ${loaded ? src.color : 'text-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium ${loaded ? 'text-gray-900' : 'text-gray-400'}`}>{src.label}</p>
                  <p className="text-[10px] text-gray-400 truncate">{src.detail}</p>
                </div>
                {loaded && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Gauge className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Campaign Readiness</span>
        </div>
        <div className="flex items-center justify-center py-3 md:py-4">
          <div className="relative w-28 h-28 md:w-32 md:h-32">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="56" fill="none" stroke="#f3f4f6" strokeWidth="10" />
              <circle cx="64" cy="64" r="56" fill="none" stroke={confidence >= 70 ? "#10b981" : "#f59e0b"} strokeWidth="10" strokeDasharray={`${confidence * 3.52} 352`} strokeLinecap="round" className="transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900">{confidence}%</span>
              <span className="text-[9px] text-gray-400">Ready</span>
            </div>
          </div>
        </div>
        <p className="text-xs text-center text-gray-500 mt-2">
          {confidence < 50 && "Add more sources to personalize campaigns..."}
          {confidence >= 50 && confidence < 75 && "Campaigns will feel personal and relevant."}
          {confidence >= 75 && "Agent can personalize messages for 94% of customer segments."}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-gray-900">{loadedSources}</p>
            <p className="text-[9px] text-gray-400">Sources loaded</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-gray-900">{Math.min(8200, loadedSources * 2050).toLocaleString()}</p>
            <p className="text-[9px] text-gray-400">Contacts reachable</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const CAMPAIGN_TYPES = [
  {
    trigger: "Flash sale campaign",
    messages: [
      { from: "agent", text: "🔥 FLASH SALE at Glow Beauty!\n\n40% off our best-selling Vitamin C Serum — today only.\n\nYour price: $27 (was $45)" },
    ],
    quickReplies: ["Shop now", "See all deals", "Remind me later"],
    card: { type: "product", name: "Vitamin C Serum", price: "$27", originalPrice: "$45", img: "🧴" },
  },
  {
    trigger: "New arrivals announcement",
    messages: [
      { from: "agent", text: "Hey Sarah! 🌟\n\nGlow Beauty just launched 3 new products and you get to see them first." },
    ],
    quickReplies: ["Show me", "Not now"],
    carousel: [
      { name: "Hyaluronic Mist", price: "$32", emoji: "💧" },
      { name: "Glow Drops", price: "$38", emoji: "✨" },
      { name: "Night Repair", price: "$55", emoji: "🌙" },
    ],
  },
  {
    trigger: "Win-back inactive customers",
    messages: [
      { from: "agent", text: "We miss you at Glow Beauty! 💕\n\nIt's been 60 days — here's 25% off your next order.\n\nCode: COMEBACK25" },
      { from: "customer", text: "Oh that's nice! What's new?" },
      { from: "agent", text: "Glad you asked! Our new Snail Mucin Set is everyone's obsession right now 🐌" },
    ],
    quickReplies: ["Use my code", "Show me the set", "Unsubscribe"],
  },
];

function Step3Playbook() {
  const [activeCampaign, setActiveCampaign] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveCampaign((p) => (p + 1) % CAMPAIGN_TYPES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const current = CAMPAIGN_TYPES[activeCampaign];

  return (
    <div className="grid lg:grid-cols-2 gap-4 md:gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Megaphone className="w-4 h-4 text-purple-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Campaign Playbook</span>
        </div>
        <div className="space-y-2">
          {CAMPAIGN_TYPES.map((c, i) => (
            <div
              key={c.trigger}
              className={`rounded-xl px-3 md:px-3.5 py-2.5 md:py-3 border cursor-pointer transition-all duration-300 ${
                i === activeCampaign ? 'bg-purple-50 border-purple-200 shadow-sm' : 'border-gray-100 opacity-60 hover:opacity-80'
              }`}
              onClick={() => setActiveCampaign(i)}
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${i === activeCampaign ? 'bg-purple-500' : 'bg-gray-300'}`} />
                <span className={`text-xs font-medium ${i === activeCampaign ? 'text-gray-900' : 'text-gray-500'}`}>{c.trigger}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <Plus className="w-3 h-3" />
            <span>Add campaign type...</span>
          </div>
        </div>
      </div>

      <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        <div className="bg-[#075E54] text-white px-3 md:px-4 py-2 md:py-2.5 flex items-center gap-2">
          <SiWhatsapp className="w-4 h-4 text-green-300 flex-shrink-0" />
          <span className="text-xs font-semibold truncate">Campaign Preview</span>
          <span className="ml-auto text-[10px] text-purple-300 flex-shrink-0 hidden sm:inline">{current.trigger}</span>
        </div>
        <div className="p-3 md:p-4 space-y-2 min-h-[200px] md:min-h-[240px] flex flex-col justify-end">
          {current.messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "agent" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[88%] md:max-w-[82%] px-3 py-2 rounded-2xl text-xs md:text-sm shadow-sm whitespace-pre-line leading-snug ${
                msg.from === "agent" ? "bg-[#DCF8C6] text-gray-800 rounded-tr-sm" : "bg-white text-gray-800 rounded-tl-sm"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {"card" in current && current.card && (
            <div className="flex justify-end">
              <div className="max-w-[82%] bg-white rounded-2xl rounded-tr-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="bg-gray-50 p-2.5 md:p-3 text-center text-2xl md:text-3xl">{current.card.img}</div>
                <div className="p-2 md:p-2.5">
                  <p className="text-xs font-semibold text-gray-900">{current.card.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-sm font-bold text-emerald-600">{current.card.price}</span>
                    <span className="text-[10px] text-gray-400 line-through">{current.card.originalPrice}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {"carousel" in current && current.carousel && (
            <div className="flex gap-1.5 md:gap-2 overflow-x-auto pb-1">
              {current.carousel.map((item) => (
                <div key={item.name} className="min-w-[80px] md:min-w-[100px] bg-white rounded-xl shadow-sm border border-gray-100 p-1.5 md:p-2 text-center flex-shrink-0">
                  <div className="text-xl md:text-2xl mb-1">{item.emoji}</div>
                  <p className="text-[9px] md:text-[10px] font-semibold text-gray-800">{item.name}</p>
                  <p className="text-[9px] md:text-[10px] text-emerald-600 font-bold">{item.price}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-1.5 flex-wrap mt-1">
            {current.quickReplies.map((r) => (
              <span key={r} className="text-[10px] md:text-[11px] bg-white border border-emerald-200 text-emerald-700 px-2 md:px-2.5 py-1 rounded-full shadow-sm">{r}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const CONNECTION_STEPS_DATA = [
  { label: "Phone Number", status: "+1 (555) 012-3456" },
  { label: "Verified", status: "Meta verified" },
  { label: "Connected", status: "API linked" },
  { label: "Live", status: "Ready to broadcast" },
];

function Step4ConnectGoLive() {
  const [activeStep, setActiveStep] = useState(0);
  const [testSent, setTestSent] = useState(false);
  const [testMessages, setTestMessages] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      if (cancelled) return;
      setActiveStep(0);
      setTestSent(false);
      setTestMessages(0);

      CONNECTION_STEPS_DATA.forEach((_, i) => {
        timers.push(setTimeout(() => { if (!cancelled) setActiveStep(i); }, (i + 1) * 1500));
      });

      timers.push(setTimeout(() => {
        if (cancelled) return;
        setTestSent(true);
        [1, 2, 3].forEach((m, i) => {
          timers.push(setTimeout(() => { if (!cancelled) setTestMessages(m); }, (i + 1) * 1000));
        });
      }, CONNECTION_STEPS_DATA.length * 1500 + 1000));

      timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, CONNECTION_STEPS_DATA.length * 1500 + 6000));
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  const testConvo = [
    { from: "agent", text: "🔥 FLASH SALE at Glow Beauty! 40% off our Vitamin C Serum — today only." },
    { from: "customer", text: "Ooh yes! How do I order?" },
    { from: "agent", text: "Here's your link — your discount is already applied! 🧴" },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-4 md:gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4 md:mb-5">
          <Wifi className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">WhatsApp Business API</span>
        </div>
        <div className="space-y-3">
          {CONNECTION_STEPS_DATA.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                i <= activeStep ? 'bg-emerald-100' : 'bg-gray-100'
              }`}>
                {i <= activeStep
                  ? <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-600" />
                  : <div className="w-2 h-2 rounded-full bg-gray-300" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition-colors ${i <= activeStep ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                {i <= activeStep && <p className="text-[10px] text-gray-400 truncate">{step.status}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 md:mt-5 pt-3 md:pt-4 border-t border-gray-100">
          <div className={`flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 rounded-xl transition-all ${
            testSent ? 'bg-emerald-50 border border-emerald-200' : 'bg-gray-100 border border-gray-200'
          }`}>
            <Send className={`w-4 h-4 flex-shrink-0 ${testSent ? 'text-emerald-600' : 'text-gray-400'}`} />
            <span className={`text-xs font-medium ${testSent ? 'text-emerald-700' : 'text-gray-500'}`}>
              {testSent ? 'Test broadcast sent!' : 'Send test broadcast...'}
            </span>
            {testSent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto flex-shrink-0" />}
          </div>
        </div>
      </div>

      <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        <div className="bg-[#075E54] text-white px-3 md:px-4 py-2 md:py-2.5 flex items-center gap-2">
          <SiWhatsapp className="w-4 h-4 text-green-300 flex-shrink-0" />
          <span className="text-xs font-semibold">Test Broadcast</span>
          <span className="ml-auto text-[10px] text-green-200 flex-shrink-0">Glow Beauty</span>
        </div>
        <div className="p-3 md:p-4 space-y-2 min-h-[160px] md:min-h-[200px] flex flex-col justify-end">
          {!testSent && (
            <div className="text-center py-6 md:py-8">
              <Phone className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <p className="text-xs text-gray-500">Click "Send test broadcast" to preview</p>
            </div>
          )}
          {testSent && testConvo.slice(0, testMessages).map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "agent" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[88%] md:max-w-[82%] px-3 py-2 rounded-2xl text-xs md:text-sm shadow-sm whitespace-pre-line leading-snug ${
                msg.from === "agent" ? "bg-[#DCF8C6] text-gray-800 rounded-tr-sm" : "bg-white text-gray-800 rounded-tl-sm"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step5Dashboard() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((p) => (p + 1) % 20), 500);
    return () => clearInterval(timer);
  }, []);

  const sent = Math.min(8200, Math.floor(elapsed * 430));
  const opened = Math.min(98, Math.floor(elapsed * 5.2));
  const replied = Math.min(42, Math.floor(elapsed * 2.2));
  const revenue = Math.min(12400, Math.floor(elapsed * 650));

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
          <span className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Glow Beauty — Command Center</span>
        </div>
        <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold flex-shrink-0">Campaign Live</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-4 md:mb-5">
        <div className="bg-gray-50 rounded-xl p-2.5 md:p-3.5 text-center">
          <Send className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400 mx-auto mb-1" />
          <p className="text-lg md:text-xl font-bold text-gray-900">{sent.toLocaleString()}</p>
          <p className="text-[8px] md:text-[9px] text-gray-400">Messages sent</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5 md:p-3.5 text-center">
          <Eye className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-500 mx-auto mb-1" />
          <p className="text-lg md:text-xl font-bold text-gray-900">{opened}%</p>
          <p className="text-[8px] md:text-[9px] text-gray-400">Open rate</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5 md:p-3.5 text-center">
          <MessageSquare className="w-3.5 h-3.5 md:w-4 md:h-4 text-purple-500 mx-auto mb-1" />
          <p className="text-lg md:text-xl font-bold text-gray-900">{replied}%</p>
          <p className="text-[8px] md:text-[9px] text-gray-400">Reply rate</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5 md:p-3.5 text-center">
          <DollarSign className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg md:text-xl font-bold text-emerald-600">${revenue.toLocaleString()}</p>
          <p className="text-[8px] md:text-[9px] text-gray-400">Revenue</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
        <div className="bg-gray-50 rounded-xl p-3">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Campaign performance</span>
          <div className="mt-2 space-y-1.5">
            {[
              { name: "Flash Sale", sent: "8.2k", revenue: "$8,400", status: "Live" },
              { name: "New Arrivals", sent: "6.1k", revenue: "$3,200", status: "Live" },
              { name: "Win-back", sent: "2.4k", revenue: "$800", status: "Scheduled" },
            ].map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="min-w-0">
                  <span className="text-[10px] font-medium text-gray-800">{c.name}</span>
                  <span className="text-[9px] text-gray-400 ml-1 hidden sm:inline">· {c.sent} sent</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-[10px] font-bold text-emerald-600">{c.revenue}</span>
                  <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-semibold ${c.status === 'Live' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Top converting messages</span>
          <div className="mt-2 space-y-1.5">
            {[
              { msg: "Flash sale 40% off", conv: "18%" },
              { msg: "New arrivals first access", conv: "12%" },
              { msg: "Come back + 25% code", conv: "8%" },
              { msg: "Post-purchase upsell", conv: "6%" },
            ].map((m) => (
              <div key={m.msg} className="flex items-center justify-between">
                <span className="text-[10px] text-gray-700 truncate max-w-[70%]">{m.msg}</span>
                <span className="text-[10px] font-bold text-gray-900">{m.conv}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STAGES = [
  { num: "01", title: "Who's the client?", subtitle: "Set up client profile and campaign tone." },
  { num: "02", title: "Teach the agent", subtitle: "Feed it products, promos, and customer data." },
  { num: "03", title: "Design the campaign", subtitle: "Build message flows with product cards and quick replies." },
  { num: "04", title: "Connect & go live", subtitle: "Link WhatsApp Business API and test the broadcast." },
  { num: "05", title: "Your command center", subtitle: "Track opens, replies, and revenue in real time." },
];

export default function AgencyWhatsAppMarketing() {
  const [showModal, setShowModal] = useState(false);
  useSEO({ title: "WhatsApp Marketing Automation for Agencies | Grunt", description: "Run WhatsApp campaigns that get 80%+ open rates. Grunt automates promotions, re-engagement, and follow-ups for your agency clients.", keywords: "WhatsApp marketing automation, WhatsApp campaigns, WhatsApp broadcast AI, agency marketing tool", path: "/agencies/whatsapp-marketing" });

  const stageComponents = [
    <Step1ClientProfile key="s1" />,
    <Step2TeachAgent key="s2" />,
    <Step3Playbook key="s3" />,
    <Step4ConnectGoLive key="s4" />,
    <Step5Dashboard key="s5" />,
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-28 md:pt-32 pb-12 md:pb-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs md:text-sm uppercase tracking-wider text-gray-500 mb-3 md:mb-4">For Agencies</p>
          <h1 className="font-bold tracking-tight text-3xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-4 md:mb-6">
            Build WhatsApp campaigns
            <span className="block text-gray-400 italic">for your clients.</span>
          </h1>
          <p className="text-base md:text-xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto">
            We're the infrastructure. You build and deploy WhatsApp marketing campaigns for your clients — and grow their revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setShowModal(true)} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Speak to an expert
            </Button>
          </div>
        </div>
      </section>

      <section className="pt-10 md:pt-16 pb-0 px-4 md:px-8" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-2xl md:text-4xl text-gray-900">
            Deploy WhatsApp marketing agents for your clients
            <span className="text-gray-400 italic"> in seconds.</span>
          </h2>
        </div>
      </section>

      {STAGES.map((stage, i) => {
        const isEven = i % 2 === 0;
        return (
          <section
            key={stage.num}
            className="py-12 md:py-20 px-4 md:px-8"
            style={{ backgroundColor: isEven ? "#ffffff" : "#f8f6f1" }}
          >
            <div className="max-w-6xl mx-auto">
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start`}>
                <div className={`lg:col-span-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className={`${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                    <span className="inline-block font-mono text-[10px] md:text-xs bg-gray-900 text-white px-2.5 py-1 rounded-full mb-3 md:mb-4">{stage.num}</span>
                    <h2 className="font-bold tracking-tight text-2xl md:text-3xl lg:text-4xl text-gray-900 mb-2 md:mb-3">
                      {stage.title}
                    </h2>
                    <p className="text-sm md:text-base text-gray-500">{stage.subtitle}</p>
                  </div>
                </div>
                <div className={`lg:col-span-8 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  {stageComponents[i]}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-12 md:py-20 px-4 md:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
            <div className="lg:col-span-4 lg:order-2">
              <div className="lg:text-right">
                <span className="inline-block font-mono text-[10px] md:text-xs bg-emerald-600 text-white px-2.5 py-1 rounded-full mb-3 md:mb-4">Billing</span>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl lg:text-4xl text-gray-900 mb-2 md:mb-3">
                  You control the billing.
                </h2>
                <p className="text-sm md:text-base text-gray-500 mb-4">
                  Create packages, set your own prices, and charge your clients monthly. You keep the margin — we stay in the background.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600 lg:justify-end">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Create unlimited packages</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600 lg:justify-end">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Set your own monthly price</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600 lg:justify-end">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Bill clients directly</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600 lg:justify-end">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>White-label — your brand, not ours</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="lg:col-span-8 lg:order-1">
              <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4 md:mb-5">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Your packages</span>
                  <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">3 active</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: "Starter", price: "$497", features: ["1 campaign agent", "1,000 messages/mo", "Basic analytics"], popular: false },
                    { name: "Growth", price: "$997", features: ["3 campaign agents", "5,000 messages/mo", "Priority support", "A/B testing"], popular: true },
                    { name: "Scale", price: "$1,997", features: ["Unlimited agents", "Unlimited messages", "Dedicated support", "Custom segments"], popular: false },
                  ].map((pkg) => (
                    <div key={pkg.name} className={`rounded-xl border p-3 md:p-4 relative ${pkg.popular ? 'border-emerald-300 bg-emerald-50/50' : 'border-gray-100 bg-gray-50'}`}>
                      {pkg.popular && <span className="absolute -top-2 left-3 text-[9px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-semibold">Most popular</span>}
                      <p className="text-xs font-semibold text-gray-900 mt-1">{pkg.name}</p>
                      <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{pkg.price}<span className="text-[10px] font-normal text-gray-400">/mo</span></p>
                      <div className="mt-2 md:mt-3 space-y-1">
                        {pkg.features.map((f) => (
                          <div key={f} className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                            <span className="text-[10px] text-gray-600">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Monthly recurring revenue</p>
                    <p className="text-lg md:text-xl font-bold text-emerald-600">$8,470/mo</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Active clients</p>
                    <p className="text-lg md:text-xl font-bold text-gray-900">12</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-bold tracking-tight text-xl md:text-3xl text-gray-900">
              You build. You deploy. You bill.
              <span className="text-gray-400 italic"> We're the infra.</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-3 md:p-5 text-center shadow-sm">
              <Eye className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto mb-1.5 md:mb-2" />
              <p className="text-lg md:text-2xl font-bold text-gray-900">98%</p>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">Open rate</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-3 md:p-5 text-center shadow-sm">
              <MessageSquare className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto mb-1.5 md:mb-2" />
              <p className="text-lg md:text-2xl font-bold text-gray-900">45%</p>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">Reply rate</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-3 md:p-5 text-center shadow-sm">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mx-auto mb-1.5 md:mb-2" />
              <p className="text-lg md:text-2xl font-bold text-gray-900">12×</p>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1">ROI vs email</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-2xl md:text-4xl text-gray-900 mb-4">
            Start building campaigns for your clients.
          </h2>
          <p className="text-gray-600 mb-6 md:mb-8 max-w-xl mx-auto text-sm md:text-base">
            Deploy your first WhatsApp marketing campaign in minutes. We handle the infrastructure — you handle the client relationship.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setShowModal(true)} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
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
