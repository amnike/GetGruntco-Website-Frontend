import { useState } from "react";
import { X } from "lucide-react";
import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import paulina from "@assets/paulina-headshot_1774430450019.png";
import fredo from "@assets/fredo-headshot_1774430453965.png";
import rep1 from "@assets/demo-rep-1_1774430457714.png";

const repCount = Math.floor(Math.random() * 5) + 2;

export function ExpertFloatingWidget() {
  const [dismissed, setDismissed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  if (dismissed) return null;

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <div
          className="bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 flex items-center gap-3 cursor-pointer hover:shadow-2xl transition-shadow"
          style={{ minWidth: 260 }}
          onClick={() => setModalOpen(true)}
        >
          {/* Overlapping headshots */}
          <div className="flex items-center flex-shrink-0" style={{ width: 92 }}>
            <img loading="lazy" decoding="async"
              src={rep1}
              alt="Expert"
              className="w-10 h-10 rounded-full object-cover border-2 border-white flex-shrink-0"
              style={{ zIndex: 3, position: "relative" }}
            />
            <img loading="lazy" decoding="async"
              src={fredo}
              alt="Expert"
              className="w-10 h-10 rounded-full object-cover border-2 border-white flex-shrink-0"
              style={{ zIndex: 2, position: "relative", marginLeft: -14 }}
            />
            <img loading="lazy" decoding="async"
              src={paulina}
              alt="Expert"
              className="w-10 h-10 rounded-full object-cover border-2 border-white flex-shrink-0"
              style={{ zIndex: 1, position: "relative", marginLeft: -14 }}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col flex-shrink-0">
            <span className="font-bold text-sm text-gray-900 leading-tight">Talk to an expert</span>
            <span className="flex items-center gap-1.5 text-sm text-gray-500 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 animate-pulse" />
              {repCount} reps available
            </span>
          </div>

          {/* X button */}
          <button
            onClick={e => { e.stopPropagation(); setDismissed(true); }}
            className="ml-1 flex-shrink-0 w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gray-700 transition-colors"
          >
            <X className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>

      {modalOpen && <SpeakToExpertModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
