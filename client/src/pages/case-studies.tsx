import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const caseStudies = [
  {
    id: "sadler-real-estate",
    title: "Sadler Real Estate Group",
    industry: "Real Estate",
    metric: "$14.5M",
    metricLabel: "in closed deals",
    description: "How a top-producing team used AI lead qualification to focus only on pre-approved buyers ready to move.",
    href: "/case-study/sadler",
    color: "bg-green-50",
    textColor: "text-green-700",
  },
  {
    id: "bright-smile-dental",
    title: "Bright Smile Dental Group",
    industry: "Healthcare",
    metric: "47%",
    metricLabel: "reduction in no-shows",
    description: "A multi-location dental practice automated patient follow-ups and recovered $127K in unfinished treatments.",
    href: "/case-study/bright-smile",
    color: "bg-blue-50",
    textColor: "text-blue-700",
  },
  {
    id: "metro-health-clinic",
    title: "Metro Health Clinic",
    industry: "Healthcare",
    metric: "3x",
    metricLabel: "more reactivations",
    description: "How a busy clinic brought back inactive patients and filled their schedule without hiring additional staff.",
    href: "/case-study/metro-health",
    color: "bg-purple-50",
    textColor: "text-purple-700",
  },
  {
    id: "digicel-group",
    title: "Digicel Group",
    industry: "Enterprise",
    metric: "$2.3M",
    metricLabel: "annual productivity savings",
    description: "How a Caribbean telecom unified internal knowledge across 31 markets and 4,200 employees with AI.",
    href: "/case-study/digicel",
    color: "bg-red-50",
    textColor: "text-red-700",
  },
  {
    id: "airline-boarding",
    title: "The Boarding Gate Incident",
    industry: "Internal Assistant",
    metric: "100%",
    metricLabel: "preventable",
    description: "The true story of how fragmented information cost one family their Christmas vacation — and why we built what we built.",
    href: "/case-study/airline-boarding",
    color: "bg-amber-50",
    textColor: "text-amber-700",
  },
];

export default function CaseStudies() {
  useEffect(() => {
    document.title = "Grunt AI - Case Studies";
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f5]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
            Case Studies
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            See how businesses across industries are using Grunt to grow revenue and save time.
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
                className="block bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-xl group"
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
