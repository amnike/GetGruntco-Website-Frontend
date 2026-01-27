import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Building2, ShoppingBag, Briefcase, Landmark, Heart, ArrowRight, CheckCircle } from "lucide-react";

const useCases = [
  {
    icon: Building2,
    title: "B2B SaaS Companies",
    scenario: "You have a list of 2,000 companies using a competitor's product. Your sales team can only make 50 calls a day.",
    problem: "Most of these leads will never convert - they're happy with what they have. But buried in that list are 50-100 companies actively looking to switch. You just don't know which ones.",
    solution: "Grunt conversations with all 2,000 contacts to find the ones frustrated with their current solution. Within a week, your sales team has a prioritized list of hot leads who are ready to hear about alternatives.",
    result: "Instead of cold calling for months, your team closes deals with qualified prospects who came to them pre-warmed."
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    scenario: "You're a consulting firm that met 300 potential clients at a conference. You collected business cards but now they're sitting in a drawer.",
    problem: "Following up with everyone manually takes forever. Most will say 'not right now' anyway. But some of them genuinely need your help.",
    solution: "Grunt reaches out to all 300 contacts, has natural conversations about their current challenges, and identifies which ones are dealing with problems you can solve right now.",
    result: "You walk into meetings with prospects who already told Grunt exactly what they need help with. The conversation starts at 'here's how we solve your specific problem.'"
  },
  {
    icon: Landmark,
    title: "Financial Services",
    scenario: "You sell payment processing to mid-size businesses. You have a database of 5,000 CFOs but no idea who's unhappy with their current processor.",
    problem: "Cold calling CFOs is brutal. They're busy, skeptical, and get pitched constantly. Your SDRs burn out fast.",
    solution: "Grunt has respectful, professional conversations that uncover pain points - high fees, slow settlements, integration headaches. It surfaces the CFOs who are actively looking to switch.",
    result: "Your sales team only calls CFOs who've already expressed frustration with their current provider. Close rates go up, morale improves."
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Retail Tech",
    scenario: "You sell inventory management software to online retailers. You scraped a list of 10,000 Shopify stores but don't know who needs your product.",
    problem: "Not every Shopify store needs sophisticated inventory management. The small ones don't. But some are drowning in spreadsheets and desperately need a solution.",
    solution: "Grunt reaches out to store owners, asks about their current inventory challenges, and identifies which ones are struggling with stockouts, overselling, or manual tracking.",
    result: "You find the stores that actually need what you sell, not just the ones that fit a demographic profile."
  },
  {
    icon: Heart,
    title: "Healthcare & Dental",
    scenario: "You're a dental practice with 500 patients who haven't been in for 18+ months. They're overdue for checkups and probably have dental needs.",
    problem: "Your front desk can't call everyone. When they do call, most people don't answer or say they'll call back (and don't).",
    solution: "Grunt texts all 500 patients, has friendly conversations about their dental health, and identifies which ones have concerns - sensitivity, broken fillings, cosmetic issues they've been putting off.",
    result: "Your calendar fills up with patients who want to come in, not patients who feel nagged into scheduling."
  },
  {
    icon: Users,
    title: "Recruiting & Staffing",
    scenario: "You have a database of 3,000 candidates who applied in the past but weren't placed. Now you have new roles that might fit them.",
    problem: "Manually reaching out to old candidates is tedious. Many have moved on, but some are still looking.",
    solution: "Grunt re-engages all 3,000 candidates, asks about their current job situation, and identifies who's actively looking, passively open, or completely off the market.",
    result: "Your recruiters spend time with candidates who actually want new opportunities, not chasing people who took jobs 6 months ago."
  }
];

export default function SalesUseCases() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
              Sales Use Cases
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real scenarios where sales teams use Grunt to find buyers who are ready to buy right now.
            </p>
          </div>

          <div className="space-y-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <useCase.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl text-gray-900">{useCase.title}</h2>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">The Scenario</h3>
                    <p className="text-gray-700">{useCase.scenario}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">The Problem</h3>
                    <p className="text-gray-600">{useCase.problem}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">How Grunt Helps</h3>
                    <p className="text-gray-700">{useCase.solution}</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700 font-medium">{useCase.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-serif text-3xl mb-4">See yourself in one of these scenarios?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              If you have a list of contacts and you're not sure who's ready to buy, Grunt can help you find out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl px-8">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales/how-it-works">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-500 rounded-xl px-8">
                  See How It Works
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
