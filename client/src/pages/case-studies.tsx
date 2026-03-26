import { useSEO } from "@/hooks/use-seo";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import appLogo1 from "@assets/Tazikis_Logo-Blue_1774436706234.png";
import appLogo2 from "@assets/image_1774437601572.png";
import appLogo3 from "@assets/45066honeygrow-wordmark_black_R_1774437134740.png";
import appLogo4 from "@assets/TG-New-Logo_Transparent-Background_1200x300px_(1)_1774437210250.webp";
import appLogo5 from "@assets/lLXakZdwSQ6uVE7qz82h_pbklogo1_1774437273972.png";
import appLogo6 from "@assets/logo-w-pink_1774437390919.png";
import appLogo7 from "@assets/mellow_mushroom-logo_brandlogos.net_bhbtr_1774436994701.png";

const caseStudies = [
  {
    logo: appLogo1,
    name: "Tazikis",
    industry: "Fast-Casual Mediterranean",
    color: "bg-blue-50",
    textColor: "text-blue-700",
    problem: "No digital loyalty system — regulars weren't coming back.",
    what: [
      "Built a branded loyalty app in 90 minutes, fully live",
      "Launched automated post-visit follow-up messages to drive return visits",
      "Created push notification campaigns tied to visit streaks and rewards",
    ],
    metric: "+40%",
    metricLabel: "repeat visits in 60 days",
    result: "The app was downloaded by 2,100+ customers in the first month. Repeat visit rate climbed 40% in 60 days — without a single coupon.",
  },
  {
    logo: appLogo2,
    name: "B.Good",
    industry: "Healthy Fast Food",
    color: "bg-green-50",
    textColor: "text-green-700",
    problem: "High drop-off at checkout — customers were leaving mid-order.",
    what: [
      "Added an AI sales chat to answer questions in real time during checkout",
      "Identified the top 3 hesitation moments from session replay data",
      "Deployed targeted reassurance messages at each drop-off point",
    ],
    metric: "+28%",
    metricLabel: "checkout completion rate",
    result: "Checkout abandonment dropped 33%. Completion rate jumped 28% in the first two weeks — with no changes to pricing or menu.",
  },
  {
    logo: appLogo3,
    name: "Honeygrow",
    industry: "Fast-Casual Grain Bowls",
    color: "bg-yellow-50",
    textColor: "text-yellow-700",
    problem: "New menu items weren't reaching existing customers.",
    what: [
      "Broadcast a WhatsApp campaign to 4,200 existing customers on launch day",
      "Created personalised menu recommendations based on each customer's past orders",
      "Timed the send for Tuesday lunch — their highest-traffic window",
    ],
    metric: "3×",
    metricLabel: "in-store traffic that week",
    result: "Three locations sold out of new items within 48 hours. In-store traffic tripled compared to the prior Tuesday — no paid ads, just WhatsApp.",
  },
  {
    logo: appLogo4,
    name: "Tender Greens",
    industry: "California-Style Fast-Casual",
    color: "bg-teal-50",
    textColor: "text-teal-700",
    problem: "Long wait times during peak hours were turning customers away.",
    what: [
      "Built an app-based pre-ordering system branded to Tender Greens",
      "Added real-time queue visibility so customers could time their arrival",
      "Deployed 'your order is ready' push notifications to eliminate lobby wait",
    ],
    metric: "−22 min",
    metricLabel: "average wait time",
    result: "Average wait dropped from 26 minutes to 4. Customer satisfaction scores rose 19%. Peak-hour revenue grew as fewer customers walked out.",
  },
  {
    logo: appLogo5,
    name: "Protein Bar",
    industry: "Health-Focused Fast Casual",
    color: "bg-orange-50",
    textColor: "text-orange-700",
    problem: "New city launch — didn't know which neighbourhoods to target.",
    what: [
      "Scanned competitor density, foot traffic patterns, and demographic data",
      "Identified the top 3 zip codes matching their ideal customer profile",
      "Ran a pre-launch WhatsApp and social campaign to build a waitlist",
    ],
    metric: "Month 2",
    metricLabel: "first location profitable",
    result: "800+ loyalty app sign-ups before opening day. The first location hit profitability in month 2 — beating their internal projection by 4 months.",
  },
  {
    logo: appLogo6,
    name: "Velvet Taco",
    industry: "Specialty Taco Chain",
    color: "bg-pink-50",
    textColor: "text-pink-700",
    problem: "Nashville drive-thru line was turning people away at the door.",
    what: [
      "Built a mobile pre-ordering app with live queue position tracking",
      "Sent push alerts when wait times dropped below 5 minutes",
      "Routed overflow demand to slower hours with time-sensitive offers",
    ],
    metric: "18 → 4 min",
    metricLabel: "average wait time",
    result: "Drive-thru wait dropped from 18 minutes to 4. Walk-aways fell by over half. Revenue per peak hour increased 31% in the first month.",
  },
  {
    logo: appLogo7,
    name: "Mellow Mushroom",
    industry: "Pizza Restaurant Chain",
    color: "bg-purple-50",
    textColor: "text-purple-700",
    problem: "Low review count in new markets was killing Google rankings.",
    what: [
      "Automated post-visit texts asking for a review, sent 45 minutes after each visit",
      "A/B tested 3 message variants to find the highest response rate",
      "Linked directly to the Google review page — one tap, no friction",
    ],
    metric: "2×",
    metricLabel: "Google reviews in 30 days",
    result: "Reviews doubled in 30 days. Local search ranking moved from page 3 to page 1 in two new markets — driving a measurable lift in organic walk-in traffic.",
  },
];

export default function CaseStudies() {
  useSEO({
    title: "Case Studies — Grunt AI",
    description: "Real results from real brands. See how Grunt builds apps, grows customer bases, and automates sales for fast-casual restaurant chains.",
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Case Studies
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            What actually happened when these brands stopped guessing and let the data decide.
          </p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {caseStudies.map((study) => (
              <div
                key={study.name}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
              >
                {/* Header */}
                <div className="px-8 pt-8 pb-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <img loading="lazy" decoding="async"
                    src={study.logo}
                    alt={study.name}
                    className="h-8 w-auto object-contain self-start sm:self-center flex-shrink-0 grayscale"
                    style={{ maxWidth: 130 }}
                  />
                  <span className={`inline-block text-xs px-3 py-1 rounded-full self-start ${study.color} ${study.textColor} font-medium`}>
                    {study.industry}
                  </span>
                </div>

                {/* Problem */}
                <div className="px-8 pb-5">
                  <p className="text-xs font-semibold text-red-500 uppercase tracking-widest mb-1">Problem</p>
                  <p className="text-gray-900 font-medium text-base leading-snug">"{study.problem}"</p>
                </div>

                {/* What Grunt did */}
                <div className="px-8 pb-5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">What Grunt did</p>
                  <ul className="space-y-2">
                    {study.what.map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-900 mt-2" />
                        <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result */}
                <div className="mx-8 mb-8 rounded-xl bg-gray-50 border border-gray-100 px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-shrink-0 text-center sm:text-left">
                    <div className="text-3xl font-bold text-gray-900 leading-none">{study.metric}</div>
                    <div className="text-xs text-gray-500 mt-1">{study.metricLabel}</div>
                  </div>
                  <div className="sm:border-l sm:border-gray-200 sm:pl-5">
                    <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-1">Result</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{study.result}</p>
                  </div>
                </div>
              </div>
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
