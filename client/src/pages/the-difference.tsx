import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { 
  ArrowRight,
  Zap,
  Puzzle,
  Code,
  Inbox,
  Rocket
} from "lucide-react";

export default function TheDifference() {
  useEffect(() => {
    document.title = "The Difference - Grunt AI";
  }, []);

  const competitors = [
    { name: "Zapier", icon: Zap, href: "/compare/zapier", color: "orange" },
    { name: "Make.com", icon: Puzzle, href: "/compare/make", color: "purple" },
    { name: "N8N", icon: Code, href: "/compare/n8n", color: "green" },
    { name: "Respond.io", icon: Inbox, href: "/compare/respond-io", color: "blue" },
    { name: "GoHighLevel", icon: Rocket, href: "/compare/gohighlevel", color: "red" },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200 hover:border-orange-400" },
      purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200 hover:border-purple-400" },
      green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200 hover:border-green-400" },
      blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200 hover:border-blue-400" },
      red: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200 hover:border-red-400" },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
              We're not another CRM, lead gen, or automation tool.
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We help you <span className="text-primary font-semibold">talk to your customers</span> to figure out what to build and what to sell—so your business can actually grow.
            </p>
          </section>

          <section className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">Two ways to grow a business</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-1">Internal Growth</h3>
                <p className="text-gray-600 text-sm">
                  Get more from what you have. Raise prices, upsell, reduce churn, improve conversions.
                </p>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-1">External Growth</h3>
                <p className="text-gray-600 text-sm">
                  Add more inputs. New customers, new markets, new products, more marketing.
                </p>
              </div>
            </div>
            
            <p className="text-gray-700 mt-6 pt-6 border-t border-gray-100">
              Both require talking to customers. But most teams suck at this—and current apps don't help.
            </p>
            <p className="text-gray-600 text-sm mt-2">
              We built dozens of features that failed because customers didn't want them. That's why we built Grunt.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-serif text-2xl text-gray-900 mb-6 text-center">
              How Grunt compares
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {competitors.map((competitor) => {
                const colors = getColorClasses(competitor.color);
                return (
                  <Link key={competitor.name} href={competitor.href}>
                    <div className={`${colors.bg} rounded-xl p-4 border-2 ${colors.border} transition-all hover:shadow-md cursor-pointer group`}>
                      <div className="flex items-center gap-3">
                        <competitor.icon className={`w-5 h-5 ${colors.text}`} />
                        <span className="font-medium text-gray-900">vs {competitor.name}</span>
                        <ArrowRight className={`w-4 h-4 ${colors.text} ml-auto opacity-0 group-hover:opacity-100 transition-opacity`} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="text-center">
            <Link href="/#demo-section">
              <button className="bg-primary text-white font-semibold px-8 py-3 rounded-xl hover:bg-primary/90 transition-colors">
                See It In Action
              </button>
            </Link>
          </section>
          
        </div>
      </main>
      
      <FooterGeneral />
    </div>
  );
}
