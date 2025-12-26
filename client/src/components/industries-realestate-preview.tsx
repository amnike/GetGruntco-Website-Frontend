import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Inbox, Shield, FileSignature, Check, Camera, UserCheck, PenLine } from "lucide-react";

interface IndustriesRealEstatePreviewProps {
  isHovered?: boolean;
}

export function IndustriesRealEstatePreview({ isHovered = false }: IndustriesRealEstatePreviewProps) {
  const [activeView, setActiveView] = useState<"inbox" | "verify" | "sign">("inbox");
  const [phase, setPhase] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [signatureProgress, setSignatureProgress] = useState(0);

  useEffect(() => {
    if (!isHovered) {
      setActiveView("inbox");
      setPhase(1);
      setCursorVisible(false);
      setScanProgress(0);
      setSignatureProgress(0);
      return;
    }

    const views: Array<"inbox" | "verify" | "sign"> = ["inbox", "verify", "sign"];
    let viewIndex = 0;
    let phaseIndex = 1;

    const advancePhase = () => {
      if (phaseIndex >= 3) {
        phaseIndex = 1;
        viewIndex = (viewIndex + 1) % views.length;
        setActiveView(views[viewIndex]);
      } else {
        phaseIndex++;
      }
      setPhase(phaseIndex);
      setCursorVisible(false);
      setScanProgress(0);
      setSignatureProgress(0);
    };

    const timer = setInterval(advancePhase, 2500);
    return () => clearInterval(timer);
  }, [isHovered]);

  useEffect(() => {
    if (!isHovered) return;
    if (phase === 1) {
      const cursorTimer = setTimeout(() => setCursorVisible(true), 600);
      return () => clearTimeout(cursorTimer);
    }
  }, [isHovered, phase, activeView]);

  useEffect(() => {
    if (!isHovered || activeView !== "verify" || phase !== 2) return;
    const scanTimer = setTimeout(() => setScanProgress(1), 400);
    const completeTimer = setTimeout(() => setScanProgress(2), 1800);
    return () => {
      clearTimeout(scanTimer);
      clearTimeout(completeTimer);
    };
  }, [isHovered, phase, activeView]);

  useEffect(() => {
    if (!isHovered || activeView !== "sign" || phase !== 2) return;
    const startSign = setTimeout(() => setSignatureProgress(1), 300);
    const completeSign = setTimeout(() => setSignatureProgress(2), 2000);
    return () => {
      clearTimeout(startSign);
      clearTimeout(completeSign);
    };
  }, [isHovered, phase, activeView]);

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Lead Qualification</span>
      </div>
      
      <div className="relative h-[220px]">
        <AnimatePresence mode="wait">
          {activeView === "inbox" && (
            <motion.div
              key="inbox-view"
              className="absolute inset-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {phase === 1 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Inbox className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">New Inquiry</span>
                    <motion.span 
                      className="text-xs bg-gray-900 text-white px-2 py-0.5 rounded-full ml-auto"
                      animate={isHovered ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      1 new
                    </motion.span>
                  </div>
                  <motion.div 
                    className="rounded-xl p-3 border border-gray-100 bg-white"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-blue-600">JD</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">James Davis</span>
                          <span className="text-xs text-gray-400">now</span>
                        </div>
                        <p className="text-xs text-gray-600">"Hi, I'm interested in 142 Oak..."</p>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div 
                    className="mt-3 flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                  >
                    <motion.div 
                      className="w-2 h-2 rounded-full bg-green-500"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="text-xs text-gray-500">AI qualifying lead...</span>
                  </motion.div>
                </div>
              )}
              
              {phase === 2 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-gray-500">Verification Request</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">Verify your identity</p>
                      <p className="text-xs text-gray-500 mb-3">Quick verification to proceed</p>
                      <div className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-full relative">
                        <span>Verify Now</span>
                        <motion.div
                          className="absolute -right-5 -bottom-0.5"
                          initial={{ opacity: 0, x: -15 }}
                          animate={cursorVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                          transition={{ duration: 0.4 }}
                        >
                          <svg width="14" height="18" viewBox="0 0 16 20" fill="none">
                            <path d="M1 1L1 14L5 10L8 17L10 16L7 9L12 9L1 1Z" fill="#374151" stroke="white" strokeWidth="1"/>
                          </svg>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {phase === 3 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-medium text-gray-500">Lead Qualified</span>
                  </div>
                  <div className="space-y-2">
                    {["Pre-approval verified", "Budget confirmed", "Timeline: 30 days"].map((item, i) => (
                      <motion.div 
                        key={item}
                        className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-100"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.15 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div 
                    className="mt-3 flex items-center justify-center gap-2 text-green-600 bg-green-100 rounded-lg py-2 font-medium"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <UserCheck className="w-4 h-4" />
                    <span className="text-xs">Ready to Show</span>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}

          {activeView === "verify" && (
            <motion.div
              key="verify-view"
              className="absolute inset-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {phase === 1 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Camera className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">ID Verification</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">Take a selfie</p>
                      <p className="text-xs text-gray-500 mb-3">Match your ID photo</p>
                      <div className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-full relative">
                        <Camera className="w-3 h-3" />
                        <span>Open Camera</span>
                        <motion.div
                          className="absolute -right-5 -bottom-0.5"
                          initial={{ opacity: 0, x: -15 }}
                          animate={cursorVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                          transition={{ duration: 0.4 }}
                        >
                          <svg width="14" height="18" viewBox="0 0 16 20" fill="none">
                            <path d="M1 1L1 14L5 10L8 17L10 16L7 9L12 9L1 1Z" fill="#374151" stroke="white" strokeWidth="1"/>
                          </svg>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {phase === 2 && (
                <div className="p-4 flex flex-col items-center">
                  <div className="flex items-center gap-2 mb-3 w-full">
                    <Camera className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-medium text-gray-500">Scanning...</span>
                  </div>
                  <div className="relative mx-auto w-24 h-24 bg-gray-100 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center">
                    <svg width="40" height="48" viewBox="0 0 60 70" fill="none" className="text-gray-300">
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
                        <Check className="w-8 h-8 text-white" />
                      </motion.div>
                    )}
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-3">
                    {scanProgress < 2 ? "Verifying identity..." : "Match confirmed!"}
                  </p>
                </div>
              )}
              
              {phase === 3 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-medium text-gray-500">Verified</span>
                  </div>
                  <div className="space-y-2">
                    {["ID Front", "ID Back", "Selfie Match"].map((item, i) => (
                      <motion.div 
                        key={item}
                        className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-100"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.15 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div 
                    className="mt-3 flex items-center justify-center gap-2 text-green-600 bg-green-100 rounded-lg py-2 font-medium"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <UserCheck className="w-4 h-4" />
                    <span className="text-xs">Identity Verified</span>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}

          {activeView === "sign" && (
            <motion.div
              key="sign-view"
              className="absolute inset-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {phase === 1 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <FileSignature className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-gray-500">Document Ready</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <FileSignature className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">Buyer Agreement</p>
                      <p className="text-xs text-gray-500 mb-3">Sign to proceed</p>
                      <div className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-xs font-medium px-3 py-1.5 rounded-full relative">
                        <span>Sign Document</span>
                        <motion.div
                          className="absolute -right-5 -bottom-0.5"
                          initial={{ opacity: 0, x: -15 }}
                          animate={cursorVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                          transition={{ duration: 0.4 }}
                        >
                          <svg width="14" height="18" viewBox="0 0 16 20" fill="none">
                            <path d="M1 1L1 14L5 10L8 17L10 16L7 9L12 9L1 1Z" fill="#374151" stroke="white" strokeWidth="1"/>
                          </svg>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {phase === 2 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <FileSignature className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-medium text-gray-500">Signing...</span>
                  </div>
                  <div className="bg-white rounded-lg p-3 mb-3 border border-gray-100">
                    <div className="space-y-1.5">
                      <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                      <div className="h-1.5 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-1.5 bg-gray-200 rounded w-4/6"></div>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Signature</p>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 bg-white min-h-[40px] flex items-center justify-center">
                      {signatureProgress >= 1 && (
                        <svg viewBox="0 0 200 40" className="w-full h-8">
                          <motion.path
                            d="M 8 30 Q 25 8, 45 28 T 85 25 T 125 28 T 165 25"
                            fill="none"
                            stroke="#374151"
                            strokeWidth="2"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                          />
                        </svg>
                      )}
                      {signatureProgress === 0 && (
                        <span className="text-xs text-gray-400">Sign here</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              {phase === 3 && (
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-medium text-gray-500">Complete</span>
                  </div>
                  <div className="space-y-2">
                    {["Agreement reviewed", "Signature captured", "Copy sent"].map((item, i) => (
                      <motion.div 
                        key={item}
                        className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-100"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.15 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div 
                    className="mt-3 flex items-center justify-center gap-2 text-green-600 bg-green-100 rounded-lg py-2 font-medium"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <PenLine className="w-4 h-4" />
                    <span className="text-xs">Document Signed</span>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="px-4 pb-3 flex justify-center gap-1.5">
        {(["inbox", "verify", "sign"] as const).map((view) => (
          <div
            key={view}
            className={`w-2 h-2 rounded-full transition-colors ${
              activeView === view ? "bg-gray-900" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
