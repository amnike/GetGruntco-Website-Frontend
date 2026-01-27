import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Megaphone, ShoppingBag, Rocket, Users, RefreshCw, Target, ArrowRight, CheckCircle, Sparkles } from "lucide-react";

const useCases = [
  {
    icon: Rocket,
    title: "Launching a New Product",
    scenario: "You're about to launch a new product line but you're not sure how to position it. You've done competitor research, but you don't know what message will actually resonate.",
    problem: "You could run A/B tests, but that costs money and takes time. You could do focus groups, but they're expensive and people say one thing and do another. You're basically guessing.",
    solution: "Grunt talks to your existing customers about the problem your new product solves. It uncovers the exact language they use, the situations where they'd need it, and what would make them actually buy.",
    result: "You launch with messaging that hits home because it's built from real conversations, not assumptions."
  },
  {
    icon: ShoppingBag,
    title: "Founders Struggling with Positioning",
    scenario: "You started a honey business. You know your product is great, but nothing's selling. You've tried different pricing, different ads, different platforms. Nothing works.",
    problem: "You don't know if the problem is your product, your price, your marketing, or if you're just selling to the wrong people. You're burning money on ads without knowing what's wrong.",
    solution: "Grunt talks to your customers and potential customers. It finds out what they actually use honey for, what makes them choose one brand over another, what words they use to describe 'good' honey, and what would make them buy more.",
    result: "You discover that your customers care about local sourcing, not organic certifications (which you've been emphasizing). You reposition and sales start moving."
  },
  {
    icon: RefreshCw,
    title: "Understanding Churn",
    scenario: "Customers are leaving and you're not sure why. Exit surveys get low response rates and generic answers like 'too expensive' or 'found a better option.'",
    problem: "You need to know the real reasons people leave, but nobody wants to fill out a survey. The insights you do get are surface-level and unhelpful.",
    solution: "Grunt has actual conversations with churned customers. It asks what they were trying to accomplish, where things went wrong, and what would have made them stay. It gets the specific, honest answers surveys can't.",
    result: "You find out that customers weren't actually leaving because of price - they were leaving because onboarding was confusing and they never fully adopted the product."
  },
  {
    icon: Target,
    title: "Campaign Message Testing",
    scenario: "You're planning a major campaign and have three different messaging angles. Each has internal support, but you need to pick one.",
    problem: "You could just pick the one your CMO likes, run it, and see what happens. But that's a big bet with real budget behind it.",
    solution: "Grunt tests all three messaging angles in conversations with your target audience. It shows them the concepts, asks what resonates, and digs into why. It's like a focus group at scale.",
    result: "You learn that the 'save money' angle only appeals to a small segment, while the 'save time' angle resonates with everyone. You go with 'save time' and the campaign outperforms."
  },
  {
    icon: Users,
    title: "Building Customer Personas",
    scenario: "Your personas are outdated stereotypes based on demographics. 'Millennial Mary' doesn't tell you anything useful about how to market to her.",
    problem: "Good personas are built from customer research, but that research is expensive and time-consuming. So you end up with personas that don't reflect reality.",
    solution: "Grunt interviews customers across different segments. It asks about their goals, challenges, decision-making process, and what influences them. Then it synthesizes patterns into personas built on real behavior.",
    result: "Your new personas are based on what customers actually do and say, not assumptions about what millennials or baby boomers might want."
  },
  {
    icon: Sparkles,
    title: "Product-Market Fit Validation",
    scenario: "You think you've found product-market fit, but you're not certain. Some customers love you, others churn quickly. Metrics are mixed.",
    problem: "You need to know if you're solving a real problem well, or if you've just gotten lucky with a few early adopters. The difference matters for how you should be investing.",
    solution: "Grunt talks to both your power users and your churned customers. It finds out what makes power users so engaged and what churned customers were missing. It identifies the gap.",
    result: "You discover your product-market fit is strong for one specific use case (that you weren't focused on) and weak for the use case you've been marketing. You double down on what's working."
  }
];

export default function MarketingUseCases() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              For Marketing Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
              Marketing Use Cases
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real scenarios where marketing teams and founders use Grunt to understand what customers actually want.
            </p>
          </div>

          <div className="space-y-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <useCase.icon className="w-6 h-6 text-purple-600" />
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
                  
                  <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700 font-medium">{useCase.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-purple-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-serif text-3xl mb-4">Stop guessing. Start knowing.</h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              The best marketing comes from understanding what customers actually want - not what you think they want.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketing">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50 rounded-xl px-8">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/marketing/how-it-works">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-purple-500 rounded-xl px-8">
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
