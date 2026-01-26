import { motion } from "framer-motion";
import { CheckCircle2, Star, MessageSquare, Quote } from "lucide-react";

type Expert = {
  id: number;
  name: string;
  title: string;
  company: string;
  experience: string;
  conversations: number;
  rating: number;
  quote: string;
  tags: string[];
  initials: string;
  bgColor: string;
};

const experts: Expert[] = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "VP of Product",
    company: "Stripe",
    experience: "12 years in Fintech",
    conversations: 47,
    rating: 4.9,
    quote: "The AI asked follow-up questions I wouldn't have thought of myself.",
    tags: ["Payments", "B2B SaaS"],
    initials: "SC",
    bgColor: "bg-rose-100 text-rose-700"
  },
  {
    id: 2,
    name: "Marcus Johnson",
    title: "Director of Engineering",
    company: "Datadog",
    experience: "15 years in DevOps",
    conversations: 62,
    rating: 4.8,
    quote: "Finally, research that captures the nuance of enterprise buying decisions.",
    tags: ["Observability", "Enterprise"],
    initials: "MJ",
    bgColor: "bg-blue-100 text-blue-700"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    title: "Head of Growth",
    company: "Notion",
    experience: "8 years in PLG",
    conversations: 34,
    rating: 5.0,
    quote: "I've done 30+ conversations and each one felt genuinely engaging.",
    tags: ["PLG", "Collaboration"],
    initials: "ER",
    bgColor: "bg-emerald-100 text-emerald-700"
  },
  {
    id: 4,
    name: "David Kim",
    title: "CTO",
    company: "Series B Startup",
    experience: "18 years in Healthcare",
    conversations: 89,
    rating: 4.9,
    quote: "The insights helped us pivot our entire go-to-market strategy.",
    tags: ["HIPAA", "Telehealth"],
    initials: "DK",
    bgColor: "bg-amber-100 text-amber-700"
  }
];

export function ExpertProfilesMockup() {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-3">
          Meet our experts
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4">
          Real people. Verified expertise.
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Every expert is vetted for role, industry experience, and communication quality.
        </p>
      </div>

      {/* Expert Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {experts.map((expert, index) => (
          <motion.div
            key={expert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            {/* Quote */}
            <div className="mb-6">
              <Quote className="w-8 h-8 text-gray-200 mb-3" />
              <p className="text-gray-700 italic leading-relaxed">
                "{expert.quote}"
              </p>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center font-semibold ${expert.bgColor}`}>
                {expert.initials}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-gray-900">{expert.name}</h4>
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-sm text-gray-600">{expert.title} at {expert.company}</p>
                <p className="text-xs text-gray-400">{expert.experience}</p>
              </div>
            </div>

            {/* Footer Stats */}
            <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-100">
              <div className="flex gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>{expert.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>{expert.conversations} conversations</span>
                </div>
              </div>
              <div className="flex gap-2">
                {expert.tags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats Row */}
      <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-center">
        <div>
          <div className="text-3xl font-serif text-gray-900">72,500+</div>
          <div className="text-sm text-gray-500">Verified experts</div>
        </div>
        <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
        <div>
          <div className="text-3xl font-serif text-gray-900">200+</div>
          <div className="text-sm text-gray-500">Industries covered</div>
        </div>
        <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
        <div>
          <div className="text-3xl font-serif text-gray-900">50+</div>
          <div className="text-sm text-gray-500">Countries</div>
        </div>
        <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
        <div>
          <div className="text-3xl font-serif text-gray-900">4.8</div>
          <div className="text-sm text-gray-500">Avg. rating</div>
        </div>
      </div>
    </div>
  );
}
