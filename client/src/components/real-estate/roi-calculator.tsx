import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, DollarSign, TrendingUp } from "lucide-react";

export function RealEstateROICalculator() {
  const { t } = useLanguage();
  const [averageCommission, setAverageCommission] = useState(15000);
  const agentCost = 297; // Monthly cost

  const profit = averageCommission - agentCost;
  const roiPercentage = ((profit / agentCost) * 100).toFixed(0);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            See Your ROI in One Sale
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Just one successful property sale pays for itself and generates pure profit
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-8 bg-white shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">ROI Calculator</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div>
                <Label htmlFor="commission" className="text-base font-semibold text-gray-700">
                  Your Average Commission Per Sale
                </Label>
                <div className="relative mt-2">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    id="commission"
                    type="number"
                    value={averageCommission}
                    onChange={(e) => setAverageCommission(Number(e.target.value))}
                    className="pl-10 text-lg h-12"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <Label className="text-base font-semibold text-gray-700">
                  Monthly Agent Cost
                </Label>
                <div className="relative mt-2">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    value={agentCost}
                    readOnly
                    className="pl-10 text-lg h-12 bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-700">Profit Per Sale</span>
                </div>
                <div className="text-3xl font-bold text-green-600">
                  ${profit.toLocaleString()}
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">ROI</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">
                  {roiPercentage}%
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-secondary to-primary rounded-lg text-white text-center">
            <p className="text-lg font-semibold">
              {Math.round(averageCommission / agentCost)}X ROI when our AI closes a single property for you
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}