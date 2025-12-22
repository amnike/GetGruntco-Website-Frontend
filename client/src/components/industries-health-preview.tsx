import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Patient = {
  id: string;
  initials: string;
  name: string;
  treatment: string;
  status: "pending" | "contacted" | "scheduled" | "confirmed";
};

const initialPatients: Patient[] = [
  { id: "1", initials: "SM", name: "Sarah M.", treatment: "Teeth cleaning follow-up", status: "pending" },
  { id: "2", initials: "JK", name: "James K.", treatment: "Implant consultation", status: "pending" },
  { id: "3", initials: "RL", name: "Rachel L.", treatment: "Treatment plan sent", status: "pending" },
];

const statusColors = {
  pending: { bg: "bg-gray-50", text: "text-gray-600", label: "Pending" },
  contacted: { bg: "bg-blue-50", text: "text-blue-600", label: "Contacted" },
  scheduled: { bg: "bg-yellow-50", text: "text-yellow-600", label: "Scheduled" },
  confirmed: { bg: "bg-emerald-50", text: "text-emerald-600", label: "Confirmed" },
};

const avatarColors = [
  { bg: "bg-emerald-100", text: "text-emerald-600" },
  { bg: "bg-blue-100", text: "text-blue-600" },
  { bg: "bg-purple-100", text: "text-purple-600" },
];

interface IndustriesHealthPreviewProps {
  isHovered?: boolean;
}

export function IndustriesHealthPreview({ isHovered = false }: IndustriesHealthPreviewProps) {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isHovered) {
      setPatients(initialPatients);
      setCurrentIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setPatients(prev => {
        const updated = [...prev];
        const patient = updated[currentIndex];
        
        if (patient.status === "pending") {
          updated[currentIndex] = { ...patient, status: "contacted" };
        } else if (patient.status === "contacted") {
          updated[currentIndex] = { ...patient, status: "scheduled" };
        } else if (patient.status === "scheduled") {
          updated[currentIndex] = { ...patient, status: "confirmed" };
        } else {
          updated[currentIndex] = { ...patient, status: "pending" };
          setCurrentIndex((currentIndex + 1) % 3);
        }
        
        return updated;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);

  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Patient Follow-ups</span>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {patients.map((patient, index) => {
            const colors = avatarColors[index];
            const status = statusColors[patient.status];
            
            return (
              <motion.div
                key={patient.id}
                layout
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center text-xs font-medium ${colors.text}`}>
                    {patient.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                    <p className="text-xs text-gray-500">{patient.treatment}</p>
                  </div>
                </div>
                <motion.span
                  key={patient.status}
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
