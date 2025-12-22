import { useState } from "react";
import { CheckCircle, Clock, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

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
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Your Competitive Edge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Bring them back automatically
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            While other practices forget, you follow up. Click through the timeline to see how the AI brings patients back.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Interactive Timeline */}
          <div>
            {/* Timeline */}
            <div className="relative mb-8">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>
              <div 
                className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500"
                style={{ width: `${(timeline.findIndex(t => t.day === activeDay) / (timeline.length - 1)) * 100}%` }}
              ></div>
              
              <div className="relative flex justify-between">
                {timeline.map((step, index) => (
                  <button
                    key={step.day}
                    onClick={() => step.day > 0 && setActiveDay(step.day)}
                    disabled={step.day === 0}
                    className={`flex flex-col items-center transition-all ${
                      step.day === 0 ? 'cursor-default' : 'cursor-pointer hover:scale-105'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      step.day === 0 
                        ? 'bg-gray-200 text-gray-500'
                        : activeDay >= step.day 
                          ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                          : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step.day === 0 ? '•' : step.day}
                    </div>
                    <span className={`text-xs mt-2 font-medium ${
                      activeDay === step.day ? 'text-primary' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-gray-400 max-w-[80px] text-center hidden sm:block">
                      {step.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-primary">67%</div>
                <div className="text-xs text-gray-500">Come back</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-green-600">$4.2K</div>
                <div className="text-xs text-gray-500">Avg. recovered</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">0</div>
                <div className="text-xs text-gray-500">Staff time</div>
              </div>
            </div>

            {/* How it works */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Automatic, personalized follow-ups</p>
                  <p className="text-xs text-gray-500">AI crafts natural messages based on their treatment plan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Non-pushy, relationship-first approach</p>
                  <p className="text-xs text-gray-500">Checks in without pressure — just like you would</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Your diagnosis was right</p>
                  <p className="text-xs text-gray-500">Most patients just need a nudge to come back</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Phone Mock */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-1.5 max-w-sm mx-auto">
              <div className="bg-gray-900 rounded-[20px] p-4 pt-8">
                {/* Status bar */}
                <div className="flex justify-between items-center text-white text-xs mb-4 px-2">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                  </div>
                </div>
                
                {/* Chat header */}
                <div className="bg-gray-800 rounded-t-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary text-sm font-semibold">DC</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Dr. Chen's Office</p>
                    <p className="text-gray-400 text-xs">Day {activeDay}</p>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="bg-gray-100 rounded-b-2xl p-4 space-y-3 min-h-[280px]">
                  {/* AI Message */}
                  <div className="flex gap-2">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-3 h-3 text-primary" />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm max-w-[85%]">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {currentMessage.ai}
                      </p>
                    </div>
                  </div>
                  
                  {/* Patient Response */}
                  <div className="flex justify-end">
                    <div className="bg-primary text-white rounded-2xl rounded-tr-md px-4 py-3 max-w-[85%]">
                      <p className="text-sm leading-relaxed">
                        {currentMessage.patient}
                      </p>
                    </div>
                  </div>

                  {/* Outcome badge */}
                  <div className="flex justify-center pt-2">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                      activeDay === 14 
                        ? 'bg-green-100 text-green-700' 
                        : activeDay === 7
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-200 text-gray-600'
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

            {/* Floating badges */}
            <div className={`absolute -right-4 top-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 hidden sm:block transition-all duration-500 ${
              activeDay === 14 ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-2'
            }`}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Revenue recovered</p>
                  <p className="text-sm font-semibold text-gray-900">+$4,200</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 hidden sm:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Follow-up sequence</p>
                  <p className="text-sm font-semibold text-gray-900">Day 3, 7, 14</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
