import { useState } from "react";
import { CheckCircle, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

export function FollowupAdvantageSection() {
  const [activeDay, setActiveDay] = useState(3);
  
  const timeline = [
    { day: 0, label: "Visit", description: "Patient leaves to 'think about it'" },
    { day: 3, label: "Day 3", description: "First check-in" },
    { day: 7, label: "Day 7", description: "Gentle follow-up" },
    { day: 14, label: "Day 14", description: "Final outreach" },
  ];

  const messages: Record<number, { ai: string; patient: string; outcome: string }> = {
    3: {
      ai: "Hi Sarah, this is Dr. Chen's office. Just checking in — did you have a chance to think about the treatment we discussed? Happy to answer any questions.",
      patient: "I actually went to another dentist for a second opinion...",
      outcome: "Conversation opened"
    },
    7: {
      ai: "No pressure at all! How did that go? Sometimes it helps to compare notes. Let me know if you'd like to chat through anything.",
      patient: "They said the same thing actually. I think I'll go with you guys.",
      outcome: "Patient returning"
    },
    14: {
      ai: "Great! I've got some availability this week. Would Tuesday at 2pm or Thursday at 10am work better for you?",
      patient: "Thursday works!",
      outcome: "Appointment booked"
    }
  };

  const currentMessage = messages[activeDay] || messages[3];

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Your Competitive Edge</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Bring them back automatically
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Click through the timeline to see how the AI brings patients back
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left - Interactive Timeline */}
          <div>
            {/* Timeline */}
            <div className="relative mb-6">
              <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-700"></div>
              <div 
                className="absolute top-4 left-0 h-0.5 bg-emerald-500 transition-all duration-500"
                style={{ width: `${(timeline.findIndex(t => t.day === activeDay) / (timeline.length - 1)) * 100}%` }}
              ></div>
              
              <div className="relative flex justify-between">
                {timeline.map((step) => (
                  <button
                    key={step.day}
                    onClick={() => step.day > 0 && setActiveDay(step.day)}
                    disabled={step.day === 0}
                    className={`flex flex-col items-center transition-all ${
                      step.day === 0 ? 'cursor-default' : 'cursor-pointer hover:scale-105'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                      step.day === 0 
                        ? 'bg-slate-700 text-slate-500'
                        : activeDay >= step.day 
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
                          : 'bg-slate-700 text-slate-400'
                    }`}>
                      {step.day === 0 ? '•' : step.day}
                    </div>
                    <span className={`text-xs mt-1.5 font-medium ${
                      activeDay === step.day ? 'text-emerald-400' : 'text-slate-500'
                    }`}>
                      {step.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-slate-800/50 rounded-lg p-3 text-center border border-slate-700">
                <div className="text-xl font-bold text-emerald-400">67%</div>
                <div className="text-[10px] text-slate-400">Come back</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 text-center border border-slate-700">
                <div className="text-xl font-bold text-emerald-400">$4.2K</div>
                <div className="text-[10px] text-slate-400">Avg. recovered</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 text-center border border-slate-700">
                <div className="text-xl font-bold text-emerald-400">0</div>
                <div className="text-[10px] text-slate-400">Staff time</div>
              </div>
            </div>

            {/* How it works */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <p className="text-sm text-slate-300">Automatic, personalized follow-ups</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <p className="text-sm text-slate-300">Non-pushy, relationship-first approach</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <p className="text-sm text-slate-300">Your diagnosis was right — they just need a nudge</p>
              </div>
            </div>
          </div>

          {/* Right - Phone Mock */}
          <div className="relative">
            <div className="bg-slate-700 rounded-2xl p-1 max-w-xs mx-auto">
              <div className="bg-slate-900 rounded-xl p-3 pt-6">
                {/* Status bar */}
                <div className="flex justify-between items-center text-white text-[10px] mb-3 px-1">
                  <span>9:41</span>
                  <div className="w-3 h-1.5 bg-white rounded-sm"></div>
                </div>
                
                {/* Chat header */}
                <div className="bg-slate-800 rounded-t-xl px-3 py-2 flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <span className="text-emerald-400 text-xs font-semibold">DC</span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-medium">Dr. Chen's Office</p>
                    <p className="text-slate-400 text-[10px]">Day {activeDay}</p>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="bg-slate-100 rounded-b-xl p-3 space-y-2">
                  {/* AI Message */}
                  <div className="flex gap-1.5">
                    <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm max-w-[85%]">
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {currentMessage.ai}
                      </p>
                    </div>
                  </div>
                  
                  {/* Patient Response */}
                  <div className="flex justify-end">
                    <div className="bg-emerald-600 text-white rounded-xl rounded-tr-sm px-3 py-2 max-w-[85%]">
                      <p className="text-xs leading-relaxed">
                        {currentMessage.patient}
                      </p>
                    </div>
                  </div>

                  {/* Outcome badge */}
                  <div className="flex justify-center pt-1">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium ${
                      activeDay === 14 
                        ? 'bg-green-100 text-green-700' 
                        : activeDay === 7
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-200 text-gray-600'
                    }`}>
                      {activeDay === 14 && <CheckCircle className="w-2.5 h-2.5" />}
                      {activeDay === 7 && <ArrowRight className="w-2.5 h-2.5" />}
                      {activeDay === 3 && <MessageSquare className="w-2.5 h-2.5" />}
                      {currentMessage.outcome}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
