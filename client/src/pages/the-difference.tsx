import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  TrendingUp,
  TrendingDown,
  Users,
  MessageSquare,
  ArrowRight,
  DollarSign,
  ShoppingCart,
  Target,
  Zap,
  Puzzle,
  Code,
  Inbox,
  Rocket,
  Heart,
  RefreshCw,
  UserPlus,
  Globe,
  Megaphone,
  Building2
} from "lucide-react";

export default function TheDifference() {
  useEffect(() => {
    document.title = "The Difference - Grunt AI | We're Not Another CRM or Automation Tool";
  }, []);

  const internalGrowthExamples = [
    { icon: DollarSign, text: "Raise prices" },
    { icon: RefreshCw, text: "Increase purchase frequency" },
    { icon: ShoppingCart, text: "Increase average order value" },
    { icon: TrendingUp, text: "Upsell / cross-sell" },
    { icon: Heart, text: "Reduce churn" },
    { icon: Target, text: "Improve conversion rates" },
    { icon: Users, text: "Improve retention & lifetime value" },
  ];

  const externalGrowthExamples = [
    { icon: UserPlus, text: "Acquire more customers" },
    { icon: Globe, text: "Enter new markets" },
    { icon: TrendingUp, text: "Add new distribution channels" },
    { icon: ShoppingCart, text: "Launch new products" },
    { icon: Users, text: "Hire more salespeople" },
    { icon: Megaphone, text: "Spend more on marketing" },
    { icon: Building2, text: "Acquire another company" },
  ];

  const competitors = [
    {
      name: "Zapier",
      icon: Zap,
      description: "Workflow automation that moves data between apps",
      href: "/compare/zapier",
      color: "orange"
    },
    {
      name: "Make.com",
      icon: Puzzle,
      description: "Visual automation builder for complex workflows",
      href: "/compare/make",
      color: "purple"
    },
    {
      name: "N8N",
      icon: Code,
      description: "Open-source workflow automation platform",
      href: "/compare/n8n",
      color: "green"
    },
    {
      name: "Respond.io",
      icon: Inbox,
      description: "Unified inbox for customer messaging",
      href: "/compare/respond-io",
      color: "blue"
    },
    {
      name: "GoHighLevel",
      icon: Rocket,
      description: "All-in-one marketing & CRM platform",
      href: "/compare/gohighlevel",
      color: "red"
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200 hover:border-orange-300" },
      purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200 hover:border-purple-300" },
      green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200 hover:border-green-300" },
      blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200 hover:border-blue-300" },
      red: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200 hover:border-red-300" },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-6 leading-tight">
              We're not another CRM, lead gen, or automation tool.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're here to help you <span className="text-primary font-semibold">talk to your customers</span> to figure out what to build and what to sell—so your business can actually grow.
            </p>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-serif text-3xl text-gray-900 mb-6 text-center">
              There are two ways to grow a business
            </h2>
            <p className="text-gray-600 text-center mb-12 text-lg">
              And both require talking to customers.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-gray-900">Internal Growth</h3>
                    <p className="text-blue-600 font-medium text-sm">Lower risk, higher profit</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">
                  <strong>Grow revenue from what you already have.</strong> You increase output without changing who you sell to.
                </p>
                
                <div className="space-y-3 mb-6">
                  {internalGrowthExamples.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-700 text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-white/70 rounded-lg p-4 border border-blue-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-gray-900">Why it works:</span> Same customers. Same market. You extract more value per unit of effort. Acquisition costs are stable, systems already exist, and you already understand the customer.
                  </p>
                  <p className="text-sm text-blue-600 font-medium mt-2">
                    Most profitable companies grow here first.
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl p-6 border border-amber-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-gray-900">External Growth</h3>
                    <p className="text-amber-600 font-medium text-sm">Higher risk, top-line focused</p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">
                  <strong>Add more inputs.</strong> You grow by increasing scale—more volume means more revenue.
                </p>
                
                <div className="space-y-3 mb-6">
                  {externalGrowthExamples.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-amber-500" />
                      <span className="text-gray-700 text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-white/70 rounded-lg p-4 border border-amber-100">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-gray-900">Why it's risky:</span> CAC usually increases, complexity increases, and execution errors compound. This is how companies chase top-line growth—but without solid foundations, it falls apart.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gray-900 rounded-2xl p-8 md:p-12 shadow-lg mb-16 text-white">
            <h2 className="font-serif text-3xl text-center mb-6">
              But most teams suck at this.
            </h2>
            <p className="text-gray-300 text-center text-lg mb-8 max-w-2xl mx-auto">
              And your current apps don't help. We know this because we built dozens of features and products that failed to sell—because the customers simply didn't want them.
            </p>
            
            <div className="flex justify-center mb-8">
              <div className="w-20 h-1 bg-primary rounded-full"></div>
            </div>
            
            <h3 className="font-serif text-2xl text-center mb-4">
              This is why we built Grunt.
            </h3>
            <p className="text-gray-300 text-center max-w-2xl mx-auto">
              An AI that actually talks to your customers—on WhatsApp, SMS, and Instagram—to understand what they want, what they'll pay for, and what you should build next. Not automation. Not CRM. <span className="text-primary font-semibold">Conversation.</span>
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-serif text-3xl text-gray-900 mb-4 text-center">
              How Grunt compares to your popular apps
            </h2>
            <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">
              Click on any comparison to see the detailed breakdown of why Grunt is fundamentally different.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {competitors.map((competitor) => {
                const colors = getColorClasses(competitor.color);
                return (
                  <Link key={competitor.name} href={competitor.href}>
                    <div className={`${colors.bg} rounded-xl p-5 border-2 ${colors.border} transition-all hover:shadow-md cursor-pointer group`}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center`}>
                          <competitor.icon className={`w-5 h-5 ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">Grunt vs {competitor.name}</h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{competitor.description}</p>
                      <div className={`flex items-center gap-1 ${colors.text} text-sm font-medium group-hover:gap-2 transition-all`}>
                        Read comparison <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="bg-primary rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-serif text-3xl mb-4">
              Ready to actually talk to your customers?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Stop guessing what to build. Start conversations that reveal what customers actually want—and will pay for.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#demo-section">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 rounded-xl">
                  See It In Action <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/sales">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold px-8 rounded-xl">
                  Learn More
                </Button>
              </Link>
            </div>
          </section>
          
        </div>
      </main>
      
      <FooterGeneral />
    </div>
  );
}
