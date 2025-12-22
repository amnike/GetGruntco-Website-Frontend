interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function HeroSectionGeneral({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
          Tools to help your
          <span className="block">business grow</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          We build ready to use tools to solve challenges that prevents your business from growing.
        </p>
      </div>
    </section>
  );
}
