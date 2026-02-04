import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, Mail, MessageSquare, TrendingUp, Calculator, Target, FileText, Sparkles, Store, Building2, Palette, Lightbulb, Users } from "lucide-react";

const tools = [
  {
    id: "shopify-fix",
    icon: Store,
    title: "Fix My Shopify Store",
    description: "Get AI-powered recommendations to improve your Shopify store's conversions and user experience.",
    badge: "AI-Powered",
    color: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    id: "business-name",
    icon: Building2,
    title: "Business Name Generator",
    description: "Generate creative, memorable business names tailored to your industry and brand vision.",
    badge: "AI-Powered",
    color: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    id: "logo-generator",
    icon: Palette,
    title: "Logo Concept Generator",
    description: "Get instant logo concepts and design ideas for your brand with color schemes and typography.",
    badge: "Free Tool",
    color: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    id: "business-plan",
    icon: FileText,
    title: "Business Plan Generator",
    description: "Create a comprehensive business plan outline with market analysis, strategy, and financials.",
    badge: "AI-Powered",
    color: "bg-cyan-100",
    iconColor: "text-cyan-600",
  },
  {
    id: "business-idea",
    icon: Lightbulb,
    title: "Business Idea Generator",
    description: "Get personalized business ideas based on your skills, interests, and available resources.",
    badge: "AI-Powered",
    color: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    id: "consultation",
    icon: Users,
    title: "Free Business Consultation",
    description: "Schedule a complimentary 30-minute strategy session with our business growth experts.",
    badge: "Free Session",
    color: "bg-teal-100",
    iconColor: "text-teal-600",
  },
  {
    id: "cold-email",
    icon: Mail,
    title: "Cold Email Generator",
    description: "Generate personalized cold emails that get responses. Input your prospect details and value proposition.",
    badge: "AI-Powered",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    id: "whatsapp-templates",
    icon: MessageSquare,
    title: "WhatsApp Message Templates",
    description: "Ready-to-use WhatsApp message templates for sales, follow-ups, and customer engagement.",
    badge: "Free Templates",
    color: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    id: "sales-pitch",
    icon: TrendingUp,
    title: "Sales Pitch Generator",
    description: "Create compelling sales pitches tailored to your product and target audience in seconds.",
    badge: "AI-Powered",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    id: "follow-up",
    icon: FileText,
    title: "Follow-up Sequence Builder",
    description: "Build effective follow-up sequences that nurture leads and close more deals.",
    badge: "Free Templates",
    color: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    id: "roi-calculator",
    icon: Calculator,
    title: "Sales ROI Calculator",
    description: "Calculate the potential return on investment from your sales and marketing campaigns.",
    badge: "Calculator",
    color: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    id: "lead-scoring",
    icon: Target,
    title: "Lead Scoring Calculator",
    description: "Score and prioritize your leads based on behavior, demographics, and engagement.",
    badge: "Calculator",
    color: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];

export default function ToolsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-gray-600">100% Free Tools</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Free tools for sales
            <span className="block text-gray-400 italic">and marketing teams</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Save time with these free tools that will elevate your day-to-day. No signup required.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.id} href={`/tools/${tool.id}`}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-300 hover:shadow-lg transition-all cursor-pointer group h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${tool.color} rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${tool.iconColor}`} />
                      </div>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {tool.description}
                    </p>
                    <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                      <span>Try it free</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Need more power?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Grunt AI automates your entire sales and marketing outreach at scale. Find ready buyers hidden in your lead list.
          </p>
          <Link href="/sales">
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Learn More About Grunt AI
            </button>
          </Link>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
