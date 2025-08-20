import { useLanguage } from "@/hooks/use-language";
import { Clock, UserX, Phone } from "lucide-react";

export function RealEstateProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Are You Losing Buyers Because Of These Problems?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Problem 1 */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <Clock className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Slow Response Times
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Potential buyers message about properties after hours and you lose them to competitors who respond faster
            </p>
          </div>

          {/* Problem 2 */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Low Viewing Conversion
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Leads show interest but don't convert to actual property viewings or offers
            </p>
          </div>

          {/* Problem 3 */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
              <Phone className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Inactive Leads
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Have thousands of leads in your CRM but most go cold without proper follow-up
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}