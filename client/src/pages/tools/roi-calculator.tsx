import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Calculator, TrendingUp, DollarSign, Users, Percent, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    monthlyLeads: 1000,
    conversionRate: 2,
    averageDealSize: 500,
    campaignCost: 2000,
  });

  const [results, setResults] = useState<{
    totalRevenue: number;
    roi: number;
    customersGained: number;
    costPerAcquisition: number;
  } | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);

  const handleCalculateClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      calculateROI();
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "roi-calculator",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      calculateROI();
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateROI = () => {
    const customersGained = Math.round((inputs.monthlyLeads * inputs.conversionRate) / 100);
    const totalRevenue = customersGained * inputs.averageDealSize;
    const profit = totalRevenue - inputs.campaignCost;
    const roi = inputs.campaignCost > 0 ? (profit / inputs.campaignCost) * 100 : 0;
    const costPerAcquisition = customersGained > 0 ? inputs.campaignCost / customersGained : 0;

    setResults({
      totalRevenue,
      roi,
      customersGained,
      costPerAcquisition,
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/tools" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Free Tools
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">Sales ROI Calculator</h1>
              <p className="text-gray-600">Calculate return on investment from your campaigns</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg mb-6">Enter Your Numbers</h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="monthlyLeads">Monthly Leads / Contacts</Label>
                  <Input
                    id="monthlyLeads"
                    type="number"
                    value={inputs.monthlyLeads}
                    onChange={(e) => setInputs({ ...inputs, monthlyLeads: Number(e.target.value) })}
                  />
                  <p className="text-xs text-gray-500 mt-1">How many leads enter your pipeline per month?</p>
                </div>
                
                <div>
                  <Label htmlFor="conversionRate">Conversion Rate (%)</Label>
                  <Input
                    id="conversionRate"
                    type="number"
                    step="0.1"
                    value={inputs.conversionRate}
                    onChange={(e) => setInputs({ ...inputs, conversionRate: Number(e.target.value) })}
                  />
                  <p className="text-xs text-gray-500 mt-1">What percentage of leads become customers?</p>
                </div>
                
                <div>
                  <Label htmlFor="averageDealSize">Average Deal Size ($)</Label>
                  <Input
                    id="averageDealSize"
                    type="number"
                    value={inputs.averageDealSize}
                    onChange={(e) => setInputs({ ...inputs, averageDealSize: Number(e.target.value) })}
                  />
                  <p className="text-xs text-gray-500 mt-1">Average revenue per customer</p>
                </div>
                
                <div>
                  <Label htmlFor="campaignCost">Monthly Campaign Cost ($)</Label>
                  <Input
                    id="campaignCost"
                    type="number"
                    value={inputs.campaignCost}
                    onChange={(e) => setInputs({ ...inputs, campaignCost: Number(e.target.value) })}
                  />
                  <p className="text-xs text-gray-500 mt-1">Total monthly spend on sales/marketing</p>
                </div>
                
                <Button 
                  onClick={handleCalculateClick} 
                  className="w-full bg-gray-900 hover:bg-gray-800"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <Calculator className="w-4 h-4 mr-2" />
                      Calculate ROI
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg mb-6">Your Results</h2>
              
              {results ? (
                <div className="space-y-4">
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Percent className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Return on Investment</p>
                        <p className={`text-2xl font-bold ${results.roi >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {results.roi.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ${results.totalRevenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Customers Gained</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {results.customersGained}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Cost Per Acquisition</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ${results.costPerAcquisition.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600">
                      {results.roi >= 100 ? (
                        <span className="text-emerald-600">Great ROI! Your campaigns are performing well above average.</span>
                      ) : results.roi >= 0 ? (
                        <span className="text-amber-600">Positive ROI. There's room for optimization.</span>
                      ) : (
                        <span className="text-red-600">Negative ROI. Consider reviewing your strategy.</span>
                      )}
                    </p>
                  </div>

                  {hasUnlocked && (
                    <div className="pt-2">
                      <Button onClick={calculateROI} variant="outline" className="w-full">
                        Recalculate
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-8 min-h-[300px] flex items-center justify-center">
                  <p className="text-gray-400 text-center">
                    Enter your numbers and click "Calculate ROI" to see your results
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        isLoading={isLoading}
        toolName="ROI Calculator"
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
