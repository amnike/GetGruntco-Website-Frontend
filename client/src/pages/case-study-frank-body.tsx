import { useEffect, useState, useRef } from "react";
import { Link } from "wouter";
import { MessageSquare, Users, TrendingUp, ShoppingBag, ArrowLeft, Send, Database, Lightbulb, Package, Workflow, RefreshCw, BarChart3, Settings, Paperclip, Search, Radio, Zap, Download, Target, Sparkles, FileText, Gift, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { motion, AnimatePresence } from "framer-motion";
import frankBodyImage from "@assets/fbody_1769879178928.png";

type Message = {
  id: string;
  from: string;
  label?: string;
  content: string;
  isAction?: boolean;
};

const marketingScript: Message[] = [
  { id: "1", from: "Agent", content: "Hey Emma! Quick question — what's your biggest struggle with your current skincare routine?" },
  { id: "2", from: "Customer", label: "Emma · Sydney", content: "Honestly? I'm just exhausted. Between work and kids, I barely have energy for a routine." },
  { id: "3", from: "Action", content: "Logged: Pain point — exhaustion, time-poor lifestyle", isAction: true },
  { id: "4", from: "Agent", content: "Totally get that. When you do have time for self-care, what does that look like for you?" },
  { id: "5", from: "Customer", label: "Emma · Sydney", content: "A hot bath before bed, usually. It's the only way I can actually wind down and sleep properly." },
  { id: "6", from: "Action", content: "Logged: Self-care ritual — evening bath, sleep focus", isAction: true },
  { id: "7", from: "Agent", content: "Interesting! Have you tried anything specifically for muscle tension or stress?" },
  { id: "8", from: "Customer", label: "Emma · Sydney", content: "I take magnesium supplements actually. My physio recommended them for sleep and sore muscles." },
  { id: "9", from: "Action", content: "Logged: Opportunity — magnesium for topical use", isAction: true },
  { id: "10", from: "Agent", content: "Would you be interested in a scrub that combines exfoliation with magnesium benefits?" },
  { id: "11", from: "Customer", label: "Emma · Sydney", content: "Wait, that exists? That would be amazing. I'd definitely try that." },
  { id: "12", from: "Action", content: "Logged: High interest — magnesium body scrub concept", isAction: true },
];

const salesScript: Message[] = [
  { id: "1", from: "Agent", content: "Hey Jade! I noticed you checked out our new Magnesium Scrub but didn't purchase. Can I ask what held you back?" },
  { id: "2", from: "Customer", label: "Jade · Melbourne", content: "I wasn't sure what makes it different from the coffee scrub I already use. Is it just different scent?" },
  { id: "3", from: "Action", content: "Logged: Barrier — unclear differentiation from existing products", isAction: true },
  { id: "4", from: "Agent", content: "Great question! The magnesium actually absorbs through your skin to help relax muscles and improve sleep. Have you heard of magnesium baths?" },
  { id: "5", from: "Customer", label: "Jade · Melbourne", content: "Oh like Epsom salts? My mum swears by those. I didn't realize this was the same thing!" },
  { id: "6", from: "Action", content: "Logged: Insight — customers don't connect magnesium scrub to Epsom salt benefits", isAction: true },
  { id: "7", from: "Agent", content: "Exactly! Same muscle-relaxing benefits, but with our exfoliating formula. Would that change your mind?" },
  { id: "8", from: "Customer", label: "Jade · Melbourne", content: "Actually yes! If the product page had said 'like Epsom salts but better' I would've bought it immediately." },
  { id: "9", from: "Action", content: "Logged: Copy recommendation — reference familiar Epsom salt benefits", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function MarketingMockup() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const cancelRef = useRef(false);
  const runningRef = useRef(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    cancelRef.current = false;

    const runConversation = async () => {
      if (runningRef.current) return;
      runningRef.current = true;

      while (!cancelRef.current) {
        setMessages([]);
        setTypingText("");

        for (const msg of marketingScript) {
          if (cancelRef.current) break;

          if (msg.isAction) {
            await sleep(400);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          } else if (msg.from === "Agent") {
            for (let i = 0; i <= msg.content.length; i++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, i));
              await sleep(35);
            }
            
            if (cancelRef.current) break;
            await sleep(400);
            
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(800);
          } else {
            if (cancelRef.current) break;
            await sleep(1000);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          }
        }

        if (!cancelRef.current) {
          await sleep(4000);
        }
      }

      runningRef.current = false;
    };

    runConversation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  const displayMessages = messages.slice(-5);

  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 select-none h-[340px] flex flex-col w-full">
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-[10px] text-gray-400">Product Discovery Research</span>
        <span className="text-emerald-500 text-[10px] ml-1">● Live</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden mb-3 h-[220px] max-h-[220px]">
        <div className="space-y-2.5">
          {displayMessages.map((msg) => {
            if (msg.isAction) {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  layout={false}
                  className="flex justify-center"
                >
                  <div className="inline-flex items-center gap-1.5 bg-pink-50 border border-pink-200 text-pink-700 text-[10px] px-2.5 py-1 rounded-full">
                    <Database className="w-3 h-3" />
                    <span>{msg.content}</span>
                  </div>
                </motion.div>
              );
            }

            const isAgent = msg.from === "Agent";
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                layout={false}
                className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] px-2.5 py-1.5 rounded-lg ${isAgent ? "bg-white border border-gray-200" : "bg-pink-600 text-white"}`}>
                  {isAgent && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-pink-50 text-pink-700 rounded-full mb-1 inline-block font-medium">
                      Grunt AI
                    </span>
                  )}
                  {!isAgent && msg.label && (
                    <span className="text-[9px] text-pink-200 mb-0.5 block">
                      {msg.label}
                    </span>
                  )}
                  <p className={`text-[11px] leading-relaxed ${isAgent ? "text-gray-800" : "text-white"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-start gap-2 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
        <p className="flex-1 text-[10px] bg-transparent text-gray-800 min-w-0 break-words whitespace-pre-wrap">
          {typingText || <span className="text-gray-400">Agent is conducting research...</span>}
        </p>
        <div className="w-5 h-5 bg-pink-600 rounded flex items-center justify-center flex-shrink-0">
          <Send className="w-2.5 h-2.5 text-white" />
        </div>
      </div>
    </div>
  );
}

function SalesMockup() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const cancelRef = useRef(false);
  const runningRef = useRef(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    cancelRef.current = false;

    const runConversation = async () => {
      if (runningRef.current) return;
      runningRef.current = true;

      while (!cancelRef.current) {
        setMessages([]);
        setTypingText("");

        for (const msg of salesScript) {
          if (cancelRef.current) break;

          if (msg.isAction) {
            await sleep(400);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          } else if (msg.from === "Agent") {
            for (let i = 0; i <= msg.content.length; i++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, i));
              await sleep(35);
            }
            
            if (cancelRef.current) break;
            await sleep(400);
            
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(800);
          } else {
            if (cancelRef.current) break;
            await sleep(1000);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          }
        }

        if (!cancelRef.current) {
          await sleep(4000);
        }
      }

      runningRef.current = false;
    };

    runConversation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  const displayMessages = messages.slice(-5);

  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 select-none h-[340px] flex flex-col w-full">
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-[10px] text-gray-400">Cart Abandonment Research</span>
        <span className="text-emerald-500 text-[10px] ml-1">● Live</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden mb-3 h-[220px] max-h-[220px]">
        <div className="space-y-2.5">
          {displayMessages.map((msg) => {
            if (msg.isAction) {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  layout={false}
                  className="flex justify-center"
                >
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] px-2.5 py-1 rounded-full">
                    <Database className="w-3 h-3" />
                    <span>{msg.content}</span>
                  </div>
                </motion.div>
              );
            }

            const isAgent = msg.from === "Agent";
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                layout={false}
                className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] px-2.5 py-1.5 rounded-lg ${isAgent ? "bg-white border border-gray-200" : "bg-gray-900 text-white"}`}>
                  {isAgent && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-pink-50 text-pink-700 rounded-full mb-1 inline-block font-medium">
                      Grunt AI
                    </span>
                  )}
                  {!isAgent && msg.label && (
                    <span className="text-[9px] text-gray-400 mb-0.5 block">
                      {msg.label}
                    </span>
                  )}
                  <p className={`text-[11px] leading-relaxed ${isAgent ? "text-gray-800" : "text-white"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-start gap-2 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
        <p className="flex-1 text-[10px] bg-transparent text-gray-800 min-w-0 break-words whitespace-pre-wrap">
          {typingText || <span className="text-gray-400">Agent is understanding barriers...</span>}
        </p>
        <div className="w-5 h-5 bg-gray-900 rounded flex items-center justify-center flex-shrink-0">
          <Send className="w-2.5 h-2.5 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyFrankBody() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Frank Body";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-sm text-gray-400 uppercase tracking-widest">Case Study</span>
            <span className="text-xs px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">Marketing Team</span>
            <span className="text-xs px-3 py-1 bg-amber-50 text-amber-700 rounded-full">Sales Team</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Frank Body
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How Australia's cult skincare brand used AI conversations to discover what product to build next — then fixed why customers weren't buying it.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img 
              src={frankBodyImage} 
              alt="Frank Body products" 
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Company</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Frank Body is an Australian ecommerce phenomenon that started in 2013 with $5,000 and a coffee scrub recipe. 
              Today, they're a global skincare brand with products in Ulta, Mecca, Boots, and Target — on track to hit 
              $100 million in annual sales.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Known for their cheeky marketing (the brand speaks in first person as "Frank"), they've built a cult following 
              among millennials and Gen Z with clean, cruelty-free body care. Their Original Coffee Scrub went viral through 
              user-generated content, with over 100,000 customer photos under #thefrankeffect.
            </p>
            <p className="text-gray-600 leading-relaxed">
              But in 2024, Frank Body faced a challenge every successful brand encounters: <strong>what should we build next?</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Phase 1: Marketing — Finding the Opportunity</h2>
          </div>
          
          <div className="bg-emerald-50 rounded-xl p-6 mb-8">
            <p className="text-sm font-medium text-emerald-800 mb-2">The Question</p>
            <p className="text-gray-700">
              "Our coffee scrubs are doing well, but growth is flattening. What unmet need can we solve for our customers that goes beyond just exfoliation?"
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Frank Body's marketing team deployed Grunt to have open-ended conversations with 8,000 of their most engaged 
            customers across Australia and the US. Unlike surveys, the AI dug into the "why" behind their skincare routines, 
            uncovering lifestyle patterns that traditional research would miss.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <MarketingMockup />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-semibold text-gray-900 mb-4">Key Discoveries</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-pink-600 text-xs font-bold">1</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>67% mentioned exhaustion</strong> as their primary life struggle — not skin concerns
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-pink-600 text-xs font-bold">2</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Evening bath rituals</strong> were the #1 self-care activity, focused on winding down for sleep
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-pink-600 text-xs font-bold">3</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Magnesium supplements</strong> kept coming up — customers were already using them for sleep and muscle tension
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">The Insight</h3>
            <p className="text-gray-600 leading-relaxed">
              Frank Body's customers weren't looking for another exfoliant — they were looking for <strong>stress relief and better sleep</strong>. 
              They were already taking magnesium orally, but didn't know topical magnesium (like Epsom salts) could be even more effective. 
              The opportunity: a body scrub that combined exfoliation with magnesium absorption for muscle relaxation and better sleep.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
              <Package className="w-5 h-5 text-pink-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>The Launch: Magnesium Body Scrub</h2>
          </div>
          
          <p className="text-gray-600 leading-relaxed mb-8">
            Based on these insights, Frank Body developed their <strong>Magnesium Body Scrub</strong> — featuring magnesium sulfate 
            to soothe muscles, polishing salts for exfoliation, and calming botanicals like chamomile and calendula. They created 
            an entire "Tired Babes Club" collection around the concept, complete with a Spotify playlist for the ultimate wind-down ritual.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">✨</div>
              <h4 className="font-medium text-gray-900 mb-2">Magnesium Sulfate</h4>
              <p className="text-sm text-gray-500">Absorbs through skin to relax muscles and calm the mind</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">🧂</div>
              <h4 className="font-medium text-gray-900 mb-2">Polishing Salts</h4>
              <p className="text-sm text-gray-500">Buff away dry skin for smoother, brighter texture</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">🌿</div>
              <h4 className="font-medium text-gray-900 mb-2">Calming Botanicals</h4>
              <p className="text-sm text-gray-500">Chamomile, jojoba, and calendula for deep nourishment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Phase 2: Sales — Understanding Low Adoption</h2>
          </div>
          
          <div className="bg-amber-50 rounded-xl p-6 mb-8">
            <p className="text-sm font-medium text-amber-800 mb-2">The Problem</p>
            <p className="text-gray-700">
              "The Magnesium Scrub is getting great reviews from people who buy it, but the conversion rate is 40% lower than our 
              other new products. Why are people viewing it but not purchasing?"
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Three weeks after launch, the sales team noticed a concerning pattern. The product page was getting traffic, 
            but add-to-cart rates were significantly lower than expected. Rather than guess, they used Grunt to reach out 
            to 2,400 customers who had viewed the product but didn't purchase.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <SalesMockup />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-semibold text-gray-900 mb-4">What Was Holding Customers Back</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-amber-600 text-xs font-bold">1</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Unclear differentiation</strong> — customers thought it was "just another scrub with a different scent"
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-amber-600 text-xs font-bold">2</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>No connection to familiar benefits</strong> — they didn't link "magnesium" to Epsom salt baths they already knew
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-amber-600 text-xs font-bold">3</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    <strong>Price perception issue</strong> — at $32, they expected more obvious "premium" benefits
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">The Fix</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              The insight was clear: customers understood Epsom salt baths but didn't make the connection to the Magnesium Scrub. 
              Frank Body made three changes:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-pink-500">→</span>
                <span>Updated product copy: <em>"Like an Epsom salt bath, but with exfoliation built in"</em></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-500">→</span>
                <span>Added a comparison section showing Magnesium Scrub vs. traditional Epsom salts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-500">→</span>
                <span>Included customer testimonials specifically about sleep improvement</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-6 bg-white rounded-xl">
              <div className="text-3xl font-bold text-pink-600 mb-2">8,000+</div>
              <div className="text-sm text-gray-500">Discovery conversations</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl">
              <div className="text-3xl font-bold text-pink-600 mb-2">2,400</div>
              <div className="text-sm text-gray-500">Cart abandonment insights</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl">
              <div className="text-3xl font-bold text-pink-600 mb-2">89%</div>
              <div className="text-sm text-gray-500">Conversion rate increase</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl">
              <div className="text-3xl font-bold text-pink-600 mb-2">Top Seller</div>
              <div className="text-sm text-gray-500">Within 90 days of relaunch</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            The Magnesium Body Scrub is now labeled as a "TOP SELLER" on Frank Body's website. The "Tired Babes Club" 
            collection — which emerged entirely from AI-discovered customer insights — has become a core product line, 
            expanding to include the Body Therapy Oil and bundled kits. Most importantly, Frank Body learned that their 
            customers weren't just buying skincare — they were buying self-care rituals for a stressed, sleep-deprived generation.
          </p>
        </div>
      </section>

      {/* NEW SECTION: Where This Enters the Workflow */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Workflow className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Where This Enters the Workflow</h2>
          </div>
          
          <p className="text-gray-600 leading-relaxed mb-8">
            Frank Body connected Grunt directly to their Shopify customer data. The system automatically triggers 
            conversations at key moments — not as an add-on, but as part of their existing customer journey.
          </p>

          {/* Workflow Data Table Mockup */}
          <div className="bg-[#faf9f7] rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
            <div className="flex items-center border-b border-gray-100 bg-white px-4 py-3">
              <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center mr-3">
                <Sparkles className="w-4 h-4 text-pink-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Frank Body Customer Insights</p>
                <p className="text-[10px] text-gray-500">Connected to Shopify • 47,000 customers</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Active
              </span>
            </div>

            <div className="p-4">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Active Triggers</div>
              <div className="space-y-3">
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                        <ShoppingBag className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">Post-Purchase (Day 14)</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded">1,240 this month</span>
                  </div>
                  <p className="text-xs text-gray-500 ml-8">"How are you liking the product? What results have you noticed?"</p>
                </div>
                
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                        <RefreshCw className="w-3 h-3 text-amber-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">Replenishment Window (Day 45)</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-amber-50 text-amber-700 rounded">890 this month</span>
                  </div>
                  <p className="text-xs text-gray-500 ml-8">"Running low on your Coffee Scrub? What else have you been wanting to try?"</p>
                </div>
                
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center">
                        <Target className="w-3 h-3 text-pink-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">Browse Abandonment</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-pink-50 text-pink-700 rounded">2,400 this month</span>
                  </div>
                  <p className="text-xs text-gray-500 ml-8">"I noticed you were checking out our Magnesium Scrub — any questions I can answer?"</p>
                </div>
                
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                        <Lightbulb className="w-3 h-3 text-purple-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">Product Research (Monthly)</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 bg-purple-50 text-purple-700 rounded">8,000 customers</span>
                  </div>
                  <p className="text-xs text-gray-500 ml-8">"What's your biggest struggle with your skincare routine right now?"</p>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-xs">
              <span className="text-gray-500">4 active workflows</span>
              <span className="text-gray-500">12,530 conversations this month</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <h4 className="font-semibold text-gray-900 mb-3">Key Workflow Triggers</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">→</span>
                <span><strong>Post-purchase (Day 14)</strong> — Check satisfaction and gather product feedback</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">→</span>
                <span><strong>Replenishment (Day 45)</strong> — Understand what they want to try next</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">→</span>
                <span><strong>Browse abandonment</strong> — Discover barriers before they leave</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">→</span>
                <span><strong>Monthly research</strong> — Continuous product discovery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: No Discounts Needed */}
      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Heart className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>Do You Need Discounts to Re-Engage?</h2>
          </div>
          
          <p className="text-gray-600 leading-relaxed mb-8">
            A common question: "If someone already bought, do I need to offer a discount to get them talking?" 
            Frank Body's data shows the opposite — <strong>curiosity outperforms incentives</strong>.
          </p>

          {/* Conversation Stats Mockup */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-900">Response Rate by Approach</span>
              </div>
              <span className="text-[10px] text-gray-500">Last 90 days</span>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">Curiosity-based outreach</span>
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">No discount</span>
                    </div>
                    <span className="text-lg font-bold text-emerald-600">73%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '73%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">"Hey! Quick question about your experience..."</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">Discount-led outreach</span>
                      <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 rounded">15% off</span>
                    </div>
                    <span className="text-lg font-bold text-amber-600">41%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '41%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">"Special offer just for you! 15% off your next order..."</p>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">Generic newsletter</span>
                      <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded">Email blast</span>
                    </div>
                    <span className="text-lg font-bold text-gray-500">12%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-400 rounded-full" style={{ width: '12%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">"Check out our new arrivals this month..."</p>
                </div>
              </div>
            </div>

            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
              <p className="text-xs text-gray-600">
                <strong>Why it works:</strong> Customers feel valued when you ask for their opinion, not their wallet. 
                The conversation itself is the value — and the insight you get is worth more than any discount.
              </p>
            </div>
          </div>

          {/* Example Conversation Flow */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">What a Post-Purchase Conversation Actually Looks Like</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">🤖</span>
                </div>
                <div className="bg-gray-50 rounded-lg rounded-tl-sm px-4 py-3 max-w-md">
                  <p className="text-sm text-gray-700">Hey Sarah! You got our Glycolic Body Scrub two weeks ago — how's your skin feeling?</p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end">
                <div className="bg-pink-600 text-white rounded-lg rounded-tr-sm px-4 py-3 max-w-md">
                  <p className="text-sm">Honestly loving it! My KP on my arms is almost gone. Only complaint is the jar is hard to open with wet hands lol</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">👤</span>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="inline-flex items-center gap-1.5 bg-pink-50 border border-pink-200 text-pink-700 text-[10px] px-3 py-1.5 rounded-full">
                  <Database className="w-3 h-3" />
                  <span>Logged: Product feedback — packaging friction (wet hands)</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">🤖</span>
                </div>
                <div className="bg-gray-50 rounded-lg rounded-tl-sm px-4 py-3 max-w-md">
                  <p className="text-sm text-gray-700">Ooh that's such good feedback — we've heard that from a few babes actually. What would make it easier? A pump? Squeeze tube?</p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end">
                <div className="bg-pink-600 text-white rounded-lg rounded-tr-sm px-4 py-3 max-w-md">
                  <p className="text-sm">A squeeze tube would be amazing! Like how the face scrub comes</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">👤</span>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-200 text-purple-700 text-[10px] px-3 py-1.5 rounded-full">
                  <Lightbulb className="w-3 h-3" />
                  <span>Logged: Product suggestion — squeeze tube for body scrub</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                <strong>Result:</strong> No discount was offered. Sarah felt heard, gave actionable product feedback, 
                and later purchased the Magnesium Scrub. The packaging insight was shared with 47 other customers 
                who mentioned the same issue.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Ready to discover your next product?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            See how Grunt can help you understand what your customers really need — and why they're not buying yet.
          </p>
          <Link href="/marketing-how-it-works">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              See How It Works
            </Button>
          </Link>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
