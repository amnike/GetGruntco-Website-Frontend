import { Globe, User, DollarSign, Calendar } from "lucide-react";
import expert1 from "@/assets/expert-1.jpg";
import expert2 from "@/assets/expert-2.jpg";
import expert3 from "@/assets/expert-3.jpg";
import expert4 from "@/assets/expert-4.jpg";
import expert5 from "@/assets/expert-5.jpg";
import expert6 from "@/assets/expert-6.jpg";

const experts = [expert1, expert2, expert3, expert4, expert5, expert6];

const targetingOptions = [
  { icon: Globe, label: "USA" },
  { icon: User, label: "B2B Professionals" },
  { icon: DollarSign, label: "$100k+ income" },
  { icon: Calendar, label: "5+ years experience" },
];

export function ExpertProfilesMockup() {
  return (
    <div className="bg-gray-900 rounded-3xl overflow-hidden">
      <div className="grid lg:grid-cols-[1fr,auto,auto] gap-8 p-8 lg:p-12">
        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <p className="text-emerald-400 text-sm font-medium uppercase tracking-wider mb-4">
            Target like a pro
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white leading-tight mb-6">
            Reach your audience
            <br />with precision
          </h2>
          <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
            Talk to exactly the right people with our AI-powered conversations, or tap into our{" "}
            <span className="text-emerald-400">global expert panel</span> of 72,500+ professionals across 130 industries.
          </p>
          <div>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Get started free
            </button>
          </div>
        </div>

        {/* Center - Face Grid */}
        <div className="grid grid-cols-3 gap-3 max-w-[280px]">
          {experts.map((src, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-xl overflow-hidden"
            >
              <img 
                src={src} 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Right - Targeting Panel */}
        <div className="bg-gray-800 rounded-2xl p-6 min-w-[200px]">
          <h3 className="text-white font-semibold mb-5">
            Audience
            <br />Targeting
          </h3>
          <div className="space-y-4">
            {targetingOptions.map((option, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <option.icon className="w-4 h-4 text-gray-500" />
                <span className="text-sm">{option.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
