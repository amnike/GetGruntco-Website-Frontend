import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  SlidersHorizontal, 
  CheckCircle2, 
  Star, 
  MessageSquare, 
  Building2, 
  MapPin,
  Briefcase,
  Users,
  ChevronDown,
  Sparkles
} from "lucide-react";

type Expert = {
  id: number;
  name: string;
  title: string;
  company: string;
  industry: string;
  location: string;
  experience: string;
  conversations: number;
  rating: number;
  verified: boolean;
  available: boolean;
  tags: string[];
  avatar: string;
};

const experts: Expert[] = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "VP of Product",
    company: "Stripe",
    industry: "Fintech",
    location: "San Francisco, CA",
    experience: "12 years",
    conversations: 47,
    rating: 4.9,
    verified: true,
    available: true,
    tags: ["Payments", "B2B SaaS", "API Products"],
    avatar: "SC"
  },
  {
    id: 2,
    name: "Marcus Johnson",
    title: "Director of Engineering",
    company: "Datadog",
    industry: "DevOps",
    location: "New York, NY",
    experience: "15 years",
    conversations: 62,
    rating: 4.8,
    verified: true,
    available: true,
    tags: ["Observability", "Enterprise", "Cloud"],
    avatar: "MJ"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    title: "Head of Growth",
    company: "Notion",
    industry: "Productivity",
    location: "Austin, TX",
    experience: "8 years",
    conversations: 34,
    rating: 5.0,
    verified: true,
    available: false,
    tags: ["PLG", "B2B", "Collaboration"],
    avatar: "ER"
  },
  {
    id: 4,
    name: "David Kim",
    title: "CTO",
    company: "Series B Startup",
    industry: "Healthcare Tech",
    location: "Boston, MA",
    experience: "18 years",
    conversations: 89,
    rating: 4.9,
    verified: true,
    available: true,
    tags: ["HIPAA", "EHR Integration", "Telehealth"],
    avatar: "DK"
  },
  {
    id: 5,
    name: "Jessica Williams",
    title: "Chief Marketing Officer",
    company: "HubSpot",
    industry: "MarTech",
    location: "Cambridge, MA",
    experience: "14 years",
    conversations: 156,
    rating: 4.7,
    verified: true,
    available: true,
    tags: ["Inbound", "Content Strategy", "ABM"],
    avatar: "JW"
  },
  {
    id: 6,
    name: "Alex Thompson",
    title: "Senior Buyer",
    company: "Target",
    industry: "Retail",
    location: "Minneapolis, MN",
    experience: "10 years",
    conversations: 28,
    rating: 4.8,
    verified: true,
    available: true,
    tags: ["Procurement", "Supply Chain", "D2C"],
    avatar: "AT"
  }
];

const industries = ["All Industries", "Fintech", "DevOps", "Healthcare Tech", "MarTech", "Retail", "SaaS"];
const roles = ["All Roles", "C-Suite", "VP/Director", "Manager", "Individual Contributor"];

export function ExpertProfilesMockup() {
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleExperts, setVisibleExperts] = useState<Expert[]>([]);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!isAnimating) return;

    const showExperts = async () => {
      for (let i = 0; i < experts.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setVisibleExperts(prev => [...prev, experts[i]]);
      }
      setIsAnimating(false);
    };

    showExperts();
  }, [isAnimating]);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Expert Marketplace</h3>
              <p className="text-purple-200 text-sm">72,500+ verified industry experts</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Matching</span>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by role, industry, or expertise..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              className="px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
            >
              {industries.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
            <button className="px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white hover:bg-gray-50 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expert Grid */}
      <div className="p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {visibleExperts.map((expert, index) => (
              <motion.div
                key={expert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg hover:border-purple-200 transition-all cursor-pointer group"
              >
                {/* Profile Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm ${
                    index % 4 === 0 ? 'bg-purple-500' :
                    index % 4 === 1 ? 'bg-blue-500' :
                    index % 4 === 2 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}>
                    {expert.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-semibold text-gray-900 truncate">{expert.name}</h4>
                      {expert.verified && (
                        <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate">{expert.title}</p>
                    <p className="text-xs text-gray-400 truncate">{expert.company}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{expert.industry}</span>
                    <span className="text-gray-300">•</span>
                    <span>{expert.experience}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{expert.location}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {expert.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="font-medium text-gray-700">{expert.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{expert.conversations}</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    expert.available 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    {expert.available ? 'Available' : 'Busy'}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        <div className="text-center mt-6">
          <button className="px-6 py-2.5 text-sm font-medium text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-xl transition-colors">
            View all 72,500+ experts →
          </button>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-600"><strong className="text-gray-900">8,432</strong> available now</span>
            </div>
            <div className="text-gray-600">
              <strong className="text-gray-900">50+</strong> countries
            </div>
            <div className="text-gray-600">
              <strong className="text-gray-900">200+</strong> industries
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <CheckCircle2 className="w-4 h-4 text-blue-500" />
            <span>All experts identity-verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
