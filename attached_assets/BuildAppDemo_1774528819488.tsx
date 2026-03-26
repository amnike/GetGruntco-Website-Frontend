import { Coffee, Scissors, Store, Globe, Heart, Settings, Zap, ArrowRight } from "lucide-react";
import { useTypingPlaceholder } from "./use-typing-placeholder";

const EXAMPLE_APPS = [
  { icon: Coffee, title: "Loyalty Rewards", desc: "Coffee shop stamp card — customers earn points & redeem rewards", color: "from-amber-500 to-orange-600", bg: "bg-amber-50" },
  { icon: Scissors, title: "Salon Waitlist", desc: "Walk-in queue manager — customers join the line from their phone", color: "from-pink-500 to-rose-600", bg: "bg-pink-50" },
  { icon: Store, title: "Live Tracker", desc: "Food truck GPS — show customers your real-time location", color: "from-green-500 to-emerald-600", bg: "bg-green-50" },
  { icon: Globe, title: "Class Booking", desc: "Gym class scheduler — members browse & book available sessions", color: "from-blue-500 to-cyan-600", bg: "bg-blue-50" },
  { icon: Heart, title: "Tutoring Portal", desc: "Parents browse tutors, pick time slots & book sessions", color: "from-violet-500 to-purple-600", bg: "bg-violet-50" },
  { icon: Settings, title: "Repair Requests", desc: "Tenants submit maintenance tickets with photos & priority", color: "from-slate-500 to-gray-700", bg: "bg-slate-50" },
];

export default function BuildAppDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "rewards loyal coffee shop regulars",
    "lets my bakery take custom orders",
    "quotes home cleaning jobs instantly",
    "lets gym members book classes",
  ], 40);

  return (
    <div className="bg-background min-h-full overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 space-y-10 sm:space-y-16">
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs sm:text-sm font-medium">
            <Zap className="w-3.5 h-3.5" />
            Built in ~90 minutes
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">Apps You Can Build</h1>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-lg mx-auto">
            Describe what your business needs. AI builds it for you.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-foreground text-center">
              I want to build an app that
            </p>
            <div className="relative cursor-text mt-3">
              <div className="bg-transparent text-base sm:text-lg md:text-xl lg:text-2xl font-medium w-full text-center text-muted-foreground/40 pb-3">
                {typingPlaceholder}
                <span className="inline-block w-[2px] h-[1.1em] bg-muted-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" />
            </div>
          </div>
          <div className="flex justify-center pt-2">
            <button className="h-10 sm:h-12 px-6 sm:px-10 text-sm sm:text-base bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25 rounded-xl inline-flex items-center gap-2 font-medium">
              Next — Add Details <ArrowRight className="w-4 h-4 ml-1 sm:ml-2" />
            </button>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="text-center">
            <h2 className="text-lg sm:text-xl font-semibold">Apps You Can Build</h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">Click any to get started</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {EXAMPLE_APPS.map((app) => {
              const Icon = app.icon;
              return (
                <button key={app.title} className={`${app.bg} rounded-xl p-3 sm:p-5 text-left transition-all hover:scale-[1.02] hover:shadow-md border border-transparent hover:border-violet-200 group`}>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center mb-2 sm:mb-3`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm mb-0.5 sm:mb-1">{app.title}</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed line-clamp-2 sm:line-clamp-none">{app.desc}</p>
                  <p className="text-xs text-violet-500 font-medium mt-1 sm:mt-2 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                    Use this idea →
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
