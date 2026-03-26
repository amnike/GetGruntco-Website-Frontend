import { useState, useEffect } from "react";
import { TrendingUp, Search, Share2, Zap, Code2, ArrowRight } from "lucide-react";

const GROW_TILES = [
  { title: "I need more sales", desc: "Grunt helps you understand why your visitors aren't buying — and fixes the issue.", icon: TrendingUp, span: "md:col-span-2", accent: "from-pink-500/10 to-rose-500/5", iconColor: "text-pink-500", border: "hover:border-pink-200" },
  { title: "I don't know what to sell", desc: "See what products and services you can start selling to make $$$.", icon: Search, span: "md:col-span-1", accent: "from-blue-500/10 to-sky-500/5", iconColor: "text-blue-500", border: "hover:border-blue-200" },
  { title: "I need help with social media", desc: "Get a full social media starter kit — bios, post ideas, captions, and hashtags for every platform.", icon: Share2, span: "md:col-span-1", accent: "from-violet-500/10 to-purple-500/5", iconColor: "text-violet-500", border: "hover:border-violet-200" },
  { title: "Automate My Business", desc: "Tell Grunt what you need automated — it'll get it built and running for you.", icon: Zap, span: "md:col-span-1", accent: "from-amber-500/10 to-yellow-500/5", iconColor: "text-amber-500", border: "hover:border-amber-200" },
  { title: "Build an app or website", desc: "Describe your app idea and Grunt AI will build and deliver it to you in under 90 minutes.", icon: Code2, span: "md:col-span-1", accent: "from-indigo-500/10 to-violet-500/5", iconColor: "text-indigo-500", border: "hover:border-indigo-200" },
];

export default function GrowDemo() {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      setActiveIdx((i) => {
        if (i >= GROW_TILES.length - 1) { setCycle((c) => c + 1); return 0; }
        return i + 1;
      });
    }, 1800);
    return () => clearTimeout(t);
  }, [activeIdx, cycle]);

  return (
    <div className="flex flex-col h-full overflow-auto p-4 sm:p-6 md:p-10">
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-5 sm:gap-8">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">Grunt</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Grow your business</h1>
          <p className="text-muted-foreground mt-1 sm:mt-2 text-sm sm:text-base">What is your business struggling with?</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {GROW_TILES.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.title}
                className={`
                  group relative flex flex-col justify-between p-4 sm:p-6 rounded-xl sm:rounded-2xl border bg-gradient-to-br ${tile.accent}
                  border-border transition-all duration-200 cursor-pointer min-h-[140px] sm:min-h-[180px]
                  ${tile.border} ${tile.span}
                  ${activeIdx === i ? "shadow-md -translate-y-0.5" : ""}
                `}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-background flex items-center justify-center shadow-sm border">
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${tile.iconColor}`} />
                </div>
                <div className="flex items-end justify-between gap-3 sm:gap-4 mt-3 sm:mt-0">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold leading-tight">{tile.title}</h2>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-snug line-clamp-2 sm:line-clamp-none">{tile.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-muted-foreground" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
