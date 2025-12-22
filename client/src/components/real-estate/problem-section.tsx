export function RealEstateProblemSection() {
  return (
    <section className="py-20 lg:py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">The problem</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6 tracking-tight">
            You're losing deals to agents who respond faster.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            That 10pm inquiry you'll answer tomorrow? Another agent already replied. The "serious buyer" who ghosted you? They found someone who was available when you weren't.
          </p>
        </div>

        {/* Stats that tell the story */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">78%</p>
            <p className="text-sm text-gray-500">of buyers go with the first agent who responds</p>
          </div>
          
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">5 min</p>
            <p className="text-sm text-gray-500">is all you have before they move on</p>
          </div>
          
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">$47k</p>
            <p className="text-sm text-gray-500">in commission lost yearly to slow response</p>
          </div>
        </div>

        {/* Subtle transition */}
        <div className="mt-16 text-center">
          <p className="text-gray-400">What if you never missed another lead—even at 3am?</p>
        </div>
      </div>
    </section>
  );
}
