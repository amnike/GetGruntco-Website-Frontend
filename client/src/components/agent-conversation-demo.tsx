import { useState, useEffect } from "react";
import { Bot, User } from "lucide-react";

interface Message {
  type: "agent" | "customer";
  name?: string;
  text: string;
}

const conversationFlow: Message[] = [
  {
    type: "agent",
    text: "Hi Clara! Thanks for taking the time. What made you decide to try our product initially?"
  },
  {
    type: "customer",
    name: "Clara from OpenAI",
    text: "We were looking for a faster way to qualify leads. The manual process was taking too long."
  },
  {
    type: "agent",
    text: "Interesting — when you say 'too long', what does that look like for your team?"
  },
  {
    type: "customer",
    name: "Clara from OpenAI", 
    text: "Our SDRs were spending 3-4 hours daily just on initial outreach. We needed that time back."
  },
  {
    type: "agent",
    text: "That's significant. What would your team do with those extra hours if you got them back?"
  }
];

export function AgentConversationDemo() {
  const [visibleMessages, setVisibleMessages] = useState<number>(0);
  const [isTyping, setIsTyping] = useState(false);
  const [typingText, setTypingText] = useState("");
  const [currentTypingIndex, setCurrentTypingIndex] = useState(0);

  useEffect(() => {
    if (visibleMessages >= conversationFlow.length) {
      const resetTimer = setTimeout(() => {
        setVisibleMessages(0);
        setTypingText("");
        setCurrentTypingIndex(0);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }

    const currentMessage = conversationFlow[visibleMessages];
    
    setIsTyping(true);
    setTypingText("");
    setCurrentTypingIndex(0);

    const typeInterval = setInterval(() => {
      setCurrentTypingIndex(prev => {
        if (prev < currentMessage.text.length) {
          setTypingText(currentMessage.text.slice(0, prev + 1));
          return prev + 1;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setIsTyping(false);
            setVisibleMessages(v => v + 1);
          }, 800);
          return prev;
        }
      });
    }, 30);

    return () => clearInterval(typeInterval);
  }, [visibleMessages]);

  const currentTypingMessage = visibleMessages < conversationFlow.length ? conversationFlow[visibleMessages] : null;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-1 text-center">
          <span className="text-white text-sm font-medium">Grunt AI Agent</span>
          <span className="text-green-400 text-xs ml-2">● Live</span>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 p-4 space-y-4 bg-gray-50 overflow-hidden">
        {/* Completed messages */}
        {conversationFlow.slice(0, visibleMessages).map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.type === "agent" ? "" : "justify-end"}`}>
            {msg.type === "agent" && (
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[80%] ${msg.type === "agent" ? "bg-white" : "bg-blue-500 text-white"} rounded-2xl px-4 py-2 shadow-sm`}>
              {msg.type === "customer" && msg.name && (
                <p className="text-xs text-blue-100 mb-1">{msg.name}</p>
              )}
              <p className="text-sm">{msg.text}</p>
            </div>
            {msg.type === "customer" && (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}

        {/* Currently typing message */}
        {isTyping && currentTypingMessage && (
          <div className={`flex gap-3 ${currentTypingMessage.type === "agent" ? "" : "justify-end"}`}>
            {currentTypingMessage.type === "agent" && (
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[80%] ${currentTypingMessage.type === "agent" ? "bg-white" : "bg-blue-500 text-white"} rounded-2xl px-4 py-2 shadow-sm`}>
              {currentTypingMessage.type === "customer" && currentTypingMessage.name && (
                <p className="text-xs text-blue-100 mb-1">{currentTypingMessage.name}</p>
              )}
              <p className="text-sm">
                {typingText}
                <span className="inline-block w-0.5 h-4 bg-current ml-0.5 animate-pulse"></span>
              </p>
            </div>
            {currentTypingMessage.type === "customer" && (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 px-4 py-3 bg-white">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span>Agent conducting research interview...</span>
        </div>
      </div>
    </div>
  );
}
