import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const caseStudies = [
  {
    id: "frank-body",
    title: "Frank Body",
    industry: "DTC Skincare",
    metric: "89%",
    metricLabel: "conversion increase",
    description: "How Australia's cult skincare brand discovered what product to build next — then fixed why customers weren't buying it.",
    href: "/case-study/frank-body",
    color: "bg-pink-50",
    textColor: "text-pink-700",
  },
  {
    id: "lush",
    title: "Lush",
    industry: "DTC Beauty & Bath",
    metric: "+23%",
    metricLabel: "revenue per session",
    description: "Visitors were browsing Lush's gift sets but leaving without buying. Grunt found they couldn't tell what was actually inside each set — and fixed it.",
    href: "/case-study/lush",
    color: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  {
    id: "uniqlo",
    title: "Uniqlo",
    industry: "Apparel & Basics",
    metric: "+18%",
    metricLabel: "add-to-cart rate",
    description: "Shoppers were hesitating on Uniqlo's fabric technology pages. Grunt discovered they didn't understand what 'AIRism' or 'HeatTech' actually meant — and rewrote the copy.",
    href: "/case-study/uniqlo",
    color: "bg-red-50",
    textColor: "text-red-700",
  },
  {
    id: "lululemon",
    title: "Lululemon",
    industry: "Athletic Apparel",
    metric: "+31%",
    metricLabel: "product page conversions",
    description: "Visitors were comparing leggings but couldn't figure out the difference between fabrics. Grunt added a plain-language comparison and cut bounce rate in half.",
    href: "/case-study/lululemon",
    color: "bg-gray-100",
    textColor: "text-gray-700",
  },
  {
    id: "aritzia",
    title: "Aritzia",
    industry: "Women's Fashion",
    metric: "+27%",
    metricLabel: "checkout completion",
    description: "Shoppers were adding items to cart but abandoning at checkout. Grunt found they were unsure about fit and returns — and surfaced the return policy at the right moment.",
    href: "/case-study/aritzia",
    color: "bg-amber-50",
    textColor: "text-amber-700",
  },
  {
    id: "luseta",
    title: "Luseta Beauty",
    industry: "Haircare DTC",
    metric: "+34%",
    metricLabel: "revenue uplift",
    description: "Luseta's best-selling shampoo page had a 71% bounce rate. Grunt discovered visitors wanted to see results on their hair type — and deployed before-and-after photos by hair type.",
    href: "/case-study/luseta",
    color: "bg-purple-50",
    textColor: "text-purple-700",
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
            Real revenue uplift from real e-commerce brands. See how Grunt finds the problems visitors won't tell you about — and fixes them automatically.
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
