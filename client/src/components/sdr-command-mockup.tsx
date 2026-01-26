import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, Users, MessageSquare, BarChart3 } from "lucide-react";

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
};

type Contact = {
  name: string;
  phone: string;
  company: string;
  status?: "new" | "qualified" | "hot";
};

const initialContacts: Contact[] = [
  { name: "Abraham Greenfeild", phone: "+1 718-924-2798", company: "Ahava Medical" },
  { name: "AJ Pearl", phone: "+1 718-260-4600", company: "ODA Primary Health" },
  { name: "Ben Adams", phone: "+1 844-830-0358", company: "InnovAge" },
];

const qualifiedContacts: Contact[] = [
  { name: "Brian Fellner", phone: "+1 866-946-4458", company: "Zing Health", status: "hot" },
  { name: "Brian Mackinnon", phone: "+1 815-637-2800", company: "Dental Dreams", status: "qualified" },
  { name: "Caryl Hollinger", phone: "+1 888-411-2290", company: "Onsite Dental", status: "qualified" },
];

const conversationScript: Message[] = [
  { id: "1", from: "human", content: "Find dental practices ready to switch their software." },
  { id: "2", from: "agent", content: "Got it! Should I focus on any specific pain points or company size?" },
  { id: "3", from: "human", content: "Practices frustrated with their current PMS. Mid-size, 5-20 dentists." },
  { id: "4", from: "agent", content: "Perfect. Any timeline preference for when they'd be ready to buy?" },
  { id: "5", from: "human", content: "Within the next 3 months. Prioritize those with expiring contracts." },
  { id: "6", from: "agent", content: "Starting outreach now. I'll have real conversations with each contact and report back with qualified leads." },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function SDRCommandMockup() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [loadingSteps, setLoadingSteps] = useState<number[]>([]);
  const [cursorPosition, setCursorPosition] = useState({ x: 300, y: 400 });
  const [showCursor, setShowCursor] = useState(true);
  const [phase, setPhase] = useState<"idle" | "conversation" | "processing" | "results">("idle");
  const cancelRef = useRef(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    const runAnimation = async () => {
      while (!cancelRef.current) {
        // Reset state
        setMessages([]);
        setTypingText("");
        setContacts(initialContacts);
        setLoadingSteps([]);
        setPhase("idle");
        setShowCursor(true);

        await sleep(1500);

        // Move cursor to input
        setCursorPosition({ x: 150, y: 380 });
        await sleep(800);

        // Click animation
        setShowCursor(true);
        await sleep(300);

        setPhase("conversation");

        // Conversation loop
        for (let i = 0; i < conversationScript.length; i++) {
          const msg = conversationScript[i];
          
          if (msg.from === "human") {
            // Type out the message
            for (let j = 0; j <= msg.content.length; j++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, j));
              await sleep(40 + Math.random() * 30);
            }
            await sleep(400);
            
            // Move cursor to send button
            setCursorPosition({ x: 180, y: 420 });
            await sleep(500);
            
            // Click send
            await sleep(200);
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(800);
            
            // Move cursor back to input
            setCursorPosition({ x: 150, y: 380 });
            await sleep(400);
          } else {
            // Agent typing
            setIsAgentTyping(true);
            await sleep(1200 + Math.random() * 800);
            setIsAgentTyping(false);
            setMessages(prev => [...prev, msg]);
            await sleep(1000);
          }
        }

        // Processing phase
        setPhase("processing");
        setShowCursor(false);
        
        const steps = ["Loading campaign context...", "Studying your contact list...", "Reaching out to contacts...", "Analyzing responses..."];
        for (let i = 0; i < steps.length; i++) {
          await sleep(1500);
          setLoadingSteps(prev => [...prev, i]);
        }

        await sleep(1000);

        // Results phase - update contact list
        setPhase("results");
        
        // Add qualified contacts one by one
        for (const contact of qualifiedContacts) {
          await sleep(800);
          setContacts(prev => [...prev, contact]);
        }

        // Show cursor pointing at hot lead
        setShowCursor(true);
        setCursorPosition({ x: 500, y: 180 });
        await sleep(2000);

        // Final agent message
        setMessages(prev => [...prev, { 
          id: "7", 
          from: "agent", 
          content: "Found 3 qualified leads! Brian Fellner at Zing Health is hot - their contract expires next month and they're frustrated with support response times." 
        }]);

        await sleep(6000);
      }
    };

    runAnimation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  const displayMessages = messages.slice(-4);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-5xl mx-auto relative">
      {/* Animated Cursor */}
      <AnimatePresence>
        {showCursor && (
          <motion.div
            className="absolute z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              x: cursorPosition.x,
              y: cursorPosition.y,
            }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5.5 3.5L18 12L12 13L9.5 20L5.5 3.5Z" fill="black" stroke="white" strokeWidth="1.5"/>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-5">
        {/* Left Panel - Chat */}
        <div className="md:col-span-2 border-r border-gray-100 p-4 min-h-[400px] flex flex-col">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
              <span className="text-emerald-700 text-xs font-bold">AI</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">AI Analyst</p>
              <p className="text-[10px] text-gray-500">Performs tasks at your command</p>
            </div>
            <div className="ml-auto">
              <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                {phase === "processing" ? "Working..." : phase === "results" ? "Complete" : "Online"}
              </span>
            </div>
          </div>
          
          {/* Messages */}
          <div className="flex-1 space-y-3 mb-4 overflow-hidden">
            <AnimatePresence mode="popLayout">
              {displayMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={msg.from === "human" ? "flex justify-end" : "flex justify-start"}
                >
                  <div className={`max-w-[90%] rounded-xl p-3 text-xs leading-relaxed ${
                    msg.from === "human" 
                      ? "bg-emerald-600 text-white rounded-tr-sm" 
                      : "bg-gray-100 text-gray-700 rounded-tl-sm"
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Agent typing indicator */}
            <AnimatePresence>
              {isAgentTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-100 rounded-xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                      />
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Loading State */}
          <AnimatePresence>
            {phase === "processing" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gray-50 rounded-xl p-3 mb-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-1">
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-700">Processing campaign...</span>
                </div>
                <div className="space-y-1.5">
                  {["Loading campaign context...", "Studying your contact list...", "Reaching out to contacts...", "Analyzing responses..."].map((text, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: loadingSteps.includes(i) ? 1 : 0.5 }}
                      className="flex items-center gap-2 text-[10px] text-gray-500"
                    >
                      {loadingSteps.includes(i) ? (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          <Check className="w-3 h-3 text-emerald-500" />
                        </motion.div>
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-gray-300" />
                      )}
                      <span className={loadingSteps.includes(i) ? "text-gray-700" : ""}>{text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input */}
          <div className="mt-auto">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
              <input 
                type="text"
                value={typingText}
                placeholder="Talk to the Analyst..."
                className="flex-1 text-xs bg-transparent outline-none text-gray-700 placeholder-gray-400"
                readOnly
              />
            </div>
            <button className="w-full mt-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-2 text-xs font-medium flex items-center justify-center gap-2">
              <Send className="w-3 h-3" />
              Send
            </button>
          </div>
        </div>

        {/* Right Panel - Contacts */}
        <div className="md:col-span-3 p-4 bg-gray-50 min-h-[400px]">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 border border-gray-200">
              <Users className="w-3 h-3 text-gray-500" />
              <span className="text-xs font-medium text-gray-700">Contacts ({contacts.length})</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <MessageSquare className="w-3 h-3" />
              <span>Messages</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <BarChart3 className="w-3 h-3" />
              <span>Analytics</span>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 text-[10px] text-gray-400 uppercase tracking-wider mb-2 px-2">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Name</div>
            <div className="col-span-3">Phone</div>
            <div className="col-span-4">Company</div>
          </div>

          {/* Contact Rows */}
          <div className="space-y-1 max-h-[300px] overflow-hidden">
            <AnimatePresence mode="popLayout">
              {contacts.map((contact, i) => (
                <motion.div 
                  key={contact.name}
                  initial={{ opacity: 0, x: 20, backgroundColor: contact.status ? "#dcfce7" : "#ffffff" }}
                  animate={{ 
                    opacity: 1, 
                    x: 0,
                    backgroundColor: contact.status === "hot" ? "#fef3c7" : contact.status === "qualified" ? "#dcfce7" : "#ffffff"
                  }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-12 gap-2 text-xs text-gray-700 rounded-lg px-2 py-2 items-center"
                >
                  <div className="col-span-1">
                    <div className={`w-4 h-4 rounded border ${contact.status ? "border-emerald-400 bg-emerald-100" : "border-gray-200"} flex items-center justify-center`}>
                      {contact.status && <Check className="w-2.5 h-2.5 text-emerald-600" />}
                    </div>
                  </div>
                  <div className="col-span-4 font-medium truncate flex items-center gap-2">
                    {contact.name}
                    {contact.status === "hot" && (
                      <span className="text-[9px] px-1.5 py-0.5 bg-red-100 text-red-600 rounded-full">HOT</span>
                    )}
                  </div>
                  <div className="col-span-3 text-gray-500 truncate">{contact.phone}</div>
                  <div className="col-span-4 text-gray-500 truncate">{contact.company}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-200 text-xs text-gray-500">
            <span className="flex items-center gap-1">+ Add contact</span>
            <span className="flex items-center gap-1">↓ Export</span>
          </div>
        </div>
      </div>
    </div>
  );
}
