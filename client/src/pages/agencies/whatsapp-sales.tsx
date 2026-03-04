import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Plus, Brain, FileText, Link2, ShoppingBag, Gauge, MessageSquare, Zap, Phone, Shield, Wifi, Send, TrendingUp, Clock, Users, DollarSign, SmilePlus } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const TONES = [
  { label: "Friendly & Casual", greeting: "Hey there! 👋 Welcome to Glow Beauty! What are you looking for today? I'm here to help!", emoji: "😊" },
  { label: "Professional", greeting: "Hello, welcome to Glow Beauty. How can I assist you with our skincare products today?", emoji: "🤝" },
  { label: "Bold & Playful", greeting: "Yooo welcome to Glow Beauty! 🔥 Ready to find your next favorite product? Let's goooo", emoji: "🎯" },
];

function Step1ClientProfile() {
  const [toneIndex, setToneIndex] = useState(0);
  const [nameTyped, setNameTyped] = useState("");
  const fullName = "Glow Beauty";

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let charIndex = 0;

    const runCycle = () => {
      if (cancelled) return;
      setNameTyped("");
      setToneIndex(0);
      charIndex = 0;

      const typeInterval = setInterval(() => {
        if (cancelled) return;
        charIndex++;
        setNameTyped(fullName.slice(0, charIndex));
        if (charIndex >= fullName.length) {
          clearInterval(typeInterval);
          timers.push(setTimeout(() => { if (!cancelled) setToneIndex(1); }, 2000));
          timers.push(setTimeout(() => { if (!cancelled) setToneIndex(2); }, 4000));
          timers.push(setTimeout(() => { if (!cancelled) setToneIndex(0); }, 6000));
          timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, 8000));
        }
      }, 80);
      timers.push(typeInterval as unknown as ReturnType<typeof setTimeout>);
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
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
            <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">Brand Voice</label>
            <div className="flex gap-2 mt-1">
              {TONES.map((t, i) => (
                <button
                  key={t.label}
                  className={`text-[10px] px-2.5 py-1.5 rounded-full font-medium transition-all ${
                    i === toneIndex ? 'bg-gray-900 text-white shadow-sm' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {t.emoji} {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          <div className="bg-[#075E54] text-white px-4 py-2.5 flex items-center gap-2">
            <SiWhatsapp className="w-4 h-4 text-green-300" />
            <span className="text-xs font-semibold">{nameTyped || "..."} Agent</span>
            <span className="ml-auto text-[10px] text-green-200">Preview</span>
          </div>
          <div className="p-4 min-h-[160px] flex flex-col justify-end">
            <div className="flex justify-start">
              <div className="max-w-[85%] px-3 py-2 rounded-2xl rounded-tl-sm bg-white text-gray-800 text-sm shadow-sm leading-snug transition-all duration-500">
                {TONES[toneIndex].greeting}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">Live Preview</div>
      </div>
    </div>
  );
}

const KNOWLEDGE_SOURCES = [
  { icon: FileText, label: "Product Catalog", detail: "142 products synced", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Link2, label: "FAQ Page", detail: "glowbeauty.com/faq", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: ShoppingBag, label: "Return Policy", detail: "return-policy.pdf", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: FileText, label: "Shipping Info", detail: "shipping-zones.csv", color: "text-green-600", bg: "bg-green-50" },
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
          setConfidence([32, 58, 74, 91][i]);
        }, (i + 1) * 1800));
      });

      timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, KNOWLEDGE_SOURCES.length * 1800 + 3000));
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-4 h-4 text-purple-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agent Knowledge Base</span>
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
                <div className="flex-1">
                  <p className={`text-xs font-medium ${loaded ? 'text-gray-900' : 'text-gray-400'}`}>{src.label}</p>
                  <p className="text-[10px] text-gray-400">{src.detail}</p>
                </div>
                {loaded && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Gauge className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agent Readiness</span>
        </div>
        <div className="flex items-center justify-center py-4">
          <div className="relative w-32 h-32">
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
          {confidence < 50 && "Add more sources to improve coverage..."}
          {confidence >= 50 && confidence < 75 && "Your agent can answer most common questions."}
          {confidence >= 75 && "Your agent can handle 91% of common customer questions."}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-gray-900">{loadedSources}</p>
            <p className="text-[9px] text-gray-400">Sources loaded</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-sm font-bold text-gray-900">{loadedSources * 36}</p>
            <p className="text-[9px] text-gray-400">Topics covered</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const PLAYBOOK_STEPS_DATA = [
  {
    trigger: "Customer asks about pricing",
    messages: [
      { from: "customer", text: "How much is the Vitamin C Serum?" },
      { from: "agent", text: "Great choice! The Vitamin C Serum is $45 🧴\n\nWe also have a bundle with the Retinol Cream for $79 (save $34)." },
    ],
    quickReplies: ["Show me the bundle", "Add to cart", "See reviews"],
  },
  {
    trigger: "Abandoned cart (30 min)",
    messages: [
      { from: "agent", text: "Hey! I noticed you left the Snail Mucin Set in your cart 🐌\n\nStill interested? I can hold it for you." },
      { from: "customer", text: "Is there a discount?" },
      { from: "agent", text: "I can do 10% off if you complete the order in the next hour! Here's your link:" },
    ],
    quickReplies: ["Apply discount", "Remove from cart", "Talk to human"],
  },
  {
    trigger: "Post-purchase follow up",
    messages: [
      { from: "agent", text: "Hi Sarah! How are you liking the Vitamin C Serum? 🌟\n\nIt pairs amazingly with our new Hyaluronic Acid Mist." },
      { from: "customer", text: "I love it! Tell me more about the mist" },
    ],
    quickReplies: ["View product", "Add to next order", "Not interested"],
  },
];

function Step3Playbook() {
  const [activePlaybook, setActivePlaybook] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActivePlaybook((p) => (p + 1) % PLAYBOOK_STEPS_DATA.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const current = PLAYBOOK_STEPS_DATA[activePlaybook];

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-amber-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Sales Playbook</span>
        </div>
        <div className="space-y-2">
          {PLAYBOOK_STEPS_DATA.map((p, i) => (
            <div
              key={p.trigger}
              className={`rounded-xl px-3.5 py-3 border cursor-pointer transition-all duration-300 ${
                i === activePlaybook ? 'bg-amber-50 border-amber-200 shadow-sm' : 'border-gray-100 opacity-60 hover:opacity-80'
              }`}
              onClick={() => setActivePlaybook(i)}
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${i === activePlaybook ? 'bg-amber-500' : 'bg-gray-300'}`} />
                <span className={`text-xs font-medium ${i === activePlaybook ? 'text-gray-900' : 'text-gray-500'}`}>{p.trigger}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <Plus className="w-3 h-3" />
            <span>Add custom trigger...</span>
          </div>
        </div>
      </div>

      <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        <div className="bg-[#075E54] text-white px-4 py-2.5 flex items-center gap-2">
          <SiWhatsapp className="w-4 h-4 text-green-300" />
          <span className="text-xs font-semibold">Conversation Preview</span>
          <span className="ml-auto text-[10px] text-amber-300">When: {current.trigger}</span>
        </div>
        <div className="p-4 space-y-2 min-h-[220px] flex flex-col justify-end">
          {current.messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "agent" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[82%] px-3 py-2 rounded-2xl text-sm shadow-sm whitespace-pre-line leading-snug ${
                msg.from === "agent" ? "bg-white text-gray-800 rounded-tl-sm" : "bg-[#DCF8C6] text-gray-800 rounded-tr-sm"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          <div className="flex gap-1.5 flex-wrap mt-1">
            {current.quickReplies.map((r) => (
              <span key={r} className="text-[11px] bg-white border border-emerald-200 text-emerald-700 px-2.5 py-1 rounded-full shadow-sm">{r}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const CONNECTION_STEPS = [
  { label: "Phone Number", status: "+1 (555) 012-3456" },
  { label: "Verified", status: "Meta verified" },
  { label: "Connected", status: "API linked" },
  { label: "Live", status: "Receiving messages" },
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

      CONNECTION_STEPS.forEach((_, i) => {
        timers.push(setTimeout(() => { if (!cancelled) setActiveStep(i); }, (i + 1) * 1500));
      });

      timers.push(setTimeout(() => {
        if (cancelled) return;
        setTestSent(true);
        const testMsgs = [1, 2, 3];
        testMsgs.forEach((m, i) => {
          timers.push(setTimeout(() => { if (!cancelled) setTestMessages(m); }, (i + 1) * 1000));
        });
      }, CONNECTION_STEPS.length * 1500 + 1000));

      timers.push(setTimeout(() => { if (!cancelled) runCycle(); }, CONNECTION_STEPS.length * 1500 + 6000));
    };

    runCycle();
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  const testConvo = [
    { from: "test", text: "Hi, how much is the Vitamin C Serum?" },
    { from: "agent", text: "Hey! The Vitamin C Serum is $45 🧴 Want me to send you the checkout link?" },
    { from: "test", text: "Yes please!" },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Wifi className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">WhatsApp Business API</span>
        </div>

        <div className="space-y-3">
          {CONNECTION_STEPS.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                i <= activeStep ? 'bg-emerald-100' : 'bg-gray-100'
              }`}>
                {i <= activeStep
                  ? <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  : <div className="w-2 h-2 rounded-full bg-gray-300" />
                }
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium transition-colors ${i <= activeStep ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                {i <= activeStep && <p className="text-[10px] text-gray-400">{step.status}</p>}
              </div>
              {i < CONNECTION_STEPS.length - 1 && i <= activeStep && (
                <div className="w-px h-4 bg-emerald-200 absolute ml-4 mt-12" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100">
          <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
            testSent ? 'bg-emerald-50 border border-emerald-200' : 'bg-gray-100 border border-gray-200'
          }`}>
            <Send className={`w-4 h-4 ${testSent ? 'text-emerald-600' : 'text-gray-400'}`} />
            <span className={`text-xs font-medium ${testSent ? 'text-emerald-700' : 'text-gray-500'}`}>
              {testSent ? 'Test message sent!' : 'Send test message...'}
            </span>
            {testSent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto" />}
          </div>
        </div>
      </div>

      <div className="bg-[#ECE5DD] rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        <div className="bg-[#075E54] text-white px-4 py-2.5 flex items-center gap-2">
          <SiWhatsapp className="w-4 h-4 text-green-300" />
          <span className="text-xs font-semibold">Test Conversation</span>
          <span className="ml-auto text-[10px] text-green-200">Glow Beauty Agent</span>
        </div>
        <div className="p-4 space-y-2 min-h-[200px] flex flex-col justify-end">
          {!testSent && (
            <div className="text-center py-8">
              <Phone className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <p className="text-xs text-gray-500">Click "Send test message" to preview</p>
            </div>
          )}
          {testSent && testConvo.slice(0, testMessages).map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "agent" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[82%] px-3 py-2 rounded-2xl text-sm shadow-sm whitespace-pre-line leading-snug ${
                msg.from === "agent" ? "bg-white text-gray-800 rounded-tl-sm" : "bg-[#DCF8C6] text-gray-800 rounded-tr-sm"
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

  const conversations = Math.min(47, Math.floor(elapsed * 2.5));
  const revenue = Math.min(2840, Math.floor(elapsed * 150));
  const responseTime = "0.8s";
  const satisfaction = "4.8";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Glow Beauty — Command Center</span>
        </div>
        <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">Agent Live</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-gray-50 rounded-xl p-3.5 text-center">
          <MessageSquare className="w-4 h-4 text-gray-400 mx-auto mb-1.5" />
          <p className="text-xl font-bold text-gray-900">{conversations}</p>
          <p className="text-[9px] text-gray-400">Conversations</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3.5 text-center">
          <DollarSign className="w-4 h-4 text-emerald-500 mx-auto mb-1.5" />
          <p className="text-xl font-bold text-emerald-600">${revenue.toLocaleString()}</p>
          <p className="text-[9px] text-gray-400">Revenue influenced</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3.5 text-center">
          <Clock className="w-4 h-4 text-blue-500 mx-auto mb-1.5" />
          <p className="text-xl font-bold text-gray-900">{responseTime}</p>
          <p className="text-[9px] text-gray-400">Avg response</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3.5 text-center">
          <SmilePlus className="w-4 h-4 text-amber-500 mx-auto mb-1.5" />
          <p className="text-xl font-bold text-gray-900">{satisfaction}</p>
          <p className="text-[9px] text-gray-400">Satisfaction</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-50 rounded-xl p-3">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Top conversations</span>
          <div className="mt-2 space-y-1.5">
            {[
              { topic: "Product questions", count: 18, pct: 38 },
              { topic: "Abandoned carts", count: 12, pct: 26 },
              { topic: "Order status", count: 9, pct: 19 },
              { topic: "Returns", count: 8, pct: 17 },
            ].map((t) => (
              <div key={t.topic} className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                  <div className="bg-gray-700 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${t.pct}%` }} />
                </div>
                <span className="text-[9px] text-gray-500 w-20 truncate">{t.topic}</span>
                <span className="text-[9px] font-semibold text-gray-700">{t.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Recent conversions</span>
          <div className="mt-2 space-y-1.5">
            {[
              { name: "Sarah M.", item: "Vitamin C Serum", amount: "$45" },
              { name: "James K.", item: "Bundle Pack", amount: "$79" },
              { name: "Lina R.", item: "Snail Mucin Set", amount: "$89" },
              { name: "Omar A.", item: "Retinol Cream", amount: "$68" },
            ].map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-medium text-gray-800">{c.name}</span>
                  <span className="text-[9px] text-gray-400 ml-1">{c.item}</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600">{c.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STAGES = [
  { num: "01", title: "Who's the client?", subtitle: "Set up the client profile and brand voice." },
  { num: "02", title: "Teach the agent", subtitle: "Feed it knowledge so it can answer anything." },
  { num: "03", title: "Design the sales playbook", subtitle: "Define triggers, responses, and quick replies." },
  { num: "04", title: "Connect & go live", subtitle: "Link WhatsApp Business API and test." },
  { num: "05", title: "Your command center", subtitle: "Monitor conversations, revenue, and satisfaction." },
];

export default function AgencyWhatsAppSales() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => { document.title = "WhatsApp Sales for Agencies | Grunt AI"; }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveStage((p) => (p + 1) % 5), 12000);
    return () => clearInterval(timer);
  }, []);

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

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Agencies</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Build WhatsApp sales agents
            <span className="block text-gray-400 italic">for your clients.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            We're the infrastructure. You build, deploy, and charge your clients monthly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {STAGES.map((s, i) => (
              <button
                key={s.num}
                onClick={() => setActiveStage(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all text-sm ${
                  i === activeStage
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                <span className="font-mono text-xs">{s.num}</span>
                <span className="font-medium">{s.title}</span>
              </button>
            ))}
          </div>

          <div className="mb-6">
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">
              {STAGES[activeStage].title}
            </h2>
            <p className="text-gray-500 mt-1">{STAGES[activeStage].subtitle}</p>
          </div>

          <div className="transition-all duration-500">
            {stageComponents[activeStage]}
          </div>
        </div>
      </section>

      <section className="py-16 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">
              You build. You deploy. You bill.
              <span className="text-gray-400 italic"> We're the infra.</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
              <p className="text-2xl font-bold text-gray-900">5 min</p>
              <p className="text-xs text-gray-500 mt-1">To deploy an agent</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
              <p className="text-2xl font-bold text-gray-900">$$$</p>
              <p className="text-xs text-gray-500 mt-1">Monthly recurring revenue</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm">
              <p className="text-2xl font-bold text-gray-900">∞</p>
              <p className="text-xs text-gray-500 mt-1">Clients per account</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
            Start deploying agents for your clients.
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Build your first WhatsApp sales agent in 5 minutes. Charge your clients monthly. We handle the infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open("https://calendly.com/nick-getgrunt/schedule-demo", "_blank")} className="border-gray-300 text-gray-700 rounded-full px-8 bg-white">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
