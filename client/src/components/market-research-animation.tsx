import { useState, useEffect } from "react";
import { Search, Loader2, FileBarChart, TrendingUp } from "lucide-react";
import { SiShopify, SiInstagram, SiTiktok, SiFacebook, SiGoogle, SiOpenai } from "react-icons/si";

const SEARCH_TEXT = "Ideas that can make $10,000 a month";
const PLATFORMS = [
  {
    icon: SiShopify, label: "Shopify", color: "text-green-600",
    bg: "bg-green-50", borderColor: "border-green-200",
    glowColor: "shadow-green-200/50",
    finding: "2,847 stores", detail: "142 trending products found",
  },
  {
    icon: SiInstagram, label: "Instagram", color: "text-pink-500",
    bg: "bg-pink-50", borderColor: "border-pink-200",
    glowColor: "shadow-pink-200/50",
    finding: "18.2K posts", detail: "Top hashtags analyzed",
  },
  {
    icon: SiTiktok, label: "TikTok", color: "text-gray-800",
    bg: "bg-gray-50", borderColor: "border-gray-200",
    glowColor: "shadow-gray-200/50",
    finding: "5.1M views", detail: "324 viral products detected",
  },
  {
    icon: SiFacebook, label: "Facebook", color: "text-blue-600",
    bg: "bg-blue-50", borderColor: "border-blue-200",
    glowColor: "shadow-blue-200/50",
    finding: "847 ads", detail: "Ad spend patterns mapped",
  },
  {
    icon: SiGoogle, label: "Google", color: "text-yellow-600",
    bg: "bg-yellow-50", borderColor: "border-yellow-200",
    glowColor: "shadow-yellow-200/50",
    finding: "12.4K searches", detail: "Demand trends captured",
  },
  {
    icon: SiOpenai, label: "ChatGPT", color: "text-emerald-600",
    bg: "bg-emerald-50", borderColor: "border-emerald-200",
    glowColor: "shadow-emerald-200/50",
    finding: "3.2K mentions", detail: "AI purchase insights gathered",
  },
];

const RESULTS = [
  {
    emoji: "✨",
    name: "LED Face Mask",
    category: "Beauty Tech",
    demand: "🔥 Viral right now",
    demandColor: "text-orange-600 bg-orange-50 border-orange-200",
    roi: "3.9x",
    margin: "80%",
    monthly: "3.2K/mo",
  },
  {
    emoji: "💪",
    name: "Posture Corrector",
    category: "Health & Wellness",
    demand: "📈 Rising fast",
    demandColor: "text-blue-600 bg-blue-50 border-blue-200",
    roi: "3.5x",
    margin: "78%",
    monthly: "2.8K/mo",
  },
  {
    emoji: "⚡",
    name: "Portable Blender",
    category: "Kitchen & Fitness",
    demand: "🔥 High demand",
    demandColor: "text-orange-600 bg-orange-50 border-orange-200",
    roi: "3.3x",
    margin: "77%",
    monthly: "4.1K/mo",
  },
];

export function MarketResearchAnimation() {
  const [phase, setPhase] = useState<"typing" | "analyzing" | "scanning" | "skeleton" | "results">("typing");
  const [typedText, setTypedText] = useState("");
  const [activePlatform, setActivePlatform] = useState(-1);
  const [swooshedPlatforms, setSwooshedPlatforms] = useState<Set<number>>(new Set());
  const [scanProgress, setScanProgress] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];
    const runCycle = () => {
      if (cancelled) return;
      setPhase("typing");
      setTypedText("");
      setActivePlatform(-1);
      setSwooshedPlatforms(new Set());
      setScanProgress(0);
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (cancelled) return;
        charIndex++;
        setTypedText(SEARCH_TEXT.slice(0, charIndex));
        if (charIndex >= SEARCH_TEXT.length) {
          clearInterval(typeInterval);
          timers.push(setTimeout(() => { if (!cancelled) setPhase("analyzing"); }, 400));
          timers.push(setTimeout(() => {
            if (cancelled) return;
            setPhase("scanning");
            startPlatformScan();
          }, 2800));
        }
      }, 55);
      intervals.push(typeInterval);
    };
    const startPlatformScan = () => {
      PLATFORMS.forEach((_, i) => {
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setActivePlatform(i);
          setScanProgress(0);
          const progressInterval = setInterval(() => {
            if (cancelled) { clearInterval(progressInterval); return; }
            setScanProgress((p) => {
              if (p >= 100) { clearInterval(progressInterval); return 100; }
              return p + 4 + Math.random() * 8;
            });
          }, 60);
          intervals.push(progressInterval);
          timers.push(setTimeout(() => {
            if (!cancelled) setSwooshedPlatforms((prev) => new Set([...prev, i]));
          }, 1600));
        }, i * 1900));
      });
      timers.push(setTimeout(() => {
        if (!cancelled) setPhase("skeleton");
      }, PLATFORMS.length * 1900 + 400));
      timers.push(setTimeout(() => {
        if (!cancelled) setPhase("results");
      }, PLATFORMS.length * 1900 + 1400));
    };
    runCycle();
    const cycleTimer = setInterval(runCycle, 26000);
    intervals.push(cycleTimer);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, []);
  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm" style={{ minHeight: 380 }}>
        <div className="px-6 pt-6 pb-3">
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-sm text-gray-800 flex-1">
              {typedText}
              {phase === "typing" && <span className="inline-block w-0.5 h-4 bg-blue-600 align-middle animate-pulse ml-0.5" />}
            </span>
            <div className={`transition-all duration-300 ${typedText.length > 10 ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
              <div className="flex items-center gap-1 bg-blue-600 text-white rounded-full px-3 py-1 text-xs font-medium">
                <Search className="w-3 h-3" />
                Search
              </div>
            </div>
          </div>
        </div>
        {phase === "analyzing" && (
          <div className="px-6 py-8 flex items-center justify-center gap-2.5" style={{ animation: "mra-fadeInUp 0.5s ease-out both" }}>
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-600 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
            </span>
            <p className="text-sm text-gray-500">Our AI agent will begin analyzing +1 million data sources.</p>
          </div>
        )}
        {phase === "scanning" && (
          <div className="px-6 pb-4">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              {PLATFORMS.map((p, i) => {
                const PIco = p.icon;
                const isDone = swooshedPlatforms.has(i);
                const isActive = activePlatform === i && !isDone;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition-all duration-300 ${
                      isActive ? `${p.bg} ${p.borderColor} ${p.color} scale-105`
                      : isDone ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                      : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <PIco className="w-3 h-3" />
                    )}
                    <span className="hidden sm:inline">{p.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="relative" style={{ height: 220 }}>
              {PLATFORMS.map((p, i) => {
                const PIco = p.icon;
                const isActive = activePlatform === i;
                const isSwooshed = swooshedPlatforms.has(i);
                if (!isActive && !isSwooshed) return null;
                let cardClass = isSwooshed ? "mra-card-swoosh" : "mra-card-active";
                return (
                  <div key={i} className={`absolute inset-0 flex items-center justify-center ${cardClass}`}>
                    <div className={`w-full max-w-sm rounded-xl border-2 ${p.borderColor} ${p.bg} p-5 shadow-lg ${p.glowColor}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-12 h-12 rounded-xl ${p.bg} flex items-center justify-center border ${p.borderColor}`}>
                          <PIco className={`w-6 h-6 ${p.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold">{p.label}</p>
                          <p className="text-xs text-gray-500">
                            {isActive && !isSwooshed ? (
                              <span className="inline-flex items-center gap-1">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                Scanning...
                              </span>
                            ) : p.detail}
                          </p>
                        </div>
                        {isActive && !isSwooshed && (
                          <div className="text-xs font-bold text-blue-600 tabular-nums">
                            {Math.min(100, Math.round(scanProgress))}%
                          </div>
                        )}
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-100 ease-linear"
                          style={{ width: `${isActive && !isSwooshed ? Math.min(100, scanProgress) : 100}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "FOUND", value: p.finding },
                          { label: "RELEVANCE", value: `${75 + i * 4}%` },
                          { label: "TREND", value: i < 3 ? "Rising ↑" : "Stable →" },
                        ].map((stat) => (
                          <div key={stat.label} className="text-center rounded-lg bg-white/50 p-1.5">
                            <p className="text-[9px] text-gray-500 uppercase tracking-wide">{stat.label}</p>
                            <p className="text-[11px] font-bold mt-0.5">{stat.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {phase === "skeleton" && (
          <div className="px-6 pb-5" style={{ animation: "mra-fadeInUp 0.3s ease-out both" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-gray-200 animate-pulse" />
              <div className="w-28 h-3.5 rounded bg-gray-200 animate-pulse" />
              <div className="ml-auto w-16 h-3 rounded bg-gray-200 animate-pulse" />
            </div>
            <div className="space-y-2.5">
              {[0, 1, 2].map(i => (
                <div key={i} className="rounded-xl border border-gray-100 bg-gray-50 p-3.5" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gray-200 animate-pulse" />
                      <div>
                        <div className="w-28 h-3.5 rounded bg-gray-200 animate-pulse mb-1" />
                        <div className="w-16 h-2.5 rounded bg-gray-200 animate-pulse" />
                      </div>
                    </div>
                    <div className="w-20 h-5 rounded-full bg-gray-200 animate-pulse" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[0, 1, 2].map(j => (
                      <div key={j} className="rounded-lg bg-gray-200/70 p-2 animate-pulse">
                        <div className="w-8 h-2 rounded bg-gray-300 mx-auto mb-1.5" />
                        <div className="w-10 h-3.5 rounded bg-gray-300 mx-auto" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {phase === "results" && (
          <div className="px-6 pb-5" style={{ animation: "mra-slideUpFade 0.4s ease-out both" }}>
            <div className="flex items-center gap-2 mb-3">
              <FileBarChart className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-600">Top Opportunities Found</span>
              <div className="flex items-center gap-1 ml-auto">
                {PLATFORMS.map((p, i) => {
                  const PIco = p.icon;
                  return <PIco key={i} className={`w-3 h-3 ${p.color} opacity-60`} />;
                })}
                <span className="text-[10px] text-gray-500 ml-1">6/6</span>
              </div>
            </div>
            <div className="space-y-2.5">
              {RESULTS.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm"
                  style={{ animation: `mra-fadeInUp 0.35s ease-out ${i * 0.12}s both` }}
                >
                  <div className="flex items-start justify-between mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-base shrink-0">
                        {item.emoji}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-900 leading-tight">{item.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{item.category}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${item.demandColor} shrink-0`}>
                      {item.demand}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-1.5 text-center">
                      <p className="text-[9px] text-emerald-600 uppercase tracking-wide font-medium">ROI</p>
                      <p className="text-xs font-bold text-emerald-700 tabular-nums mt-0.5">{item.roi}</p>
                      <p className="text-[8px] text-emerald-500 mt-0.5">per $ in</p>
                    </div>
                    <div className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-center">
                      <p className="text-[9px] text-blue-600 uppercase tracking-wide font-medium">Margin</p>
                      <p className="text-xs font-bold text-blue-700 tabular-nums mt-0.5">{item.margin}</p>
                      <p className="text-[8px] text-blue-500 mt-0.5">profit/sale</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 border border-gray-200 p-1.5 text-center">
                      <p className="text-[9px] text-gray-500 uppercase tracking-wide font-medium">Sales</p>
                      <p className="text-xs font-bold text-gray-700 tabular-nums mt-0.5">{item.monthly}</p>
                      <p className="text-[8px] text-gray-400 mt-0.5">units sold</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes mra-fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes mra-slideUpFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mra-card-active {
          animation: mra-cardSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .mra-card-swoosh {
          animation: mra-cardSwooshOut 0.5s cubic-bezier(0.55, 0, 1, 0.45) both;
          pointer-events: none;
        }
        @keyframes mra-cardSlideIn {
          0% { opacity: 0; transform: translateX(80px) scale(0.9) rotate(2deg); }
          100% { opacity: 1; transform: translateX(0) scale(1) rotate(0deg); }
        }
        @keyframes mra-cardSwooshOut {
          0% { opacity: 1; transform: translateX(0) scale(1) rotate(0deg); }
          40% { opacity: 0.9; transform: translateX(-20px) scale(1.02) rotate(-1deg); }
          100% { opacity: 0; transform: translateX(-120%) scale(0.85) rotate(-8deg); }
        }
      `}</style>
    </div>
  );
}
