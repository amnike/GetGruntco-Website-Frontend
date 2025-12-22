import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function HeroSectionGeneral({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="bg-white pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
          SalesAgent qualifies
          <span className="block">your leads</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          AI that pre-qualifies every lead on WhatsApp, so you only talk to buyers ready to move forward.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ConsultationModal>
            <Button
              size="lg"
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-base font-medium rounded-full"
              data-testid="button-start-trial"
            >
              Start free trial
            </Button>
          </ConsultationModal>
          <Button
            onClick={onScrollToDemo}
            variant="outline"
            size="lg"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-base font-medium rounded-full group"
            data-testid="button-view-demo"
          >
            View demo
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
