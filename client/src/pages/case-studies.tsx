import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const caseStudies = [
  {
    id: "frank-body",
    title: "Frank Body",
    industry: "Marketing + Sales",
    metric: "89%",
    metricLabel: "conversion increase",
    description: "How Australia's cult skincare brand discovered what product to build next — then fixed why customers weren't buying it.",
    href: "/case-study/frank-body",
    color: "bg-pink-50",
    textColor: "text-pink-700",
  },
  {
    id: "grupo-exito",
    title: "Grupo Éxito",
    industry: "Marketing Team",
    metric: "87%",
    metricLabel: "response rate",
    description: "How Colombia's largest grocery retailer uncovered why shoppers were switching to discount stores — and won them back.",
    href: "/case-study/grupo-exito",
    color: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  {
    id: "caribbean-foods",
    title: "Caribbean Foods Co.",
    industry: "Marketing Team",
    metric: "10x",
    metricLabel: "faster than traditional research",
    description: "A CPG brand discovered why their new hot sauce wasn't selling in Trinidad — and pivoted before losing the market.",
    href: "/case-study/caribbean-foods",
    color: "bg-orange-50",
    textColor: "text-orange-700",
  },
  {
    id: "supermercados-nacional",
    title: "Supermercados Nacional",
    industry: "Marketing Team",
    metric: "85%",
    metricLabel: "less than traditional research",
    description: "How a Dominican grocery chain used AI conversations to understand why customers abandoned their loyalty program.",
    href: "/case-study/supermercados-nacional",
    color: "bg-blue-50",
    textColor: "text-blue-700",
  },
  {
    id: "sagicor",
    title: "Sagicor Bank",
    industry: "Sales Team",
    metric: "$6.8M",
    metricLabel: "in credit activated",
    description: "How a Caribbean bank converted 12,000 pre-approved credit offers into new customers using AI conversations.",
    href: "/case-study/sagicor",
    color: "bg-amber-50",
    textColor: "text-amber-700",
  },
  {
    id: "flor-de-cana",
    title: "Northstar Heating & Cooling",
    industry: "Sales Team",
    metric: "$8,400",
    metricLabel: "recovered from lapsed customers",
    description: "How a Calgary HVAC company discovered customers with broken furnaces weren't calling — because they were afraid of the quote.",
    href: "/case-study/flor-de-cana",
    color: "bg-blue-50",
    textColor: "text-blue-700",
  },
  {
    id: "maple-dental",
    title: "Maple Leaf Dental Group",
    industry: "Sales Team",
    metric: "$14,200",
    metricLabel: "recovered from incomplete treatments",
    description: "How a Toronto dental group discovered their own dentists were accidentally telling patients to skip half the treatment plan.",
    href: "/case-study/maple-dental",
    color: "bg-teal-50",
    textColor: "text-teal-700",
  },
];

export default function CaseStudies() {
  useEffect(() => {
    document.title = "Grunt AI - Case Studies";
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Case Studies
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            See how businesses across Latin America and the Caribbean are using Grunt to understand their customers and drive revenue.
          </p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {caseStudies.map((study) => (
              <Link 
                key={study.id}
                href={study.href}
                className="block bg-white rounded-2xl p-8 border border-gray-200 transition-all duration-300 hover:shadow-lg group"
                data-testid={`card-case-study-${study.id}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <span className={`inline-block text-xs px-3 py-1 ${study.color} ${study.textColor} rounded-full mb-3`}>
                      {study.industry}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {study.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{study.metric}</div>
                      <div className="text-sm text-gray-500">{study.metricLabel}</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
