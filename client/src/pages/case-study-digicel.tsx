import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Database, Building2, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import digicelImage from "@assets/image_1766412071659.png";

export default function CaseStudyDigicel() {
  useEffect(() => {
    document.title = "Case Study: Digicel Group | Grunt";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/case-studies">
            <Button variant="ghost" className="text-gray-500 hover:text-gray-900 -ml-4" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies
            </Button>
          </Link>
        </div>
      </header>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Unified Internal Assistant</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
            Digicel Group
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Caribbean telecom with 14 million subscribers unified internal knowledge access across 31 markets using AI.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img 
              src={digicelImage} 
              alt="Digicel Business" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Digicel Group is the leading mobile network operator in the Caribbean and Central America, serving 
              over 14 million subscribers across 31 markets. With operations spanning from Jamaica to Panama, 
              the company's internal knowledge was scattered across dozens of systems, SharePoint sites, and 
              department-specific repositories.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Regional managers in Trinidad couldn't easily access product specs from the Honduras team. 
              Customer service in Barbados had different documentation than their counterparts in Haiti. 
              Finance teams spent hours tracking down pricing approvals that lived in someone's email inbox.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We had 4,200 employees across multiple time zones," explained Carlos Mendez, VP of Digital 
              Transformation. "Getting the right information to the right person at the right time was 
              becoming a competitive disadvantage. New hires took months to become productive because 
              they didn't know where to find anything."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            In Q4 2023, Digicel deployed Grunt's Unified Internal Assistant across their organization. 
            The implementation connected to their existing data sources while respecting departmental 
            access controls and compliance requirements.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Database className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-medium text-gray-900">Unified Knowledge Graph</h3>
              </div>
              <p className="text-sm text-gray-500">
                Connected 23 internal systems including SharePoint, Confluence, Salesforce, and legacy telecom databases.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Department-Aware Access</h3>
              </div>
              <p className="text-sm text-gray-500">
                AI understands organizational structure—Finance sees financial data, Operations sees network data, each with appropriate permissions.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">24/7 Multi-Language Support</h3>
              </div>
              <p className="text-sm text-gray-500">
                Answers queries in English, Spanish, and French—matching the linguistic diversity of their Caribbean and LatAm operations.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900">Compliance & Audit Trail</h3>
              </div>
              <p className="text-sm text-gray-500">
                Full logging of all queries for regulatory compliance, with data residency requirements met for each jurisdiction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Results</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            After 8 months of deployment, Digicel measured significant improvements in operational efficiency 
            and employee productivity. The assistant now handles over 12,000 internal queries per week.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">67%</p>
              <p className="text-sm text-gray-500">faster time-to-answer for internal queries</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">$2.3M</p>
              <p className="text-sm text-gray-500">annual productivity savings</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">41%</p>
              <p className="text-sm text-gray-500">reduction in new hire onboarding time</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
            <h3 className="font-medium text-gray-900 mb-3">Department-Specific Wins</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• <strong>Customer Service:</strong> First-call resolution improved 23% with instant access to product knowledge</li>
              <li>• <strong>Finance:</strong> Month-end close reduced by 2 days through faster cross-department data retrieval</li>
              <li>• <strong>Network Operations:</strong> MTTR (mean time to repair) decreased 18% with instant access to technical documentation</li>
              <li>• <strong>HR:</strong> 89% of routine policy questions now answered by AI, freeing team for strategic work</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 italic mb-4">
              "Before, finding the right information was like archaeology. Now our people ask a question and 
              get an answer in seconds—with sources they can verify. It's changed how we operate as a company. 
              Our regional teams finally feel connected to the same knowledge base."
            </p>
            <p className="text-sm text-gray-500">
              — Carlos Mendez, VP of Digital Transformation, Digicel Group
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to unify your organization's knowledge?
          </h2>
          <p className="text-gray-500 mb-8">
            Learn how the Unified Internal Assistant can transform your enterprise.
          </p>
          <Link href="/">
            <Button size="lg" data-testid="button-get-started">
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/case-studies">
            <span className="text-sm text-gray-400 hover:text-gray-600">
              View All Case Studies
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
