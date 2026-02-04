import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Users, MessageSquare } from "lucide-react";
import { SiZapier, SiMake, SiAirbnb, SiSlack, SiDropbox } from "react-icons/si";

export default function TheDifference() {
  useEffect(() => {
    document.title = "The Difference - Grunt AI";
  }, []);

  const competitors = [
    { name: "Zapier", logo: "zapier", href: "/compare/zapier" },
    { name: "Make.com", logo: "make", href: "/compare/make" },
    { name: "N8N", logo: "n8n", href: "/compare/n8n" },
    { name: "Respond.io", logo: "respondio", href: "/compare/respond-io" },
    { name: "GoHighLevel", logo: "gohighlevel", href: "/compare/gohighlevel" },
  ];

  const successStories = [
    {
      company: "Airbnb",
      logo: SiAirbnb,
      logoColor: "text-[#FF5A5F]",
      thought: "We need better photos of listings",
      wanted: "Hosts needed trust signals and personal connection with guests",
      howTheyLearned: "Brian Chesky stayed with hosts and experienced the anxiety firsthand",
    },
    {
      company: "Slack",
      logo: SiSlack,
      logoColor: "text-[#4A154B]",
      thought: "Teams need better group chat",
      wanted: "People wanted to reduce email overload and find information fast",
      howTheyLearned: "Months of daily conversations with beta users before public launch",
    },
    {
      company: "Dropbox",
      logo: SiDropbox,
      logoColor: "text-[#0061FF]",
      thought: "People need cloud file storage",
      wanted: "Users just wanted files to work across all their devices seamlessly",
      howTheyLearned: "Drew Houston watched friends struggle with USB drives and email attachments",
    },
  ];

  return (
    <div className="min-h-screen" dir="ltr">
      <Navbar />
      
      <section className="bg-[#f8f6f1] pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">
            The Difference
          </h1>
          <p className="text-xl md:text-2xl text-gray-900 font-medium mb-4">
            We're not another CRM, lead gen, or automation tool.
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We help you talk to your customers to figure out what to build and what to sell—so your business can actually grow.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3 text-center">
            There are two ways to grow
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Most teams and small business owners suck at both... because they don't know how to ask the right questions or what signals to listen for.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-serif text-2xl text-gray-900 mb-3">Internal Growth</h3>
              <p className="text-gray-600">
                Get more from what you already have. Raise prices, upsell existing customers, reduce churn, and improve conversion rates.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-serif text-2xl text-gray-900 mb-3">External Growth</h3>
              <p className="text-gray-600">
                Add more inputs. Acquire new customers, enter new markets, launch new products. More volume, more revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-3 text-center">
            Great businesses are built on listening
          </h2>
          <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto">
            The biggest startups won because they talked to customers obsessively.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {successStories.map((story) => (
              <div key={story.company} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <story.logo className={`w-8 h-8 ${story.logoColor}`} />
                  <h3 className="font-semibold text-white">{story.company}</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">They thought</p>
                    <p className="text-sm text-gray-300">"{story.thought}"</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Customers wanted</p>
                    <p className="text-sm text-white">"{story.wanted}"</p>
                  </div>
                  
                  <div className="pt-2 border-t border-gray-700">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">How they learned</p>
                    <p className="text-xs text-gray-400">{story.howTheyLearned}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary rounded-2xl p-8 text-center text-white">
            <MessageSquare className="w-10 h-10 mx-auto mb-4 opacity-80" />
            <h3 className="font-serif text-2xl md:text-3xl mb-3">
              We help with that.
            </h3>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">
              That's what makes us different. We're not here to automate your workflows. We're here to help you have real conversations that reveal what customers actually want.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-gray-900 mb-8 text-center">
            See the difference
          </h2>
          
          <div className="space-y-3 mb-12">
            {competitors.map((competitor) => (
              <Link key={competitor.name} href={competitor.href}>
                <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer group flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      {competitor.logo === "zapier" && <SiZapier className="w-5 h-5 text-orange-500" />}
                      {competitor.logo === "make" && <SiMake className="w-5 h-5 text-purple-600" />}
                      {competitor.logo === "n8n" && <span className="text-sm font-bold text-green-600">n8n</span>}
                      {competitor.logo === "respondio" && <span className="text-xs font-bold text-blue-600">R.io</span>}
                      {competitor.logo === "gohighlevel" && <span className="text-xs font-bold text-red-600">GHL</span>}
                    </div>
                    <span className="font-medium text-gray-900 text-lg">Grunt vs {competitor.name}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/#demo-section">
              <button className="bg-primary text-white font-semibold px-8 py-3 rounded-xl hover:bg-primary/90 transition-colors">
                See It In Action
              </button>
            </Link>
          </div>
        </div>
      </section>
      
      <FooterGeneral />
    </div>
  );
}
