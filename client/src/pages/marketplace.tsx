import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ExpertProfilesMockup } from "@/components/expert-profiles-mockup";
import { 
  Users, 
  MessageCircle, 
  BarChart3, 
  Zap, 
  Target, 
  Globe, 
  Building2, 
  Briefcase,
  TrendingUp,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Link } from "wouter";

const audienceCategories = [
  {
    icon: Building2,
    title: "Enterprise Decision Makers",
    description: "C-suite executives and senior leaders across Fortune 500 companies",
    count: "2,500+",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Briefcase,
    title: "B2B Professionals",
    description: "Industry experts in SaaS, fintech, healthcare, and manufacturing",
    count: "15,000+",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: TrendingUp,
    title: "Startup Founders",
    description: "Entrepreneurs and founders from seed to Series C companies",
    count: "5,000+",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Users,
    title: "Consumer Panelists",
    description: "Verified consumers across demographics, interests, and behaviors",
    count: "50,000+",
    color: "bg-amber-100 text-amber-600"
  }
];

const features = [
  {
    icon: MessageCircle,
    title: "Real Conversations",
    description: "Our AI agents conduct natural, in-depth conversations with real people—not just survey clicks."
  },
  {
    icon: Target,
    title: "Precise Targeting",
    description: "Reach exactly who you need based on industry, role, company size, and buying behavior."
  },
  {
    icon: BarChart3,
    title: "Actionable Insights",
    description: "Get synthesized reports with quotes, sentiment analysis, and clear recommendations."
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Collect insights in hours, not weeks. Our agents work around the clock."
  },
  {
    icon: Shield,
    title: "Quality Verified",
    description: "Every respondent is verified for identity, role, and industry expertise."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Access audiences across 50+ countries in their native languages."
  }
];

const useCases = [
  {
    title: "Product Research",
    description: "Understand what features matter most before you build",
    examples: ["Feature prioritization", "Pricing sensitivity", "Competitive analysis"]
  },
  {
    title: "Market Validation",
    description: "Test your positioning and messaging with real buyers",
    examples: ["Message testing", "Brand perception", "Go-to-market strategy"]
  },
  {
    title: "Customer Discovery",
    description: "Learn about pain points, workflows, and buying processes",
    examples: ["Pain point mapping", "Buyer journey research", "Persona development"]
  }
];

export default function Marketplace() {
  useEffect(() => {
    document.title = "Marketplace - Talk to Real Industry Experts | Grunt AI";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            Research Marketplace
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-[1.15] mb-6">
            Talk to real people.
            <span className="block text-gray-400 italic">Get real insights.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Access thousands of verified industry experts and consumers. Our AI agents conduct deep conversations on your behalf—delivering actionable insights in hours, not weeks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-lg rounded-xl"
            >
              Start a Research Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-gray-300 text-gray-700 hover:bg-white font-semibold px-8 py-6 text-lg rounded-xl"
            >
              Browse Audiences
            </Button>
          </div>
        </div>
      </section>

      {/* Expert Profiles */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ExpertProfilesMockup />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
              How it works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get from question to insight in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold tracking-tight">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Define your audience</h3>
              <p className="text-gray-600 leading-relaxed">
                Tell us who you want to talk to. Filter by industry, role, company size, geography, or custom criteria.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold tracking-tight">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Share your questions</h3>
              <p className="text-gray-600 leading-relaxed">
                Provide your research objectives. Our AI crafts conversational scripts that feel natural and dig deep.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold tracking-tight">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Get actionable insights</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive synthesized reports with key themes, direct quotes, and clear recommendations you can act on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Categories */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Access pre-verified audiences
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every participant is verified for role, industry, and expertise
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audienceCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4`}>
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gray-700">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {category.description}
                </p>
                <div className="text-sm font-medium text-gray-900">
                  {category.count} <span className="text-gray-500">available</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-600 mb-4">Need a custom audience? We can source it.</p>
            <Button variant="outline" className="rounded-xl">
              Request Custom Audience
            </Button>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Research that drives decisions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From product development to go-to-market strategy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-[#f8f6f1] rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {useCase.description}
                </p>
                <ul className="space-y-3">
                  {useCase.examples.map((example, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
              Why teams choose Grunt Marketplace
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Beyond traditional surveys
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Conversations reveal what checkboxes can't
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">Traditional Surveys</div>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">×</span>
                  <span>Multiple choice limits depth</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">×</span>
                  <span>Low completion rates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">×</span>
                  <span>Can't probe follow-up questions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">×</span>
                  <span>Weeks to collect responses</span>
                </li>
              </ul>
            </div>

            <div className="bg-white text-gray-900 rounded-2xl p-8">
              <div className="text-sm font-medium text-purple-600 uppercase tracking-wider mb-4">Grunt Marketplace</div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Deep, open-ended conversations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>High engagement from verified experts</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>AI agents adapt and dig deeper</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Insights delivered in hours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-6">
            Ready to talk to your market?
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Start your first research project today. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-lg rounded-xl"
            >
              Start Free Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Link href="/sales">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-gray-300 text-gray-700 hover:bg-white font-semibold px-8 py-6 text-lg rounded-xl w-full sm:w-auto"
              >
                Talk to Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
