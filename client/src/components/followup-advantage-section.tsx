import { useState } from "react";
import { CheckCircle, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

export function FollowupAdvantageSection() {
  const [activeDay, setActiveDay] = useState(3);
  
  const timeline = [
    { day: 0, label: "Visit", description: "Patient leaves" },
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
    <section className="py-14 sm:py-16 bg-gradient-to-b from-emerald-50 via-white to-white overflow-hidden border-y border-emerald-100 relative">
      {/* Grid background */}
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(16 185 129 / 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(16 185 129 / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      ></div>
      {/* Fade out edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/80 via-transparent to-white"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-emerald-600 text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Your Competitive Edge</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Bring them back automatically
          </h2>
          <p className="text-gray-500">
            Click through the timeline to see the AI in action
          </p>
        </div>

        {/* Timeline - Horizontal */}
        <div className="relative mb-8 max-w-md mx-auto">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200"></div>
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
                    ? 'bg-gray-200 text-gray-400'
                    : activeDay >= step.day 
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}>
                  {step.day === 0 ? '•' : step.day}
                </div>
                <span className={`text-xs mt-2 font-medium ${
                  activeDay === step.day ? 'text-emerald-600' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
                <span className={`text-[10px] hidden sm:block ${
                  activeDay === step.day ? 'text-gray-500' : 'text-gray-300'
                }`}>
                  {step.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Phone Conversation - Centered */}
        <div className="max-w-sm mx-auto mb-10">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Chat header */}
            <div className="bg-gray-50 px-4 py-3 flex items-center gap-3 border-b border-gray-100">
              <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 text-xs font-semibold">DC</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Dr. Chen's Office</p>
                <p className="text-xs text-gray-400">Day {activeDay}</p>
              </div>
            </div>
            
            {/* Messages */}
            <div className="p-4 space-y-3 bg-gray-50/50">
              {/* AI Message */}
              <div className="flex gap-2">
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-3 h-3 text-emerald-600" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm border border-gray-100 max-w-[85%]">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {currentMessage.ai}
                  </p>
                </div>
              </div>
              
              {/* Patient Response */}
              <div className="flex justify-end">
                <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%]">
                  <p className="text-sm leading-relaxed">
                    {currentMessage.patient}
                  </p>
                </div>
              </div>

              {/* Outcome badge */}
              <div className="flex justify-center pt-1">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                  activeDay === 14 
                    ? 'bg-green-100 text-green-700' 
                    : activeDay === 7
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600'
                }`}>
                  {activeDay === 14 && <CheckCircle className="w-3 h-3" />}
                  {activeDay === 7 && <ArrowRight className="w-3 h-3" />}
                  {activeDay === 3 && <MessageSquare className="w-3 h-3" />}
                  {currentMessage.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats - Centered Grid */}
        <div className="flex justify-center gap-6 sm:gap-10 mb-8">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-emerald-600">67%</div>
            <div className="text-xs text-gray-500">Come back</div>
          </div>
          <div className="w-px bg-gray-200"></div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-emerald-600">$4.2K</div>
            <div className="text-xs text-gray-500">Avg. recovered</div>
          </div>
          <div className="w-px bg-gray-200"></div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-emerald-600">0</div>
            <div className="text-xs text-gray-500">Staff time</div>
          </div>
        </div>

        {/* Benefits - Centered */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Automatic, personalized follow-ups</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Non-pushy, relationship-first</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Your diagnosis was right</span>
          </div>
        </div>
      </div>
    </section>
  );
}
