interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function HeroSectionGeneral({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
          AI Sales Agents That Work{" "}
          <span className="relative inline-block">
            <span className="relative z-10">24/7</span>
            <svg 
              className="absolute -bottom-2 left-0 w-full h-4 z-0" 
              viewBox="0 0 300 12" 
              preserveAspectRatio="none"
            >
              <path 
                d="M2 8 Q 50 2, 100 7 T 200 6 T 298 8" 
                stroke="#fbbf24" 
                strokeWidth="6" 
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
            </svg>
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Capture every customer opportunity across all platforms with AI-powered sales agents that never sleep, never miss a lead, and always close.
        </p>
      </div>
    </section>
  );
}
