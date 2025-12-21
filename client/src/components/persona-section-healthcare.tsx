import { Building2, Calculator, Headset } from "lucide-react";

export function PersonaSectionHealthcare() {
  const personas = [
    {
      icon: Building2,
      role: "Solo & Small Practice Owners",
      situation: "You don't have a CFO. You don't have a treatment coordinator. You don't have a dedicated sales team.",
      reality: "You're the dentist, the manager, the accountant, and somehow also supposed to be the one following up with patients who ghosted their crown prep.",
      outcome: "Get a sales team that works nights, weekends, and holidays — without the payroll.",
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-500"
    },
    {
      icon: Calculator,
      role: "CFOs & Finance Leaders",
      situation: "You know there's money leaking. You just can't see where.",
      reality: "Pulling reports from 3 different systems, spreadsheets that are always out of date, and no way to tell which locations are underperforming until it's too late.",
      outcome: "A co-pilot that shows you exactly where the revenue is hiding — and helps your team go get it.",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      iconBg: "bg-emerald-500"
    },
    {
      icon: Headset,
      role: "Front Desk & Office Managers",
      situation: "You're already doing the work of 3 people. Now you're supposed to chase down no-shows too?",
      reality: "It's 2pm. Someone just cancelled. You have 47 minutes to fill that slot before the doctor's standing around. Good luck.",
      outcome: "No-shows get flagged before they happen. Waitlist patients get texted automatically. Slots fill themselves.",
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-500"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">Built For You</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            We Know What You're Dealing With
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Different roles, same problem: there's money on the table and not enough hours to go get it.
          </p>
        </div>

        <div className="space-y-8">
          {personas.map((persona, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300`}
            >
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${persona.color}`}></div>
              
              <div className="p-8 sm:p-10 pl-10 sm:pl-12">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                  <div className="flex items-center gap-4 lg:w-64 flex-shrink-0">
                    <div className={`w-14 h-14 ${persona.iconBg} rounded-xl flex items-center justify-center shadow-lg`}>
                      <persona.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">{persona.role}</h3>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-gray-900 font-medium text-lg leading-relaxed">
                        {persona.situation}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-gray-200">
                      <p className="text-gray-600 italic leading-relaxed">
                        {persona.reality}
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3 pt-2">
                      <div className={`w-6 h-6 rounded-full ${persona.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-900 font-medium leading-relaxed">
                        {persona.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
