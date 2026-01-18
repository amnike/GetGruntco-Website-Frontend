import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function RealEstateProblemSection() {
  return (
    <section className="py-20 lg:py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">The problem</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6 tracking-tight">
            You can't tell who's serious.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Every day, you respond to dozens of inquiries. Most go nowhere. You're spending hours on people who were never going to buy.
          </p>
        </div>

        {/* Stats that tell the story */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">73%</p>
            <p className="text-sm text-gray-500">of leads are just browsing</p>
          </div>
          
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">4.2h</p>
            <p className="text-sm text-gray-500">lost per week on unqualified leads</p>
          </div>
          
          <div className="text-center">
            <p className="text-5xl font-light text-gray-900 mb-3">$12k</p>
            <p className="text-sm text-gray-500">in missed commission monthly</p>
          </div>
        </div>

        {/* Subtle transition */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">What if you could know—before the first call—who's real?</p>
          <Link href="/real-estate/signup">
            <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800">
              Stop Wasting Time on Tire-Kickers
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
