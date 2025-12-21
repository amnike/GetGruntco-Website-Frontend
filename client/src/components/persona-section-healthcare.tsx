import { Building2, Calculator, Headset } from "lucide-react";

export function PersonaSectionHealthcare() {
  const personas = [
    {
      icon: Building2,
      role: "Solo & Small Practice Owners",
      situation: "You don't have a CFO. You don't have a treatment coordinator. You don't have a dedicated sales team.",
      reality: "You're the dentist, the manager, the accountant, and somehow also supposed to be the one following up with patients who ghosted their crown prep.",
      outcome: "Get a sales team that works nights, weekends, and holidays — without the payroll.",
      iconBg: "bg-blue-500"
    },
    {
      icon: Calculator,
      role: "CFOs & Finance Leaders",
      situation: "You know there's money leaking. You just can't see where.",
      reality: "Pulling reports from 3 different systems, spreadsheets that are always out of date, and no way to tell which locations are underperforming until it's too late.",
      outcome: "A co-pilot that shows you exactly where the revenue is hiding — and helps your team go get it.",
      iconBg: "bg-emerald-500"
    },
    {
      icon: Headset,
      role: "Front Desk & Office Managers",
      situation: "You're already doing the work of 3 people. Now you're supposed to chase down no-shows too?",
      reality: "It's 2pm. Someone just cancelled. You have 47 minutes to fill that slot before the doctor's standing around. Good luck.",
      outcome: "No-shows get flagged before they happen. Waitlist patients get texted automatically. Slots fill themselves.",
      iconBg: "bg-purple-500"
    }
  ];

  return (
    <section className="py-14 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Built For You</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            We Know What You're Dealing With
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            Different roles, same problem: there's money on the table and not enough hours to go get it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {personas.map((persona, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 ${persona.iconBg} rounded-lg flex items-center justify-center`}>
                  <persona.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-base text-gray-900">{persona.role}</h3>
              </div>
              
              <p className="text-gray-700 font-medium text-sm mb-3 leading-relaxed">
                {persona.situation}
              </p>
              
              <p className="text-gray-500 text-sm italic mb-4 leading-relaxed">
                "{persona.reality}"
              </p>
              
              <div className="flex items-start gap-2 pt-3 border-t border-gray-200">
                <div className={`w-5 h-5 rounded-full ${persona.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-800 text-sm font-medium leading-relaxed">
                  {persona.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
