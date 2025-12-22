import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Shield, FileSignature, CalendarCheck, RefreshCw, Check, ArrowDown } from "lucide-react";

function StepPanel({ 
  step, 
  title, 
  description, 
  metric,
  children, 
  reversed = false,
  isLast = false
}: { 
  step: number;
  title: string;
  description: string;
  metric?: string;
  children: React.ReactNode;
  reversed?: boolean;
  isLast?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative">
      <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}>
        {/* Text side */}
        <motion.div 
          className={`${reversed ? 'lg:order-2' : 'lg:order-1'}`}
          initial={{ opacity: 0, x: reversed ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-gray-900 text-white text-sm flex items-center justify-center font-medium">
              {step}
            </span>
            <span className="text-sm text-gray-400 uppercase tracking-wide">Step {step}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">{title}</h3>
          <p className="text-lg text-gray-500 leading-relaxed mb-4">{description}</p>
          {metric && (
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              <Check className="w-4 h-4" />
              {metric}
            </div>
          )}
        </motion.div>

        {/* Visual side */}
        <motion.div 
          className={`${reversed ? 'lg:order-1' : 'lg:order-2'}`}
          initial={{ opacity: 0, x: reversed ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>

      {/* Connector arrow */}
      {!isLast && (
        <motion.div 
          className="flex justify-center py-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-6 h-6 text-gray-300" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export function RealEstateHowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">How it works</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
            From inquiry to viewing.<br />
            <span className="text-gray-400">Fully automated.</span>
          </h2>
        </div>

        {/* Step 1: Lead comes in */}
        <StepPanel
          step={1}
          title="Lead sends an inquiry"
          description="A potential buyer messages about a property. Your AI instantly captures the lead and triggers the verification workflow."
          metric="Captured in seconds"
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            {/* Inbox mock */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">Inbox</span>
                </div>
                <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">1 new</span>
              </div>
              <div className="p-4">
                <motion.div 
                  className="bg-blue-50 border border-blue-100 rounded-lg p-4"
                  initial={{ scale: 0.95, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">JD</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">James Davis</span>
                        <span className="text-xs text-gray-400">Just now</span>
                      </div>
                      <p className="text-sm text-gray-600">"Hi, I'm interested in 142 Oak Street. Is it still available?"</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="mt-3 flex items-center gap-2 text-green-600"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.4 }}
                >
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm font-medium">Workflow triggered automatically</span>
                </motion.div>
              </div>
            </div>
          </div>
        </StepPanel>

        {/* Step 2: Verification */}
        <StepPanel
          step={2}
          title="Lead verifies their identity"
          description="The system sends them a verification link. They click it, confirm they're real, and answer a few quick questions about their timeline."
          metric="Filters out 73% of time-wasters"
          reversed
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            {/* Phone mock with verification screen */}
            <div className="bg-gray-900 rounded-[2rem] p-2 max-w-[280px] mx-auto shadow-2xl">
              <div className="bg-white rounded-[1.5rem] overflow-hidden">
                <div className="bg-gradient-to-b from-blue-500 to-blue-600 px-6 py-8 text-center">
                  <motion.div 
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Shield className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 className="text-white font-semibold text-lg mb-1">Verify Your Identity</h4>
                  <p className="text-blue-100 text-sm">Quick verification to continue</p>
                </div>
                
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">I am a real person</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">Ready within 60 days</span>
                  </div>
                  
                  <motion.div 
                    className="bg-blue-600 text-white text-center py-3 rounded-lg font-medium"
                    animate={{ opacity: [1, 0.7, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Verified ✓
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </StepPanel>

        {/* Step 3: Documents */}
        <StepPanel
          step={3}
          title="Documents get signed"
          description="Once verified, they receive the buyer representation agreement. They sign it right from their phone—no printing, no delays."
          metric="Signed in under 2 minutes"
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            {/* Document signing mock */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <FileSignature className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">Buyer Representation Agreement</span>
              </div>
              
              <div className="p-5">
                <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-100">
                  <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-4/5 mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-3/5 mb-4"></div>
                  <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs text-gray-400 mb-2">Sign below</p>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                    <motion.div
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    >
                      <svg viewBox="0 0 200 50" className="w-full h-12">
                        <motion.path
                          d="M 10 35 Q 30 10, 50 35 T 90 35 T 130 30 T 170 35"
                          fill="none"
                          stroke="#1f2937"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                        />
                      </svg>
                    </motion.div>
                    <p className="text-center text-sm text-gray-600 italic mt-1">James Davis</p>
                  </div>
                </div>
                
                <motion.div 
                  className="mt-4 flex items-center justify-center gap-2 text-green-600"
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.8, 1] }}
                >
                  <Check className="w-5 h-5" />
                  <span className="font-medium">Document signed successfully</span>
                </motion.div>
              </div>
            </div>
          </div>
        </StepPanel>

        {/* Step 4: Schedule viewing */}
        <StepPanel
          step={4}
          title="Viewing gets scheduled"
          description="They receive a calendar link and pick a time that works. The viewing is booked instantly—no back-and-forth emails needed."
          metric="Booked in 30 seconds"
          reversed
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            {/* Calendar mock */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">Schedule Viewing</span>
              </div>
              
              <div className="p-5">
                <p className="text-sm text-gray-600 mb-4">Select a time for 142 Oak Street</p>
                
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-xs text-gray-400">Sat</p>
                    <p className="font-semibold text-gray-900">28</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-xs text-gray-400">Sun</p>
                    <p className="font-semibold text-gray-900">29</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-xs text-gray-400">Mon</p>
                    <p className="font-semibold text-gray-900">30</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <motion.div 
                    className="p-3 bg-green-100 border border-green-200 rounded-lg flex items-center justify-between"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  >
                    <span className="text-sm font-medium text-green-800">11:00 AM</span>
                    <Check className="w-4 h-4 text-green-600" />
                  </motion.div>
                  <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg">
                    <span className="text-sm text-gray-600">2:00 PM</span>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg">
                    <span className="text-sm text-gray-600">4:00 PM</span>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-100 rounded-lg p-3 flex items-center gap-3">
                  <CalendarCheck className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Confirmed</p>
                    <p className="text-xs text-gray-500">Sat, Dec 28 at 11:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </StepPanel>

        {/* Step 5: Synced to calendar */}
        <StepPanel
          step={5}
          title="Everything syncs to your calendar"
          description="The viewing appears on your calendar automatically. You get a notification with all the lead details—verified, docs signed, ready to tour."
          metric="Zero manual data entry"
          isLast
        >
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
            {/* Agent dashboard/calendar sync mock */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
              <div className="bg-gray-900 px-4 py-3 flex items-center justify-between">
                <span className="text-sm font-medium text-white">Your Calendar</span>
                <motion.div 
                  className="flex items-center gap-1 text-green-400"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <RefreshCw className="w-3 h-3" />
                  <span className="text-xs">Synced</span>
                </motion.div>
              </div>
              
              <div className="p-4">
                <div className="text-sm text-gray-400 mb-3">Saturday, December 28</div>
                
                <motion.div 
                  className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Viewing: 142 Oak Street</p>
                      <p className="text-sm text-gray-500">11:00 AM - 11:30 AM</p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">New</span>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-green-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-medium">JD</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">James Davis</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green-500" /> Verified</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green-500" /> Docs signed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                <div className="mt-4 bg-gray-50 rounded-lg p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <CalendarCheck className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">2:00 PM</p>
                    <p className="text-xs text-gray-400">Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </StepPanel>
      </div>
    </section>
  );
}
