import { useState } from "react";
import { Building2, Calculator, Headset, DollarSign, TrendingUp, CheckCircle, XCircle, ArrowRight, CreditCard, FileText, MessageSquare } from "lucide-react";

export function TransformationSectionHealthcare() {
  const [activeTab, setActiveTab] = useState(0);

  const personas = [
    {
      id: "owner",
      icon: Building2,
      label: "Practice Owner",
      color: "blue",
      before: {
        title: "Revenue slipping through the cracks",
        items: [
          { text: "Patient leaves after consultation. Says they'll 'think about it.' You never hear from them again.", money: "-$4,200" },
          { text: "Crown prep done 3 weeks ago. Patient hasn't scheduled the final. No one's followed up.", money: "-$1,800" },
          { text: "Patient confused about insurance coverage. Declines treatment because they think it's too expensive.", money: "-$2,500" },
          { text: "High-value implant case walked out. They didn't know you offer payment plans.", money: "-$8,000" },
        ],
        total: "$16,500",
        period: "lost this week"
      },
      after: {
        title: "A sales assistant that closes",
        items: [
          { text: "Patient gets a follow-up that night. AI explains benefits, answers questions. They book the treatment.", money: "+$4,200", highlight: true },
          { text: "Automated reminder sent on day 3, 7, and 14. Patient finally books. Crown completed.", money: "+$1,800", highlight: true },
          { text: "AI texts patient: 'Your insurance covers 80% of this. Your out-of-pocket is only $320.' They say yes.", money: "+$2,500", highlight: true },
          { text: "Follow-up message explains CareCredit options. Patient returns, starts treatment plan.", money: "+$8,000", highlight: true },
        ],
        total: "$16,500",
        period: "recovered this week"
      }
    },
    {
      id: "cfo",
      icon: Calculator,
      label: "CFO / Finance",
      color: "emerald",
      before: {
        title: "Millions sitting in your PMS, untouched",
        items: [
          { text: "2,340 patients with unscheduled treatment plans. Total value: unknown. No visibility.", money: "-$???" },
          { text: "Location B has a 34% treatment acceptance rate. Location A has 67%. No one noticed.", money: "-$127K/mo" },
          { text: "Average patient has $1,200 in recommended treatment. Only $400 gets scheduled.", money: "-33%" },
          { text: "Collections report shows $89K in unfinished cases. No systematic way to recover it.", money: "-$89K" },
        ],
        total: "$2.1M+",
        period: "sitting unscheduled"
      },
      after: {
        title: "Revenue intelligence that acts",
        items: [
          { text: "Dashboard shows $2.1M in unscheduled treatments. Sorted by likelihood to convert.", money: "Visible", highlight: true },
          { text: "Location B flagged. AI runs targeted campaign. Acceptance rate climbs to 58%.", money: "+$47K/mo", highlight: true },
          { text: "Automated follow-ups increase case completion from 33% to 61%.", money: "+$840/patient", highlight: true },
          { text: "Recovery campaign launched. AI contacts all 89K in unfinished cases systematically.", money: "+$23K/week", highlight: true },
        ],
        total: "$2.3M",
        period: "recovered per quarter"
      }
    },
    {
      id: "frontdesk",
      icon: Headset,
      label: "Front Desk",
      color: "purple",
      before: {
        title: "Too busy to sell, too rushed to explain",
        items: [
          { text: "Patient checks out after cleaning. You're slammed. They leave without scheduling the filling.", money: "-$350" },
          { text: "Doctor presents $6K treatment plan in 5 minutes. Patient is overwhelmed. Declines.", money: "-$6,000" },
          { text: "Someone calls asking about pricing. You're with a patient. They hang up and call a competitor.", money: "-$2,400" },
          { text: "Patient asks 'Does my insurance cover this?' You don't have time to check. They say 'I'll call back.'", money: "-$1,100" },
        ],
        total: "$9,850",
        period: "lost this week"
      },
      after: {
        title: "Sales support that has your back",
        items: [
          { text: "Patient gets a text 2 hours later: 'Your filling prevents bigger problems. Here's your next opening.' They book.", money: "+$350", highlight: true },
          { text: "AI follows up with treatment breakdown, payment options, and answers questions. Patient says yes.", money: "+$6,000", highlight: true },
          { text: "Missed call triggers instant text: 'Hi! I can help with pricing. What treatment are you interested in?'", money: "+$2,400", highlight: true },
          { text: "AI checks eligibility and texts: 'Great news - you're covered for 80%. Want me to book you in?'", money: "+$1,100", highlight: true },
        ],
        total: "$9,850",
        period: "saved this week"
      }
    }
  ];

  const active = personas[activeTab];
  const colorMap: Record<string, { bg: string; text: string; border: string; light: string; gradient: string }> = {
    blue: { bg: "bg-blue-500", text: "text-blue-600", border: "border-blue-200", light: "bg-blue-50", gradient: "from-blue-500 to-indigo-500" },
    emerald: { bg: "bg-emerald-500", text: "text-emerald-600", border: "border-emerald-200", light: "bg-emerald-50", gradient: "from-emerald-500 to-teal-500" },
    purple: { bg: "bg-purple-500", text: "text-purple-600", border: "border-purple-200", light: "bg-purple-50", gradient: "from-purple-500 to-pink-500" }
  };
  const colors = colorMap[active.color];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">The Transformation</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            A Superhuman Sales Agent for Healthcare Providers.
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Every day, patients walk out with unfinished treatments, unanswered questions, and money you'll never see. Here's how that changes.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-xl p-1.5 shadow-sm border border-gray-100">
            {personas.map((persona, index) => (
              <button
                key={persona.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === index
                    ? `${colorMap[persona.color].bg} text-white shadow-md`
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <persona.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{persona.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Before/After Grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          
          {/* BEFORE */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-white" />
                  <h3 className="font-bold text-white">Before</h3>
                </div>
                <span className="text-white/80 text-sm">{active.before.title}</span>
              </div>
            </div>
            
            <div className="p-4 space-y-2.5">
              {active.before.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <DollarSign className="w-3 h-3 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 text-sm leading-relaxed">{item.text}</p>
                  </div>
                  <span className="text-red-600 font-bold text-sm whitespace-nowrap">{item.money}</span>
                </div>
              ))}
              
              <div className="mt-4 p-4 bg-red-100 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Total {active.before.period}</span>
                  <span className="text-2xl font-bold text-red-600">{active.before.total}</span>
                </div>
              </div>
            </div>
          </div>

          {/* AFTER */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className={`bg-gradient-to-r ${colors.gradient} px-5 py-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-white" />
                  <h3 className="font-bold text-white">After</h3>
                </div>
                <span className="text-white/80 text-sm">{active.after.title}</span>
              </div>
            </div>
            
            <div className="p-4 space-y-2.5">
              {active.after.items.map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 ${colors.light} rounded-xl border ${colors.border}`}>
                  <div className={`w-6 h-6 ${colors.bg} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 text-sm leading-relaxed">{item.text}</p>
                  </div>
                  <span className={`${colors.text} font-bold text-sm whitespace-nowrap`}>{item.money}</span>
                </div>
              ))}
              
              <div className={`mt-4 p-4 ${colors.light} rounded-xl border ${colors.border}`}>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Total {active.after.period}</span>
                  <span className={`text-2xl font-bold ${colors.text}`}>+{active.after.total}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-2">
            The difference between losing patients and closing them? A sales assistant that follows up.
          </p>
        </div>
      </div>
    </section>
  );
}
