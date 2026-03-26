import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, Coffee, Scissors, Heart, Store, Clock } from "lucide-react";
import { useTypingPlaceholder } from "./use-typing-placeholder";

const BUSINESS_IDEAS = [
  { icon: Coffee, label: "Coffee Shop" },
  { icon: Scissors, label: "Barbershop" },
  { icon: Heart, label: "Skincare Brand" },
  { icon: Store, label: "Online Store" },
];

const DEMO_PROJECTS = [
  { name: "Cacáo Noir", tagline: "Artisan chocolate, crafted for moments", prompt: "Premium chocolate brand — artisan truffles and gift boxes", bg: "#3d2b1f", text: "#f5e6d3", primary: "#c8956c", secondary: "#5c3d2e", accent: "#f5e6d3", initials: "CN" },
  { name: "Truffle & Co", tagline: "Where craft meets indulgence", prompt: "Premium chocolate brand — artisan truffles and gift boxes", bg: "#1a1a2e", text: "#f0ece3", primary: "#e8b960", secondary: "#2d2b55", accent: "#f0ece3", initials: "T&" },
  { name: "Velvet Bean", tagline: "Pure luxury, one bite at a time", prompt: "Premium chocolate brand — artisan truffles and gift boxes", bg: "#2c1810", text: "#faf6f1", primary: "#d4a574", secondary: "#6b3a2a", accent: "#faf6f1", initials: "VB" },
];

export default function StudioDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "Local bakery — build my online presence",
    "Personal trainer — online coaching business",
    "Boutique clothing store — selling handmade dresses",
    "Arabic restaurant chain — expand to delivery",
  ]);
  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setShowProjects(true), 4000);
    const hide = setTimeout(() => setShowProjects(false), 9000);
    const loop = setInterval(() => {
      setTimeout(() => setShowProjects(true), 0);
      setTimeout(() => setShowProjects(false), 5000);
    }, 10000);
    return () => { clearTimeout(show); clearTimeout(hide); clearInterval(loop); };
  }, []);

  return (
    <div className="bg-background h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8 space-y-5 sm:space-y-7">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-muted-foreground" />
          <h1 className="text-lg font-semibold">Studio</h1>
        </div>

        <div className="rounded-xl border border-border bg-muted/40 p-4 sm:p-5">
          <p className="text-sm text-muted-foreground mb-3">
            Describe your business in one sentence. Grunt builds your brand, website, and growth plan.
          </p>
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2.5 shadow-sm border-border">
            <Sparkles className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <div className="flex-1 bg-transparent text-sm text-muted-foreground/60 truncate">
              {typingPlaceholder}
              <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
            </div>
            <button className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-sm font-medium px-3 py-1.5 rounded-md whitespace-nowrap">
              Build it <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
          <p className="mt-4 sm:mt-5 text-xs text-muted-foreground">
            No idea yet?{" "}
            <span className="underline underline-offset-2 cursor-pointer">Use Grunt Market Research to find profitable ideas →</span>
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-4 sm:mt-6">
            <span className="text-xs text-muted-foreground flex-shrink-0">Or start with an idea</span>
            <div className="flex flex-wrap gap-1.5">
              {BUSINESS_IDEAS.map((idea, i) => {
                const Icon = idea.icon;
                return (
                  <button key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-background text-left hover:bg-accent/50 transition-colors cursor-pointer">
                    <Icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                    <span className="text-xs text-foreground">{idea.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {showProjects && (
          <div className="pt-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h2 className="text-sm font-medium text-muted-foreground mb-3">Your projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {DEMO_PROJECTS.map((project) => (
                <div key={project.name} className="cursor-pointer rounded-lg border border-border overflow-hidden hover:border-ring/50 transition-all group">
                  <div className="h-20 p-3 flex items-end gap-2" style={{ backgroundColor: project.bg }}>
                    <div className="w-8 h-8 rounded-md flex items-center justify-center border border-border bg-white flex-shrink-0">
                      <span className="text-xs font-semibold leading-none" style={{ color: project.primary }}>
                        {project.initials}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: project.text }}>{project.name}</p>
                      <p className="text-[10px] truncate" style={{ color: project.text, opacity: 0.6 }}>{project.tagline}</p>
                    </div>
                    <div className="ml-auto flex gap-1 shrink-0">
                      {[project.primary, project.secondary, project.accent].map((c) => (
                        <div key={c} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </div>
                  <div className="px-3 py-2.5 bg-card">
                    <p className="text-xs text-foreground truncate mb-0.5">{project.prompt}</p>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Just now</span>
                      <span className="text-[10px] ml-auto text-primary">In Progress</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
