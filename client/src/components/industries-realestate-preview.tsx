import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Lead = {
  id: string;
  initials: string;
  name: string;
  property: string;
  status: "new" | "qualifying" | "pre-approved" | "viewing-booked" | "has-bra";
};

const initialLeads: Lead[] = [
  { id: "1", initials: "JD", name: "James D.", property: "142 Oak Street", status: "new" },
  { id: "2", initials: "SK", name: "Sarah K.", property: "88 Pine Avenue", status: "new" },
  { id: "3", initials: "MR", name: "Mike R.", property: "25 Elm Drive", status: "new" },
];

const statusColors = {
  "new": { bg: "bg-gray-50", text: "text-gray-600", label: "New" },
  "qualifying": { bg: "bg-blue-50", text: "text-blue-600", label: "Qualifying..." },
  "pre-approved": { bg: "bg-emerald-50", text: "text-emerald-600", label: "Pre-approved" },
  "viewing-booked": { bg: "bg-blue-50", text: "text-blue-600", label: "Viewing booked" },
  "has-bra": { bg: "bg-red-50", text: "text-red-600", label: "Has BRA" },
};

const avatarColors = [
  { bg: "bg-blue-100", text: "text-blue-600" },
  { bg: "bg-orange-100", text: "text-orange-600" },
  { bg: "bg-emerald-100", text: "text-emerald-600" },
];

const leadFlows = [
  ["new", "qualifying", "pre-approved", "viewing-booked"],
  ["new", "qualifying", "has-bra"],
  ["new", "qualifying", "pre-approved"],
];

interface IndustriesRealEstatePreviewProps {
  isHovered?: boolean;
}

export function IndustriesRealEstatePreview({ isHovered = false }: IndustriesRealEstatePreviewProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [flowStep, setFlowStep] = useState([0, 0, 0]);

  useEffect(() => {
    if (!isHovered) {
      setLeads(initialLeads);
      setFlowStep([0, 0, 0]);
      return;
    }

    const interval = setInterval(() => {
      setLeads(prev => {
        const updated = [...prev];
        const newFlowStep = [...flowStep];
        
        const leadIndex = Math.floor(Math.random() * 3);
        const currentFlow = leadFlows[leadIndex];
        const currentStep = newFlowStep[leadIndex];
        const nextStep = (currentStep + 1) % currentFlow.length;
        
        updated[leadIndex] = {
          ...updated[leadIndex],
          status: currentFlow[nextStep] as Lead["status"]
        };
        
        newFlowStep[leadIndex] = nextStep;
        setFlowStep(newFlowStep);
        
        return updated;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [flowStep, isHovered]);

  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Lead Qualification</span>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {leads.map((lead, index) => {
            const colors = avatarColors[index];
            const status = statusColors[lead.status];
            
            return (
              <motion.div
                key={lead.id}
                layout
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center text-xs font-medium ${colors.text}`}>
                    {lead.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                    <p className="text-xs text-gray-500">{lead.property}</p>
                  </div>
                </div>
                <motion.span
                  key={lead.status}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`text-xs px-2 py-1 ${status.bg} ${status.text} rounded-full`}
                >
                  {status.label}
                </motion.span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
