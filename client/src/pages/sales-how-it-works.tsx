import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, ArrowRight, ArrowDown, MessageSquare, Zap, CheckCircle, XCircle, ShoppingCart, Send, Calendar, Sparkles, MessageCircle, RefreshCw, Lightbulb, TrendingUp } from "lucide-react";
import { SiShopify, SiWoo, SiHubspot, SiSalesforce } from "react-icons/si";

function BrandLogoPill({ name, Logo, bgColor, delay }: { name: string; Logo: any; bgColor: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl ${bgColor} shadow-sm border border-gray-100`}
    >
      <Logo className="w-5 h-5" />
      <span className="text-xs font-medium text-gray-700">{name}</span>
    </motion.div>
  );
}

function OutboundChannelPill({ name, icon: Icon, color, delay }: { name: string; icon: any; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${color} shadow-sm`}
    >
      <Icon className="w-4 h-4" />
      {name}
    </motion.div>
  );
}

function CampaignGoalTyping() {
  const [currentGoalIndex, setCurrentGoalIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [createdGoals, setCreatedGoals] = useState<string[]>([]);
  
  const campaignGoals = [
    "Why do people browse for 10 minutes then leave without buying?",
    "What info were they looking for that we didn't have on the page?",
  ];
  
  const goalColors = [
    "bg-amber-50 text-amber-800 border-amber-200",
    "bg-rose-50 text-rose-800 border-rose-200",
    "bg-emerald-50 text-emerald-800 border-emerald-200",
    "bg-violet-50 text-violet-800 border-violet-200",
  ];

  useEffect(() => {
    if (currentGoalIndex >= campaignGoals.length) {
      const resetTimer = setTimeout(() => {
        setCreatedGoals([]);
        setCurrentGoalIndex(0);
        setDisplayedText("");
        setIsTyping(true);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }

    const currentGoal = campaignGoals[currentGoalIndex];
    
    if (isTyping && displayedText.length < currentGoal.length) {
      const typingTimer = setTimeout(() => {
        setDisplayedText(currentGoal.slice(0, displayedText.length + 1));
      }, 40);
      return () => clearTimeout(typingTimer);
    } else if (isTyping && displayedText.length === currentGoal.length) {
      const pauseTimer = setTimeout(() => {
        setCreatedGoals(prev => [...prev, currentGoal]);
        setIsTyping(false);
      }, 500);
      return () => clearTimeout(pauseTimer);
    } else if (!isTyping) {
      const nextTimer = setTimeout(() => {
        setCurrentGoalIndex(prev => prev + 1);
        setDisplayedText("");
        setIsTyping(true);
      }, 800);
      return () => clearTimeout(nextTimer);
    }
  }, [displayedText, isTyping, currentGoalIndex]);

  return (
    <div className="space-y-3">
      <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
        <div className="flex items-start gap-2">
          <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-h-[20px]">
            <span className="text-sm text-gray-700">{displayedText}</span>
            {isTyping && currentGoalIndex < campaignGoals.length && (
              <span className="inline-block w-0.5 h-4 bg-blue-500 animate-pulse ml-0.5"></span>
            )}
          </div>
        </div>
      </div>
      
      <div className="space-y-2 max-h-32 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <AnimatePresence>
          {createdGoals.map((goal, i) => (
            <motion.div
              key={goal}
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`text-xs px-3 py-2 rounded-lg border ${goalColors[i % goalColors.length]}`}
            >
              {goal}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AgenticFlowVisualization() {
  const [activePhase, setActivePhase] = useState(0);
  const [conversationStep, setConversationStep] = useState(0);
  const convoRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const phaseDurations = [10000, 12000, 12000, 6000];
    const timer = setTimeout(() => {
      setActivePhase(prev => (prev + 1) % 4);
    }, phaseDurations[activePhase]);
    return () => clearTimeout(timer);
  }, [activePhase]);

  useEffect(() => {
    if (activePhase === 1 || activePhase === 2) {
      const timer = setInterval(() => {
        setConversationStep(prev => Math.min(prev + 1, 3));
      }, 3000);
      return () => clearInterval(timer);
    } else {
      setConversationStep(0);
    }
  }, [activePhase]);

  useEffect(() => {
    if (convoRef.current) {
      convoRef.current.scrollTop = convoRef.current.scrollHeight;
    }
  }, [conversationStep]);

  const conversations = [
    { from: "grunt", text: "Hey! You spent a while looking at the leather weekender bag. What was going through your mind?" },
    { from: "customer", text: "I loved it but couldn't tell how big it actually is. Will it fit as a carry-on?" },
    { from: "grunt", text: "That's super helpful - were you comparing to something you already own?" },
    { from: "customer", text: "Yeah my old duffel. I needed to know if this replaces it or if it's smaller" },
  ];

  const insights = [
    { icon: Lightbulb, text: "71% left because they couldn't visualize the actual size - photos didn't show scale", color: "text-amber-600 bg-amber-50" },
    { icon: TrendingUp, text: "Customers wanted comparison to common items: 'fits 3-day trip' or 'laptop + gym clothes'", color: "text-emerald-600 bg-emerald-50" },
    { icon: CheckCircle, text: "Add lifestyle sizing: 'Replaces your gym duffel. Fits under any airplane seat.'", color: "text-blue-600 bg-blue-50" },
  ];

  const mobilePhase = activePhase === 0 ? 0 : activePhase <= 2 ? 1 : 2;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-300 overflow-hidden">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
          </div>
          <span className="text-xs sm:text-sm font-medium text-white">Grunt Agentic Platform</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="hidden sm:inline">347 conversations active</span>
            <span className="sm:hidden">347 active</span>
          </span>
        </div>
      </div>
      
      <div className="p-4 sm:p-8">
        <div className="lg:hidden flex justify-center gap-2 mb-6">
          {[0, 1, 2].map((phase) => (
            <div
              key={phase}
              className={`w-3 h-3 rounded-full transition-colors ${mobilePhase === phase ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
        
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activePhase === 0 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
              <span>Data Sources</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <BrandLogoPill name="Shopify" Logo={SiShopify} bgColor="bg-green-50" delay={0} />
              <BrandLogoPill name="WooCommerce" Logo={SiWoo} bgColor="bg-purple-50" delay={0.1} />
              <BrandLogoPill name="HubSpot" Logo={SiHubspot} bgColor="bg-orange-50" delay={0.2} />
              <BrandLogoPill name="Salesforce" Logo={SiSalesforce} bgColor="bg-blue-50" delay={0.3} />
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 font-medium mb-2">Campaign Goals</p>
              <CampaignGoalTyping />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activePhase === 1 || activePhase === 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
              <span>Grunt Understands & Acts</span>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-blue-700">Digging deeper: Why browsers don't buy</span>
              </div>
              <div ref={convoRef} className="space-y-2 h-48 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {conversations.slice(0, conversationStep + 1).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-xs px-3 py-2 rounded-lg ${
                      msg.from === 'grunt' 
                        ? 'bg-blue-600 text-white ml-0 mr-6' 
                        : 'bg-white text-gray-700 ml-6 mr-0 border border-gray-200'
                    }`}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-blue-200">
                <p className="text-xs text-blue-600 flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Talking to 347 customers about this...
                </p>
              </div>
            </div>
            <div className="pt-3">
              <div className="flex flex-wrap gap-2">
                <OutboundChannelPill name="WhatsApp" icon={MessageCircle} color="bg-green-100 text-green-700" delay={0} />
                <OutboundChannelPill name="SMS" icon={MessageSquare} color="bg-blue-100 text-blue-700" delay={0.1} />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activePhase === 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
              <span>Campaign Results</span>
            </div>
            <div className="space-y-2">
              {insights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className={`text-xs px-3 py-3 rounded-xl flex items-start gap-2 ${insight.color}`}
                >
                  <insight.icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{insight.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden h-[400px] overflow-hidden">
          <AnimatePresence mode="wait">
            {mobilePhase === 0 && (
              <motion.div
                key="phase1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-[400px] overflow-y-auto scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">1</div>
                  <span>Data Sources</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <BrandLogoPill name="Shopify" Logo={SiShopify} bgColor="bg-green-50" delay={0} />
                  <BrandLogoPill name="WooCommerce" Logo={SiWoo} bgColor="bg-purple-50" delay={0.1} />
                  <BrandLogoPill name="HubSpot" Logo={SiHubspot} bgColor="bg-orange-50" delay={0.2} />
                  <BrandLogoPill name="Salesforce" Logo={SiSalesforce} bgColor="bg-blue-50" delay={0.3} />
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 font-medium mb-2">Campaign Goals</p>
                  <CampaignGoalTyping />
                </div>
              </motion.div>
            )}

            {mobilePhase === 1 && (
              <motion.div
                key="phase2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-[400px] overflow-y-auto scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">2</div>
                  <span>Grunt Understands & Acts</span>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium text-blue-700">Digging deeper: Why browsers don't buy</span>
                  </div>
                  <div className="space-y-2 h-[180px] overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {conversations.slice(0, conversationStep + 1).map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-xs px-3 py-2 rounded-lg ${
                          msg.from === 'grunt' 
                            ? 'bg-blue-600 text-white ml-0 mr-6' 
                            : 'bg-white text-gray-700 ml-6 mr-0 border border-gray-200'
                        }`}
                      >
                        {msg.text}
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <p className="text-xs text-blue-600 flex items-center gap-1">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      Talking to 347 customers...
                    </p>
                  </div>
                </div>
                <div className="pt-3">
                  <div className="flex flex-wrap gap-2">
                    <OutboundChannelPill name="WhatsApp" icon={MessageCircle} color="bg-green-100 text-green-700" delay={0} />
                    <OutboundChannelPill name="SMS" icon={MessageSquare} color="bg-blue-100 text-blue-700" delay={0.1} />
                  </div>
                </div>
              </motion.div>
            )}

            {mobilePhase === 2 && (
              <motion.div
                key="phase3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-[400px]"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">3</div>
                  <span>Campaign Results</span>
                </div>
                <div className="space-y-2">
                  {insights.map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 }}
                      className={`text-xs px-3 py-3 rounded-xl flex items-start gap-2 ${insight.color}`}
                    >
                      <insight.icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{insight.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SimpleFlowDiagram() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-2">
            <ShoppingCart className="w-8 h-8 text-gray-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">Your Data</p>
          <p className="text-xs text-gray-500">Shopify, WooCommerce, etc.</p>
        </div>
        
        <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-2 ring-2 ring-blue-400 ring-offset-2">
            <Sparkles className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">Grunt AI</p>
          <p className="text-xs text-gray-500">Understands why they stalled</p>
        </div>
        
        <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-2">
            <MessageCircle className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">Agentic Outreach</p>
          <p className="text-xs text-gray-500">WhatsApp, SMS, Email</p>
        </div>
        
        <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mb-2">
            <RefreshCw className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">Pipeline Flowing</p>
          <p className="text-xs text-gray-500">Customers re-engaged</p>
        </div>
      </div>
    </div>
  );
}

function ConversationExample() {
  const [step, setStep] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % 6);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [step]);

  const messages = [
    { from: "grunt", text: "It fits perfectly as a carry-on! Most customers use it for 3-4 day trips." },
    { from: "customer", name: "Sarah", text: "Oh nice, that's exactly what I need" },
    { from: "grunt", text: "Want me to send you a checkout link? I can apply 10% off for you" },
    { from: "customer", name: "Sarah", text: "Yeah that would be great" },
    { from: "grunt", text: "Done! What's the best shipping address?" },
    { from: "customer", name: "Sarah", text: "123 Main St, Brooklyn NY 11201" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-5 max-w-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <span className="text-sm font-medium text-gray-700">Sales Agent</span>
        <span className="flex items-center gap-1 text-xs text-green-600">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Live
        </span>
      </div>
      
      <div ref={chatRef} className="space-y-3 h-64 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {messages.slice(0, step + 1).map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {msg.from === 'grunt' ? (
              <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                <span className="text-xs font-medium text-green-600 mb-1 block">Grunt AI</span>
                <p className="text-sm text-gray-800">{msg.text}</p>
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl p-3 ml-6">
                <span className="text-xs text-gray-400 mb-1 block">{msg.name}</span>
                <p className="text-sm text-white">{msg.text}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="mt-5 pt-4 border-t border-gray-100">
        {step >= 5 ? (
          <span className="text-sm text-green-600 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Order completed - $189
          </span>
        ) : (
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-sm">Agent is closing sale...</span>
            <Send className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function SalesHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              See the full agentic loop
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Grunt connects to your data sources, understands why customers aren't taking action, and runs conversations at scale to re-engage them through WhatsApp, SMS, and more.
            </p>
          </section>

          <section className="mb-20">
            <AgenticFlowVisualization />
          </section>

          {/* Hidden for now
          <section className="mb-16">
            <SimpleFlowDiagram />
          </section>
          */}

          <section className="mb-20 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">It goes beyond insights. It closes the sale.</h2>
              <p className="text-gray-600 mb-6">
                Once Grunt understands what's blocking a customer, it doesn't just report back - it solves the problem right there in the conversation. Answers their question, sends a payment link, collects their shipping address, and closes the deal.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Answers product questions in real-time</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Sends checkout links with discounts</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Collects shipping info and completes orders</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Books meetings directly to your calendar</span>
                </li>
              </ul>
            </div>
            <ConversationExample />
          </section>

          <section className="mb-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="font-bold tracking-tight text-3xl mb-6">We built this because we needed it</h2>
            <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
              We had customers going quiet. Carts abandoned. Demos scheduled but never shown up for. We tried email sequences, we tried more follow-up calls. Nothing worked at scale.
            </p>
            <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
              So we built a system that could have real conversations with all of them - figure out what was blocking them, answer their questions, and bring them back. Not with spam. With actual helpful dialogue.
            </p>
            <p className="text-white font-medium">
              That's Grunt. An agentic platform for running customer conversations at scale.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-8 text-center">What changes when you use Grunt</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-6 h-6 text-gray-400" />
                  <h3 className="font-semibold text-gray-700">Before</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Customers go quiet and you don't know why</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Your team can only follow up with so many people</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Automated emails feel impersonal and get ignored</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Revenue slips away from stalled deals</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <h3 className="font-semibold text-gray-900">After</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Every stalled customer gets a personal conversation</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Grunt handles hundreds of chats while you focus on closes</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Real dialogue on WhatsApp/SMS feels human</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Pipeline flows again with re-engaged customers</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">See it in action</h2>
            <p className="text-gray-600 mb-8">Explore real scenarios where Grunt brings stalled customers back to life.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales/use-cases">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  See Use Cases
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  Back to Overview
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
