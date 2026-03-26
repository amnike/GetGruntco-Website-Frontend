import { Zap, ArrowRight } from "lucide-react";
import { useTypingPlaceholder } from "./use-typing-placeholder";


export default function BuildAppDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "rewards loyal coffee shop regulars",
    "lets my bakery take custom orders",
    "quotes home cleaning jobs instantly",
    "lets gym members book classes",
  ], 40);

  return (
    <div className="bg-background h-full overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 space-y-10 sm:space-y-16">
        <div className="text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs sm:text-sm font-medium">
            <Zap className="w-3.5 h-3.5" />
            Built in ~90 minutes
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Build Your App</h1>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-lg mx-auto">
            Describe what your business needs. Grunt will build it in 90 mins.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-foreground text-center">
              I want to build an app that
            </p>
            <div className="relative cursor-text mt-3">
              <div className="bg-transparent text-base sm:text-lg md:text-xl font-medium w-full text-center text-muted-foreground/40 pb-3">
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

      </div>
    </div>
  );
}
