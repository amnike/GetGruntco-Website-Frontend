import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, DollarSign, Users, MessageSquare, TrendingUp, CreditCard, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";

type ActionCard = {
  id: string;
  type: "payment" | "discount" | "handoff";
  title: string;
  subtitle: string;
  details: string[];
  primaryAction: string;
  secondaryAction: string;
  icon: typeof DollarSign;
  color: string;
  bgColor: string;
};

const actionCards: ActionCard[] = [
  {
    id: "1",
    type: "payment",
    title: "23 users ready to buy",
    subtitle: "Campaign: Wireless Earbuds Launch",
    details: [
      "Lisa M. — $99 (checkout ready)",
      "James K. — $99 (checkout ready)",
      "Maria S. — $99 (checkout ready)",
      "+ 20 more..."
    ],
    primaryAction: "Send payment links",
    secondaryAction: "Review each",
    icon: CreditCard,
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
  },
  {
    id: "2",
    type: "discount",
    title: "18 users need a nudge",
    subtitle: "Stalled conversations — price sensitivity detected",
    details: [
      "Recommended: Offer up to 5% discount",
      "Strategy: Start at 2%, increase if needed",
      "Projected close rate: 70% with discount"
    ],
    primaryAction: "Approve discount strategy",
    secondaryAction: "Set custom limits",
    icon: Percent,
    color: "text-amber-700",
    bgColor: "bg-amber-50",
  },
  {
    id: "3",
    type: "handoff",
    title: "3 high-value leads want a call",
    subtitle: "Enterprise inquiries — complex requirements",
    details: [
      "Acme Corp — 500 units, custom branding",
      "TechStart — 200 units, API integration Q",
      "GlobalFirm — 1000 units, volume pricing"
    ],
    primaryAction: "Take over conversation",
    secondaryAction: "Schedule calls",
    icon: Users,
    color: "text-blue-700",
    bgColor: "bg-blue-50",
  },
];

export function SalesActionPanel() {
  const [activeCard, setActiveCard] = useState(0);
  const [approved, setApproved] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard(prev => (prev + 1) % actionCards.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleApprove = (id: string) => {
    setApproved(prev => [...prev, id]);
    setTimeout(() => {
      setApproved(prev => prev.filter(i => i !== id));
    }, 2000);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {actionCards.map((card, idx) => {
        const Icon = card.icon;
        const isActive = idx === activeCard;
        const isApproved = approved.includes(card.id);

        return (
          <motion.div
            key={card.id}
            className={`bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
              isActive ? "border-gray-300 shadow-lg" : "border-gray-100"
            }`}
            onClick={() => setActiveCard(idx)}
            animate={{
              scale: isActive ? 1.02 : 1,
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.bgColor} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${card.color}`} />
              </div>
              {isApproved && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 text-emerald-600 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Sent!</span>
                </motion.div>
              )}
            </div>

            <h3 className="font-semibold text-gray-900 mb-1">{card.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{card.subtitle}</p>

            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 mb-4"
                >
                  {card.details.map((detail, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-sm text-gray-600 flex items-start gap-2"
                    >
                      <span className="text-gray-400">•</span>
                      {detail}
                    </motion.p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="flex-1 bg-gray-900 hover:bg-gray-800 text-white text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleApprove(card.id);
                }}
                disabled={isApproved}
              >
                {isApproved ? "Done!" : card.primaryAction}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-xs border-gray-200 text-gray-600"
                onClick={(e) => e.stopPropagation()}
              >
                {card.secondaryAction}
              </Button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
