import { AlertCircle } from "lucide-react";

export function SecondOpinionUrgency() {
  return (
    <section className="py-10 bg-gradient-to-r from-red-950 to-red-900 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
          <div className="hidden sm:flex items-center justify-center w-14 h-14 bg-red-500/20 rounded-full">
            <AlertCircle className="w-7 h-7 text-red-300" />
          </div>
          
          <div>
            <div className="text-red-300 text-sm font-medium mb-1">Did you know?</div>
            <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-2">
              <span className="text-3xl sm:text-4xl font-bold text-white">$3 Billion</span>
              <span className="text-red-200 text-lg">lost annually in healthcare</span>
            </div>
            <p className="text-red-300 text-sm mt-2 max-w-xl">
              when patients say "I'll get a second opinion" and providers never follow up
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
