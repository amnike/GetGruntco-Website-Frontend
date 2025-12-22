import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, Shield, FileSignature, CalendarCheck, Check, ArrowDown, Inbox, Send, UserCheck, PenLine, CreditCard, Camera, Upload, Users, Eye, FileText } from "lucide-react";
import { SiGoogle, SiApple } from "react-icons/si";

function StepPanel({ 
  step, 
  title, 
  description, 
  children, 
  reversed = false,
  isLast = false
}: { 
  step: number;
  title: string;
  description: string;
  children: React.ReactNode;
  reversed?: boolean;
  isLast?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative" data-testid={`step-panel-${step}`}>
      <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
        <motion.div 
          className={`${reversed ? 'lg:order-2' : 'lg:order-1'}`}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 h-10 rounded-full bg-gray-900 text-white text-sm flex items-center justify-center font-medium" data-testid={`step-number-${step}`}>
              {step}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4 tracking-tight" data-testid={`step-title-${step}`}>{title}</h3>
          <p className="text-lg text-gray-500 leading-relaxed" data-testid={`step-description-${step}`}>{description}</p>
        </motion.div>

        <motion.div 
          className={`${reversed ? 'lg:order-1' : 'lg:order-2'}`}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        >
          {children}
        </motion.div>
      </div>

      {!isLast && (
        <motion.div 
          className="flex justify-center py-16 lg:py-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-gray-300" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function InboxVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" data-testid="visual-inbox">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Inbox className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Inbox</span>
        </div>
        <motion.span 
          className="text-xs bg-gray-900 text-white px-2 py-0.5 rounded-full"
          animate={isInView ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          1 new
        </motion.span>
      </div>
      
      <div className="p-5">
        <motion.div 
          className="rounded-xl p-4 border border-gray-100 bg-gray-50"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-gray-600">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900">James Davis</span>
                <span className="text-xs text-gray-400">now</span>
              </div>
              <p className="text-sm text-gray-600">"Hi, I'm interested in 142 Oak Street..."</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="mt-4 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 1 }}
        >
          <motion.div 
            className="w-2 h-2 rounded-full bg-green-500"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-gray-500">AI responding...</span>
        </motion.div>
      </div>
    </div>
  );
}

function VerificationVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [phase, setPhase] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const phaseDuration = 3000;
    const timer = setInterval(() => {
      setPhase(p => {
        const next = p >= 3 ? 1 : p + 1;
        setCursorVisible(false);
        setScanProgress(0);
        return next;
      });
    }, phaseDuration);
    
    return () => clearInterval(timer);
  }, [isInView]);

  useEffect(() => {
    if (!isInView || phase !== 1) return;
    const cursorTimer = setTimeout(() => setCursorVisible(true), 800);
    return () => clearTimeout(cursorTimer);
  }, [isInView, phase]);

  useEffect(() => {
    if (!isInView || phase !== 2) return;
    const scanTimer = setTimeout(() => setScanProgress(1), 500);
    const completeTimer = setTimeout(() => setScanProgress(2), 2000);
    return () => {
      clearTimeout(scanTimer);
      clearTimeout(completeTimer);
    };
  }, [isInView, phase]);

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm max-w-sm mx-auto" data-testid="visual-verification">
      <div className="relative h-[280px]">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.div
              key="inbox"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Inbox className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Inbox</span>
              </div>
              <div className="p-4 relative">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">Verify your identity</p>
                    <p className="text-xs text-gray-500 mb-3">Tap to complete verification</p>
                    <div className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-full relative">
                      <span>Verify Now →</span>
                      <motion.div
                        className="absolute -right-6 -bottom-1"
                        initial={{ opacity: 0, x: -20, y: -10 }}
                        animate={cursorVisible ? { opacity: 1, x: 0, y: 2 } : { opacity: 0, x: -20, y: -10 }}
                        transition={{ duration: 0.5 }}
                      >
                        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                          <path d="M1 1L1 14L5 10L8 17L10 16L7 9L12 9L1 1Z" fill="#374151" stroke="white" strokeWidth="1"/>
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="selfie"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Camera className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Take a selfie</span>
              </div>
              <div className="p-6">
                <div className="relative mx-auto w-32 h-32 bg-gray-100 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center">
                  <svg width="60" height="70" viewBox="0 0 60 70" fill="none" className="text-gray-300">
                    <ellipse cx="30" cy="25" rx="18" ry="20" fill="currentColor"/>
                    <path d="M10 65C10 50 20 42 30 42C40 42 50 50 50 65" fill="currentColor"/>
                  </svg>
                  {scanProgress >= 1 && scanProgress < 2 && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-blue-500"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1.05 }}
                      transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                    />
                  )}
                  {scanProgress === 2 && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-green-500 flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>
                  )}
                </div>
                <p className="text-center text-sm text-gray-500 mt-4">
                  {scanProgress < 2 ? "Position your face in the frame" : "Photo captured!"}
                </p>
              </div>
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div
              key="complete"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-gray-600">Verification Complete</span>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">ID Front</span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">ID Back</span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">Selfie</span>
                  </motion.div>
                </div>
                
                <motion.div 
                  className="mt-4 flex items-center justify-center gap-2 text-green-600 bg-green-100 rounded-lg py-2.5 font-medium"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                >
                  <UserCheck className="w-4 h-4" />
                  <span className="text-sm">Identity Verified</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DocumentVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [phase, setPhase] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [signatureProgress, setSignatureProgress] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const phaseDuration = 3500;
    const timer = setInterval(() => {
      setPhase(p => {
        const next = p >= 3 ? 1 : p + 1;
        setCursorVisible(false);
        setSignatureProgress(0);
        return next;
      });
    }, phaseDuration);
    
    return () => clearInterval(timer);
  }, [isInView]);

  useEffect(() => {
    if (!isInView || phase !== 1) return;
    const cursorTimer = setTimeout(() => setCursorVisible(true), 800);
    return () => clearTimeout(cursorTimer);
  }, [isInView, phase]);

  useEffect(() => {
    if (!isInView || phase !== 2) return;
    const startSign = setTimeout(() => setSignatureProgress(1), 300);
    const completeSign = setTimeout(() => setSignatureProgress(2), 2500);
    return () => {
      clearTimeout(startSign);
      clearTimeout(completeSign);
    };
  }, [isInView, phase]);

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm max-w-sm mx-auto" data-testid="visual-document">
      <div className="relative h-[300px]">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.div
              key="inbox"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Inbox className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Inbox</span>
              </div>
              <div className="p-4 relative">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileSignature className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">Buyer Agreement Ready</p>
                    <p className="text-xs text-gray-500 mb-3">Please sign the purchase agreement</p>
                    <div className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-xs font-medium px-3 py-1.5 rounded-full relative">
                      <span>Sign Document →</span>
                      <motion.div
                        className="absolute -right-6 -bottom-1"
                        initial={{ opacity: 0, x: -20, y: -10 }}
                        animate={cursorVisible ? { opacity: 1, x: 0, y: 2 } : { opacity: 0, x: -20, y: -10 }}
                        transition={{ duration: 0.5 }}
                      >
                        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                          <path d="M1 1L1 14L5 10L8 17L10 16L7 9L12 9L1 1Z" fill="#374151" stroke="white" strokeWidth="1"/>
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="signing"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <FileSignature className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Buyer Agreement</span>
              </div>
              <div className="p-4">
                <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-100">
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 rounded w-full"></div>
                    <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-2 bg-gray-200 rounded w-4/6"></div>
                  </div>
                </div>
                
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Your Signature</p>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50 min-h-[60px] flex items-center justify-center">
                    {signatureProgress >= 1 && (
                      <svg viewBox="0 0 200 40" className="w-full h-10">
                        <motion.path
                          d="M 8 30 Q 25 8, 45 28 T 85 25 T 125 28 T 165 25"
                          fill="none"
                          stroke="#374151"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.8, ease: "easeOut" }}
                        />
                      </svg>
                    )}
                    {signatureProgress === 0 && (
                      <span className="text-xs text-gray-400">Sign here</span>
                    )}
                  </div>
                </div>
                
                <p className="text-center text-sm text-gray-500 mt-3">
                  {signatureProgress < 2 ? "Drawing signature..." : "Signature complete"}
                </p>
              </div>
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div
              key="complete"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-gray-600">Document Complete</span>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">Agreement reviewed</span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">Signature captured</span>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg border border-green-100"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-gray-700">Copy sent to your email</span>
                  </motion.div>
                </div>
                
                <motion.div 
                  className="mt-4 flex items-center justify-center gap-2 text-green-600 bg-green-100 rounded-lg py-2.5 font-medium"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                >
                  <PenLine className="w-4 h-4" />
                  <span className="text-sm">Document Signed</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ManageConsoleVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [phase, setPhase] = useState(1);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => {
      setPhase(p => p >= 3 ? 1 : p + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, [isInView]);

  const leads = [
    { initials: "JD", name: "James Davis", property: "142 Oak St", status: phase >= 2 ? (phase >= 3 ? "verified" : "reviewing") : "pending" },
    { initials: "SK", name: "Sarah Kim", property: "88 Pine Ave", status: phase >= 3 ? "verified" : (phase >= 2 ? "pending" : "pending") },
    { initials: "MR", name: "Mike Ross", property: "25 Elm Dr", status: "pending" },
  ];

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-700";
      case "reviewing":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  return (
    <div ref={ref} className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg max-w-md mx-auto" data-testid="visual-console">
      {/* Browser chrome */}
      <div className="bg-gray-200 px-4 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white rounded px-3 py-1 text-xs text-gray-500">
            app.yourdomain.com/dashboard
          </div>
        </div>
      </div>
      
      {/* Content area with fixed height */}
      <div className="relative h-[340px] bg-white overflow-hidden">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.div
              key="upload"
              className="absolute inset-0 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-2 gap-3 h-full">
                {/* Upload Center */}
                <motion.div 
                  className="bg-gray-50 rounded-xl p-3 border border-gray-100"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Upload className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-medium text-gray-700">Upload Center</span>
                  </div>
                  
                  <motion.div 
                    className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center mb-3 bg-white"
                    animate={{ borderColor: ["#e5e7eb", "#3b82f6", "#e5e7eb"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Drop files here</p>
                  </motion.div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 bg-white rounded-lg p-2">
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-xs text-gray-600 truncate flex-1">buyer_agreement.pdf</span>
                      <Check className="w-3 h-3 text-green-500" />
                    </div>
                    <motion.div 
                      className="flex items-center gap-2 bg-white rounded-lg p-2"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-xs text-gray-600 truncate flex-1">disclosure.pdf</span>
                      <motion.div 
                        className="w-10 h-1.5 bg-gray-200 rounded-full overflow-hidden"
                      >
                        <motion.div 
                          className="h-full bg-blue-500 rounded-full"
                          animate={{ width: ["0%", "100%"] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Lead Queue Mini */}
                <motion.div 
                  className="bg-gray-50 rounded-xl p-3 border border-gray-100"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-medium text-gray-700">Lead Queue</span>
                    <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">3</span>
                  </div>
                  
                  <div className="space-y-2">
                    {leads.slice(0, 3).map((lead, i) => (
                      <motion.div 
                        key={lead.initials}
                        className="flex items-center gap-2 bg-white rounded-lg p-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                      >
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-600">{lead.initials}</span>
                        </div>
                        <span className="text-xs text-gray-700 flex-1 truncate">{lead.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="queue"
              className="absolute inset-0 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Lead Verification Queue</span>
                </div>
                <motion.div 
                  className="flex items-center gap-1.5"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Eye className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-xs text-blue-600">Reviewing</span>
                </motion.div>
              </div>
              
              <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-4 gap-2 px-3 py-2 bg-gray-100 text-xs text-gray-500 font-medium">
                  <span>Lead</span>
                  <span>Property</span>
                  <span className="text-center">Status</span>
                  <span></span>
                </div>
                
                {leads.map((lead, i) => (
                  <motion.div 
                    key={lead.initials}
                    className="grid grid-cols-4 gap-2 px-3 py-2.5 border-t border-gray-100 items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.15 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">{lead.initials}</span>
                      </div>
                      <span className="text-xs text-gray-700 truncate">{lead.name.split(" ")[0]}</span>
                    </div>
                    <span className="text-xs text-gray-500 truncate">{lead.property}</span>
                    <div className="flex justify-center">
                      <motion.span 
                        className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusStyles(lead.status)}`}
                        key={lead.status}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {lead.status}
                      </motion.span>
                    </div>
                    <div className="flex justify-end">
                      <Eye className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div
              key="summary"
              className="absolute inset-0 p-4 flex flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-gray-700">Today's Summary</span>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: "Leads", value: "12", color: "bg-blue-50 text-blue-600" },
                  { label: "Verified", value: "8", color: "bg-green-50 text-green-600" },
                  { label: "Scheduled", value: "5", color: "bg-purple-50 text-purple-600" },
                ].map((stat, i) => (
                  <motion.div 
                    key={stat.label}
                    className={`rounded-xl p-3 text-center ${stat.color}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <p className="text-lg font-semibold">{stat.value}</p>
                    <p className="text-xs opacity-80">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="flex-1 bg-gray-50 rounded-xl p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Recently verified</p>
                <div className="space-y-2">
                  {[
                    { initials: "JD", name: "James Davis", time: "2 min ago" },
                    { initials: "SK", name: "Sarah Kim", time: "15 min ago" },
                  ].map((lead, i) => (
                    <motion.div 
                      key={lead.initials}
                      className="flex items-center gap-2 bg-white rounded-lg p-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-xs text-gray-700 flex-1">{lead.name}</span>
                      <span className="text-xs text-gray-400">{lead.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CalendarVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm max-w-sm mx-auto" data-testid="visual-calendar">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
        <CalendarCheck className="w-4 h-4 text-gray-400" />
        <span className="text-sm font-medium text-gray-600">Schedule viewing</span>
      </div>
      
      <div className="p-5">
        <p className="text-sm text-gray-500 mb-4">Pick a time for 142 Oak Street</p>
        
        <div className="grid grid-cols-3 gap-2 mb-5">
          {["Sat 28", "Sun 29", "Mon 30"].map((day, i) => (
            <motion.div 
              key={day}
              className="text-center p-2 rounded-lg border border-gray-100 bg-gray-50"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
            >
              <p className="text-xs text-gray-400">{day.split(" ")[0]}</p>
              <p className="text-sm font-medium text-gray-900">{day.split(" ")[1]}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="space-y-2">
          <motion.div 
            className="p-3 rounded-lg border border-gray-200 bg-white flex items-center justify-between cursor-pointer"
            initial={{ backgroundColor: "#ffffff" }}
            animate={isInView ? { 
              backgroundColor: ["#ffffff", "#f0fdf4"],
              borderColor: ["#e5e7eb", "#86efac"]
            } : {}}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <span className="text-sm text-gray-700">11:00 AM</span>
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 1.3 }}
            >
              <Check className="w-4 h-4 text-green-600" />
            </motion.div>
          </motion.div>
          <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
            <span className="text-sm text-gray-500">2:00 PM</span>
          </div>
          <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
            <span className="text-sm text-gray-500">4:00 PM</span>
          </div>
        </div>
        
        <motion.div 
          className="mt-5 p-3 bg-gray-900 text-white rounded-lg text-center"
          initial={{ opacity: 0.5 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 1.6 }}
        >
          <span className="text-sm font-medium">Viewing confirmed</span>
        </motion.div>
      </div>
    </div>
  );
}

function OutlookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#0078D4">
      <path d="M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88zM24 12v9.38q0 .46-.33.8-.33.32-.8.32H7.13q-.46 0-.8-.33-.32-.33-.32-.8V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h6.13V2.62q0-.46.33-.8.32-.32.8-.32h14.87q.46 0 .8.33.32.33.32.8V12zM7.13 8H3.87v1.5h2.51V11H3.87v1.5h3.26V8zm7.26 4.04q0-.94-.26-1.69-.25-.74-.69-1.26-.44-.52-1.03-.79-.58-.28-1.29-.28-.69 0-1.27.28-.58.27-1.02.79-.44.52-.68 1.26-.25.74-.25 1.69 0 .95.25 1.69.24.74.68 1.27.44.51 1.02.78.58.28 1.27.28.71 0 1.29-.28.59-.27 1.03-.78.44-.53.69-1.27.26-.74.26-1.69zm-4.26-6.42L8.13 6.37v12.26l2-.63V5.62zM21.88 18V6h-8.42v12h8.42zM11.56 6.37l-1.18-.37v.63h1.18v-.26zm0 5.41v-.71H8.26v.71h3.3zm0 1.54H8.26v.72h3.3v-.72zm0-4.62H8.26v.72h3.3v-.72z"/>
    </svg>
  );
}

function SyncVisual() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const calendarApps = [
    { icon: SiGoogle, color: "#4285F4", name: "Google" },
    { icon: OutlookIcon, color: "#0078D4", name: "Outlook", isCustom: true },
    { icon: SiApple, color: "#000000", name: "Apple" },
  ];

  return (
    <div ref={ref} className="space-y-5" data-testid="visual-sync">
      <div className="flex items-center justify-center gap-4 mb-8" data-testid="calendar-logos">
        {calendarApps.map((app, i) => (
          <motion.div 
            key={app.name}
            className="w-14 h-14 bg-white rounded-xl border border-gray-200 flex items-center justify-center shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            data-testid={`calendar-logo-${app.name.toLowerCase()}`}
          >
            {app.isCustom ? (
              <app.icon className="w-6 h-6" />
            ) : (
              <app.icon className="w-6 h-6" style={{ color: app.color }} />
            )}
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        className="flex items-center justify-center gap-1 mb-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-green-500"
            animate={{ 
              y: [0, -6, 0],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{ 
              duration: 0.8, 
              repeat: Infinity, 
              delay: i * 0.15,
              repeatDelay: 0.5
            }}
          />
        ))}
      </motion.div>
      
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">Your Calendar</span>
          <motion.div 
            className="flex items-center gap-1.5 text-green-600"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-xs font-medium">Live</span>
          </motion.div>
        </div>
        
        <div className="p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Saturday, Dec 28</p>
          
          <motion.div 
            className="bg-green-50 border border-green-100 rounded-xl p-4"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium text-gray-900">142 Oak Street</p>
                <p className="text-sm text-gray-500">11:00 AM - 11:30 AM</p>
              </div>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">New</span>
            </div>
            
            <div className="pt-3 border-t border-green-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">JD</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">James Davis</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Check className="w-3 h-3 text-green-500" /> Verified
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Check className="w-3 h-3 text-green-500" /> Signed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function RealEstateHowItWorksSection() {
  return (
    <section className="py-24 lg:py-32 bg-white" data-testid="section-how-it-works">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 lg:mb-28">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4" data-testid="text-section-label">How it works</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
            From inquiry to viewing.<br />
            <span className="text-gray-400">Fully automated.</span>
          </h2>
        </div>

        <StepPanel
          step={1}
          title="Lead sends an inquiry"
          description="A potential buyer messages about a property. Your AI instantly captures the lead and triggers the verification workflow."
        >
          <InboxVisual />
        </StepPanel>

        <StepPanel
          step={2}
          title="Lead verifies their identity"
          description="They automatically receive a verification link to their Email, Whatsapp or SMS and upload their ID (front & back) plus a selfie. Real buyers only—no more time-wasters."
          reversed
        >
          <VerificationVisual />
        </StepPanel>

        <StepPanel
          step={3}
          title="Documents get signed"
          description="Once verified, they receive the buyer representation agreement. Signed on their phone in under two minutes. Add as many documents as you need—they'll sign them one by one."
        >
          <DocumentVisual />
        </StepPanel>

        <StepPanel
          step={4}
          title="Manage everything in one place"
          description="Upload documents, track lead verification status, and see your pipeline at a glance. A simple dashboard that keeps everything organized."
          reversed
        >
          <ManageConsoleVisual />
        </StepPanel>

        <StepPanel
          step={5}
          title="Viewing gets scheduled"
          description="They pick a time from your availability. No emails, no calls, no back-and-forth. Just a confirmed appointment."
        >
          <CalendarVisual />
        </StepPanel>

        <StepPanel
          step={6}
          title="Everything syncs automatically"
          description="The viewing appears on Google Calendar, Outlook, or Apple Calendar. Complete with lead details—verified and ready to tour."
          reversed
          isLast
        >
          <SyncVisual />
        </StepPanel>
      </div>
    </section>
  );
}
