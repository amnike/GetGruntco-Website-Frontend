interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function HeroSectionGeneral({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
          Grunt helps you find
          <span className="block">paying customers.</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Grunt platform helps businesses with or without a sales team find their ideal customers in minutes.
        </p>
      </div>
    </section>
  );
}
