import { Calendar, Check } from "lucide-react";

interface IndustriesHealthPreviewProps {
  isHovered?: boolean;
}

export function IndustriesHealthPreview({ isHovered = false }: IndustriesHealthPreviewProps) {
  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden select-none pointer-events-none">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">No-Show Detection</span>
      </div>
      
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-3 p-2.5 bg-green-50 rounded-xl">
          <Calendar className="w-4 h-4 text-green-600 flex-shrink-0" />
          <div className="flex-1">
            <span className="font-medium text-gray-900 text-xs">Sarah M.</span>
            <span className="text-gray-400 text-xs ml-2">9:00 AM</span>
          </div>
          <span className="px-2 py-0.5 bg-green-500 text-white text-[10px] rounded-full font-medium">Confirmed</span>
        </div>
        
        <div className="flex items-center gap-3 p-2.5 bg-red-50 rounded-xl border border-red-200">
          <Calendar className="w-4 h-4 text-red-600 flex-shrink-0" />
          <div className="flex-1">
            <span className="font-medium text-gray-900 text-xs">Mike R.</span>
            <span className="text-gray-400 text-xs ml-2">2:00 PM</span>
          </div>
          <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] rounded-full font-medium">Unresponsive</span>
        </div>

        <div className="p-2 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-[10px] text-gray-500 mb-1.5">Outreach attempts:</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-[9px] rounded">WhatsApp ×3</span>
            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] rounded">SMS ×2</span>
            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[9px] rounded">Call ×1</span>
          </div>
        </div>

        <div className="p-2 bg-orange-50 rounded-xl border border-orange-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-orange-700 font-medium">Flagged as no-show risk</span>
            <span className="text-[9px] text-orange-600">Auto-replacing...</span>
          </div>
        </div>

        <div className="p-2.5 bg-green-50 rounded-xl border border-green-200">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 text-white" />
            </div>
            <span className="text-[11px] text-green-700 font-medium">Lisa T. confirmed for 2:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
