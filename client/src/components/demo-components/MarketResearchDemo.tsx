import { useState, useEffect } from "react";
import { Search, Clock, Flame, Bookmark, ShoppingBag } from "lucide-react";
import { useTypingPlaceholder } from "./use-typing-placeholder";
import ledMaskImg from "@assets/image_1774623021759.png";
import postureImg from "@assets/image_1774622982296.png";

const COUNTRY_MAP: Record<string, { flag: string; label: string }> = {
  EG: { flag: "🇪🇬", label: "Egypt" },
  AE: { flag: "🇦🇪", label: "UAE" },
  SA: { flag: "🇸🇦", label: "Saudi Arabia" },
};
const DEFAULT_COUNTRY = { flag: "🇺🇸", label: "United States" };

const DEMO_PRODUCTS = [
  { name: "LED Face Mask", cat: "Product · Beauty Tech", sell: 450, cost: 180, margin: 60, comp: "low", trend: true, img: ledMaskImg },
  { name: "AI Ad Creator", cat: "Service · Digital", sell: 750, cost: 45, margin: 94, comp: "low", trend: true, gradient: "from-violet-500 via-purple-600 to-indigo-700", emoji: "🎬" },
  { name: "Posture Corrector", cat: "Product · Wellness", sell: 380, cost: 120, margin: 68, comp: "medium", trend: true, img: postureImg },
  { name: "Phone Camera Lens Kit", cat: "Tech", sell: 520, cost: 190, margin: 63, comp: "medium", trend: false, gradient: "from-blue-200 to-cyan-100" },
  { name: "Aroma Diffuser Mini", cat: "Home & Kitchen", sell: 340, cost: 95, margin: 72, comp: "low", trend: true, gradient: "from-amber-200 to-yellow-100" },
  { name: "Silicone Baby Plates", cat: "Kids", sell: 280, cost: 70, margin: 75, comp: "low", trend: true, gradient: "from-sky-200 to-indigo-100" },
];

function CompetitionBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${colors[level] || colors.medium}`}>
      {level}
    </span>
  );
}

export default function MarketResearchDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "trending products in Egypt",
    "best selling items in Saudi Arabia",
    "low competition products UAE",
  ], 50);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [country, setCountry] = useState(DEFAULT_COUNTRY);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then(r => r.json())
      .then(d => {
        const code = d?.country_code as string;
        setCountry(COUNTRY_MAP[code] ?? DEFAULT_COUNTRY);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const s1 = setTimeout(() => setLoading(true), 4000);
    const s2 = setTimeout(() => { setLoading(false); setShowResults(true); }, 6500);
    const s3 = setTimeout(() => { setShowResults(false); }, 11500);
    const loop = setInterval(() => {
      setTimeout(() => setLoading(true), 0);
      setTimeout(() => { setLoading(false); setShowResults(true); }, 2500);
      setTimeout(() => setShowResults(false), 7500);
    }, 12000);
    return () => { clearTimeout(s1); clearTimeout(s2); clearTimeout(s3); clearInterval(loop); };
  }, []);

  return (
    <div className="px-3 sm:px-4 md:px-6 py-4 sm:py-6 max-w-7xl mx-auto space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Market Research</h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Find profitable products to sell in your market</p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 rounded-md">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Search
          </button>
          <button className="text-xs sm:text-sm text-muted-foreground px-2 sm:px-3 py-1.5">
            <Bookmark className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-1" /><span className="hidden sm:inline">Saved</span>
          </button>
          <button className="text-xs sm:text-sm text-muted-foreground px-2 sm:px-3 py-1.5">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-1" /><span className="hidden sm:inline">History</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-background p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <div className="w-full pl-9 pr-3 h-10 rounded-md border border-border bg-background text-sm flex items-center text-muted-foreground/60 truncate">
              {typingPlaceholder}
              <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
            </div>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <div className="flex-1 sm:flex-none sm:w-[140px] h-10 rounded-md border border-border bg-background text-sm flex items-center px-3">
              {country.flag} {country.label}
            </div>
            <button className="h-10 px-4 sm:px-6 bg-primary text-primary-foreground text-sm font-medium rounded-md inline-flex items-center gap-1.5 whitespace-nowrap">
              <Search className="w-4 h-4" /> <span className="hidden sm:inline">Find Products</span><span className="sm:hidden">Find</span>
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`rounded-xl border border-border overflow-hidden bg-background${i >= 4 ? " hidden lg:block" : ""}`}>
              <div className="h-24 sm:h-32 bg-muted animate-pulse" />
              <div className="p-3 space-y-2">
                <div className="h-3 w-3/4 bg-muted rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
              </div>
            </div>
          ))}
          <div className="rounded-xl border border-border overflow-hidden bg-background hidden lg:block">
            <div className="h-32 bg-muted animate-pulse" />
            <div className="p-3 space-y-2">
              <div className="h-3 w-3/4 bg-muted rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
            </div>
          </div>
          <div className="rounded-xl border border-border overflow-hidden bg-background hidden lg:block">
            <div className="h-32 bg-muted animate-pulse" />
            <div className="p-3 space-y-2">
              <div className="h-3 w-3/4 bg-muted rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {showResults && (
        <>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Found <strong className="text-primary">24</strong> trending products in <strong className="text-primary">{country.label}</strong>
          </p>
          <div className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {DEMO_PRODUCTS.slice(0, showAll ? DEMO_PRODUCTS.length : 4).map((p) => (
              <div key={p.name} className="group relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer border border-border/60 rounded-xl bg-background">
                <div className={`relative h-24 sm:h-32 overflow-hidden ${"img" in p ? "bg-gray-100" : `bg-gradient-to-br ${(p as any).gradient}`}`}>
                  {"img" in p ? (
                    <img src={(p as any).img} alt={p.name} loading="eager" className="w-full h-full object-cover" />
                  ) : "emoji" in p ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                      <span className="text-4xl sm:text-5xl">{(p as any).emoji}</span>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-white/70 uppercase tracking-widest">Service</span>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8 text-foreground/10" />
                    </div>
                  )}
                  {p.trend && (
                    <span className="absolute top-2 right-2 flex items-center gap-0.5 bg-emerald-500 text-white px-1.5 py-0.5 rounded-full text-[10px] font-semibold shadow-sm">
                      <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </span>
                  )}
                  <span className="absolute bottom-2 left-2 text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full bg-background/80 backdrop-blur-sm text-muted-foreground font-medium shadow-sm">
                    {p.cat}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3 space-y-2 sm:space-y-2.5">
                  <h3 className="font-semibold text-xs sm:text-sm leading-tight line-clamp-1">{p.name}</h3>
                  <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                    <div className="rounded-md sm:rounded-lg bg-muted/50 p-1 sm:p-1.5 text-center">
                      <p className="text-[7px] sm:text-[8px] text-muted-foreground uppercase tracking-wide">Avg Price</p>
                      <p className="text-[10px] sm:text-xs font-bold tabular-nums mt-0.5">EGP {p.sell}</p>
                    </div>
                    <div className="rounded-md sm:rounded-lg bg-muted/50 p-1 sm:p-1.5 text-center">
                      <p className="text-[7px] sm:text-[8px] text-muted-foreground uppercase tracking-wide">Cost</p>
                      <p className="text-[10px] sm:text-xs font-bold tabular-nums mt-0.5">EGP {p.cost}</p>
                    </div>
                    <div className={`rounded-md sm:rounded-lg border p-1 sm:p-1.5 text-center ${p.margin >= 40 ? "border-emerald-300 bg-emerald-50" : "border-border bg-muted/50"}`}>
                      <p className="text-[7px] sm:text-[8px] text-muted-foreground uppercase tracking-wide">Margin</p>
                      <p className={`text-[10px] sm:text-xs font-bold tabular-nums mt-0.5 ${p.margin >= 40 ? "text-emerald-600" : "text-foreground"}`}>{p.margin}%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end pt-1 border-t border-border/40">
                    <CompetitionBadge level={p.comp} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!showAll && (
            <>
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-background to-transparent pointer-events-none lg:hidden" />
              <div className="flex justify-center pt-2 lg:hidden">
                <button
                  onClick={() => setShowAll(true)}
                  className="relative z-10 text-xs font-semibold text-primary bg-background border border-border rounded-full px-4 py-1.5 shadow-sm hover:bg-muted transition-colors"
                >
                  Show more ↓
                </button>
              </div>
            </>
          )}
          </div>
        </>
      )}
    </div>
  );
}
