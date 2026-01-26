import expert1 from "@/assets/expert-1.jpg";
import expert2 from "@/assets/expert-2.jpg";
import expert3 from "@/assets/expert-3.jpg";
import expert4 from "@/assets/expert-4.jpg";
import expert5 from "@/assets/expert-5.jpg";
import expert6 from "@/assets/expert-6.jpg";

const experts = [
  { src: expert1, name: "Sarah Chen", role: "VP Product, Fintech" },
  { src: expert2, name: "Marcus Johnson", role: "Director, DevOps" },
  { src: expert3, name: "Emily Rodriguez", role: "Head of Growth" },
  { src: expert4, name: "David Kim", role: "CTO, Healthcare" },
  { src: expert5, name: "James Wilson", role: "Founder, SaaS" },
  { src: expert6, name: "Amara Okonkwo", role: "CMO, Retail" },
];

export function ExpertProfilesMockup() {
  return (
    <div className="text-center">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">
        Our Expert Panel
      </p>
      <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4">
        72,500+ verified professionals
      </h2>
      <p className="text-gray-600 max-w-xl mx-auto mb-12">
        Industry experts ready to share insights through AI-powered conversations
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {experts.map((expert, i) => (
          <div key={i} className="text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-3 ring-4 ring-white shadow-lg mx-auto">
              <img 
                src={expert.src} 
                alt={expert.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm font-medium text-gray-900">{expert.name}</p>
            <p className="text-xs text-gray-500">{expert.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
