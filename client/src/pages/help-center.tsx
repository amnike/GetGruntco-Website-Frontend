import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import {
  Search, Zap, Brain, Smartphone, MessageCircle, TrendingUp,
  Palette, ChevronRight, BookOpen, ArrowRight, Bot, ShoppingBag
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const ARTICLES_PER_PAGE = 10;

type ArticleContent = {
  type: "text";
  body: string;
} | {
  type: "steps";
  intro?: string;
  steps: { title: string; detail: string }[];
  note?: string;
} | {
  type: "list";
  intro?: string;
  items: string[];
  note?: string;
} | {
  type: "tips";
  intro?: string;
  tips: { label: string; body: string }[];
};

interface Article {
  id: string;
  title: string;
  subtitle: string;
  readTime: string;
  content: ArticleContent[];
}

interface HelpCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Zap;
  color: string;
  bgColor: string;
  borderColor: string;
  articles: Article[];
}

const helpCategories: HelpCategory[] = [
  {
    id: "start-new-business",
    title: "Start New Business",
    subtitle: "The complete AI business builder — from idea to launch.",
    icon: Zap,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    articles: [
      {
        id: "snb-1",
        title: "What does Start New Business do?",
        subtitle: "One prompt. Full business — logo, website, growth plan.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Start New Business is Grunt's complete AI business builder. You describe your idea in plain language, and Grunt builds your entire business foundation: brand name suggestions, a logo, a website, and a go-to-market growth plan."
          },
          {
            type: "list",
            intro: "What you get from a single prompt:",
            items: [
              "Business name options and brand positioning",
              "A professional logo in your brand colours",
              "A live website ready to accept customers",
              "A growth plan with specific channels and tactics",
              "Social media profile setup guidance"
            ]
          },
          {
            type: "text",
            body: "No agency, no freelancer, no waiting. Your business is ready to launch in under 90 minutes."
          }
        ]
      },
      {
        id: "snb-2",
        title: "How do I describe my business idea?",
        subtitle: "Tips for writing a prompt that gets the best results.",
        readTime: "2 min",
        content: [
          {
            type: "tips",
            intro: "Grunt works best when you give it context. Try to include:",
            tips: [
              { label: "What you're selling", body: "Products, services, digital goods — be specific. 'Handmade candles' beats 'a shop'." },
              { label: "Who your customer is", body: "Age, lifestyle, problem they have. 'Busy mums who want natural home products.'" },
              { label: "Your city or country", body: "This helps Grunt tailor the branding and language to your market." },
              { label: "Your budget range", body: "Optional but helpful. Grunt will recommend channels that match what you can spend." }
            ]
          },
          {
            type: "text",
            body: "Example prompt: 'I want to sell handmade beeswax candles to eco-conscious customers in Dubai. My budget is around AED 2,000 to start.'"
          }
        ]
      },
      {
        id: "snb-3",
        title: "How long does it take to launch?",
        subtitle: "From first prompt to live business.",
        readTime: "1 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Describe your idea", detail: "Type your business idea in plain language. Takes about 2 minutes." },
              { title: "Grunt builds your brand", detail: "Logo, name, colour palette — generated in under 5 minutes." },
              { title: "Review and choose", detail: "Pick the version you like. Edit anything you want to change." },
              { title: "Your website goes live", detail: "Grunt publishes your site. Customers can find you the same day." },
              { title: "Follow your growth plan", detail: "Grunt gives you a week-by-week plan to get your first customers." }
            ],
            note: "Most businesses are live and taking orders within 90 minutes of starting."
          }
        ]
      },
      {
        id: "snb-4",
        title: "Can I update my logo or website later?",
        subtitle: "Yes — everything can be changed at any time.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Everything Grunt builds is yours to edit. You can regenerate your logo with a different style, update your website copy, change colours, or add new pages — all from inside your Grunt dashboard."
          },
          {
            type: "list",
            intro: "What you can change anytime:",
            items: [
              "Logo style, colours, and icon",
              "Website copy and layout",
              "Business name and tagline",
              "Contact details and social links",
              "Your growth plan focus areas"
            ]
          }
        ]
      },
      {
        id: "snb-5",
        title: "Does my website come with a domain?",
        subtitle: "Yes. You can also connect your own domain.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Every Grunt website comes with a free subdomain (yourbrand.grunt.site) so you're live immediately. If you already own a domain, or want to buy one, you can connect it from your dashboard in a few clicks."
          },
          {
            type: "list",
            intro: "Domain options:",
            items: [
              "Free Grunt subdomain — included with all plans",
              "Connect your own domain — supported on all paid plans",
              "Buy a new domain — Grunt can guide you through purchasing one"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "build-an-app",
    title: "Build An App",
    subtitle: "Go from idea to App Store in minutes — no code needed.",
    icon: Smartphone,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    articles: [
      {
        id: "app-1",
        title: "What can I build with Build An App?",
        subtitle: "A fully branded mobile app — with your logo, colours, and content.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Build An App lets you create a real, branded mobile app for your business without writing a single line of code. Tell Grunt what you need — a loyalty app, an ordering app, a booking app — and it builds it for you."
          },
          {
            type: "list",
            intro: "Popular app types Grunt builds:",
            items: [
              "Loyalty and rewards apps (points, stamps, gifts)",
              "Mobile ordering apps (restaurants, cafes, food businesses)",
              "Booking and appointment apps (salons, clinics, coaches)",
              "Customer membership apps (gyms, clubs, subscription brands)",
              "Product catalogue apps (retailers, wholesalers)"
            ]
          },
          {
            type: "text",
            body: "Your app is published on both the Apple App Store and Google Play Store."
          }
        ]
      },
      {
        id: "app-2",
        title: "How much does it cost to build an app?",
        subtitle: "Less than $99/month. No developer needed.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Traditional mobile app development costs $10,000–$80,000 and takes months. Grunt builds your app for $99/month — and it's live within 90 minutes."
          },
          {
            type: "tips",
            tips: [
              { label: "Traditional developer", body: "$10,000–$80,000 upfront + months of waiting." },
              { label: "No-code tools", body: "$50–$200/month, but you still have to build it yourself." },
              { label: "Grunt Build An App", body: "$99/month. Built for you. Live today." }
            ]
          }
        ]
      },
      {
        id: "app-3",
        title: "What features can my app have?",
        subtitle: "Loyalty points, push notifications, ordering, and more.",
        readTime: "2 min",
        content: [
          {
            type: "list",
            intro: "Features you can include in your app:",
            items: [
              "Loyalty points and rewards system",
              "Digital stamp cards",
              "Preloaded wallet / gift card balance",
              "Push notifications (send promotions directly to customers)",
              "Mobile ordering and payment",
              "Booking and scheduling",
              "Product catalogue with photos and prices",
              "Customer profiles and purchase history"
            ]
          },
          {
            type: "text",
            body: "Tell Grunt which features you need when you describe your app. You can always add more features later."
          }
        ]
      },
      {
        id: "app-4",
        title: "How do I get my app on the App Store?",
        subtitle: "Grunt handles the submission. You just approve.",
        readTime: "2 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Describe your app", detail: "Tell Grunt your business type and which features you need." },
              { title: "Grunt builds the app", detail: "Your branded app is created — screens, icons, colours, content." },
              { title: "Review and approve", detail: "You see the app before it goes live. Request any changes." },
              { title: "Grunt submits to the App Stores", detail: "We handle the Apple App Store and Google Play submission." },
              { title: "Your customers download it", detail: "Share the link and your customers can install it on their phones." }
            ],
            note: "Apple App Store review typically takes 1–3 days. Google Play is usually 24 hours."
          }
        ]
      },
      {
        id: "app-5",
        title: "Can I update my app after launch?",
        subtitle: "Yes — push updates without resubmitting to the store.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Most content updates (text, images, promotions, loyalty rules) can be made from your dashboard without resubmitting to the App Store. For larger feature additions, Grunt handles the resubmission for you."
          }
        ]
      }
    ]
  },
  {
    id: "market-research",
    title: "Market Research",
    subtitle: "Find money-making ideas before anyone else does.",
    icon: TrendingUp,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    articles: [
      {
        id: "mr-1",
        title: "What does Market Research do?",
        subtitle: "Real demand data, real margins, real product ideas.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Grunt's Market Research tool finds trending products and business ideas with real demand and real profit margins — before the market gets saturated. It's not guesswork. It pulls data from what people are actually searching for, buying, and willing to pay."
          },
          {
            type: "list",
            intro: "What you get:",
            items: [
              "Trending product ideas ranked by demand score",
              "Estimated profit margins for each opportunity",
              "Competitor landscape — how crowded the market is",
              "Target customer profile for each idea",
              "Recommended sales channels (Instagram, TikTok, physical, etc.)"
            ]
          }
        ]
      },
      {
        id: "mr-2",
        title: "How do I find a winning product idea?",
        subtitle: "Tell Grunt your constraints and it does the research.",
        readTime: "2 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Enter your criteria", detail: "Budget range, your country or city, interests, any industries you want to explore or avoid." },
              { title: "Grunt searches the market", detail: "It analyses search trends, social media demand, supplier pricing, and competitor activity." },
              { title: "Get your shortlist", detail: "Grunt returns 5–10 ranked opportunities with demand scores and margin estimates." },
              { title: "Go deeper on any idea", detail: "Click any idea to get a full breakdown — supplier recommendations, pricing strategy, customer acquisition ideas." }
            ]
          }
        ]
      },
      {
        id: "mr-3",
        title: "Where does Grunt get its market data?",
        subtitle: "Real sources, updated regularly.",
        readTime: "2 min",
        content: [
          {
            type: "list",
            intro: "Grunt's market intelligence pulls from:",
            items: [
              "Search engine trend data (what people are actively looking for)",
              "Social media engagement signals (TikTok, Instagram, YouTube)",
              "E-commerce sales data (what's actually converting)",
              "Supplier and wholesale pricing databases",
              "Competitor product catalogues and pricing"
            ]
          },
          {
            type: "text",
            body: "Data is refreshed regularly so you're seeing current opportunities, not last year's trends."
          }
        ]
      },
      {
        id: "mr-4",
        title: "Can I validate my own idea?",
        subtitle: "Yes — paste your idea and Grunt stress-tests it.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Already have an idea in mind? Enter it into Market Research and Grunt will tell you whether the market is growing or shrinking, what the realistic margins are, who your competitors are, and whether now is a good time to enter."
          },
          {
            type: "text",
            body: "It's like having a business analyst on call — without the consulting fee."
          }
        ]
      }
    ]
  },
  {
    id: "logo-website",
    title: "Get Logo Or Website",
    subtitle: "Generate your brand, logo, and website in seconds.",
    icon: Palette,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    articles: [
      {
        id: "lw-1",
        title: "What do I get with Logo Or Website?",
        subtitle: "A complete brand identity — not a template.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Grunt creates a professional logo and website that match your brand — not a generic template with your name swapped in. Every design is generated fresh based on your business type, style preferences, and target audience."
          },
          {
            type: "list",
            intro: "What's included:",
            items: [
              "Logo in multiple formats (PNG, SVG, high-res)",
              "Full colour palette with primary and secondary colours",
              "Typography recommendations",
              "A live website with your brand applied",
              "Social media profile graphics (optional)"
            ]
          }
        ]
      },
      {
        id: "lw-2",
        title: "How do I describe the style I want?",
        subtitle: "Plain language is fine. No design knowledge needed.",
        readTime: "2 min",
        content: [
          {
            type: "tips",
            intro: "Useful things to tell Grunt:",
            tips: [
              { label: "The feeling you want", body: "'Luxury and minimal', 'fun and colourful', 'professional and trustworthy'." },
              { label: "Industries you like the look of", body: "'Something like Apple but warmer' or 'earthy like a wellness brand'." },
              { label: "Colours you like or want to avoid", body: "'I love dark green', 'no pink please'." },
              { label: "Your business type", body: "A cafe logo should feel different from a tech company logo." }
            ]
          },
          {
            type: "text",
            body: "Grunt will generate 3–5 variations. Pick your favourite and request any tweaks."
          }
        ]
      },
      {
        id: "lw-3",
        title: "Is my website actually live?",
        subtitle: "Yes — real URL, real hosting, accessible from anywhere.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Your Grunt website is published to a real URL as soon as it's created. Customers can visit it, share it, and contact you through it. It's not a preview or a mockup — it's a live website."
          },
          {
            type: "list",
            intro: "Technical details:",
            items: [
              "Hosted on fast, global infrastructure",
              "Mobile-responsive by default",
              "Includes contact form, social links, and product/service sections",
              "Free SSL (the padlock in the browser — customers need this to trust your site)",
              "Connect your own domain name"
            ]
          }
        ]
      },
      {
        id: "lw-4",
        title: "How is this different from Wix or Squarespace?",
        subtitle: "You describe. Grunt builds. No drag-and-drop required.",
        readTime: "2 min",
        content: [
          {
            type: "tips",
            tips: [
              { label: "Wix / Squarespace", body: "You pick a template, then spend hours dragging and dropping elements into place. You still have to write all your own copy and source your own images." },
              { label: "Grunt", body: "You describe your business in plain language. Grunt writes the copy, creates the images, applies your brand, and publishes the site. You're done before you even open a Wix account." }
            ]
          },
          {
            type: "text",
            body: "Grunt is also significantly cheaper. No monthly website builder fees — your site is included in your Grunt plan."
          }
        ]
      }
    ]
  },
  {
    id: "sales-assistant",
    title: "24/7 Sales Assistant",
    subtitle: "AI that talks to visitors and closes sales while you sleep.",
    icon: Bot,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    articles: [
      {
        id: "sa-1",
        title: "What is the 24/7 Sales Assistant?",
        subtitle: "An AI agent that talks to your website visitors in real time.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "The 24/7 Sales Assistant is an AI agent that lives on your website and talks to visitors like a knowledgeable salesperson — answering questions, handling objections, and guiding people towards buying. It never sleeps, never calls in sick, and never forgets your product details."
          },
          {
            type: "list",
            intro: "What it does:",
            items: [
              "Answers product and pricing questions instantly",
              "Handles common objections ('Is it worth it?', 'How does shipping work?')",
              "Qualifies leads and books calls or demos",
              "Recommends the right product for each visitor",
              "Follows up with visitors who didn't buy"
            ]
          }
        ]
      },
      {
        id: "sa-2",
        title: "How does the assistant learn about my business?",
        subtitle: "You train it with your own content — no technical setup.",
        readTime: "2 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Connect your website", detail: "Grunt reads your existing site content — products, services, FAQs, pricing." },
              { title: "Add your details", detail: "Tell Grunt anything it should know: your policies, your team, your USPs." },
              { title: "Set the personality", detail: "Choose how the assistant should sound — formal, friendly, direct." },
              { title: "Go live", detail: "The assistant appears on your site. Visitors can chat immediately." }
            ],
            note: "No code to install. Add a single line to your website or let Grunt handle it if you built your site with Grunt."
          }
        ]
      },
      {
        id: "sa-3",
        title: "Will it actually increase my sales?",
        subtitle: "Yes — here's why assistants outperform contact forms.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Contact forms have a terrible conversion rate because they make the visitor wait. The Sales Assistant responds in seconds — while the visitor is still in buying mode."
          },
          {
            type: "tips",
            tips: [
              { label: "Without the assistant", body: "Visitor has a question → fills in contact form → waits 24 hours → forgets they were interested → buys from a competitor." },
              { label: "With the assistant", body: "Visitor has a question → gets an instant, accurate answer → objection handled → books a call or makes a purchase." }
            ]
          },
          {
            type: "text",
            body: "Businesses using the 24/7 Sales Assistant typically see 20–40% more leads captured from the same amount of traffic."
          }
        ]
      },
      {
        id: "sa-4",
        title: "What happens when a visitor is ready to buy?",
        subtitle: "The assistant hands off smoothly — to a call, a form, or a checkout.",
        readTime: "1 min",
        content: [
          {
            type: "list",
            intro: "When a visitor signals buying intent, the assistant can:",
            items: [
              "Book a call or demo directly in the chat",
              "Collect their contact details for your CRM",
              "Send them directly to a checkout or product page",
              "Escalate to a human team member if you choose",
              "Send a WhatsApp follow-up (if you have WhatsApp Sales enabled)"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "whatsapp-sales",
    title: "WhatsApp Sales Assistant",
    subtitle: "Close deals and follow up on WhatsApp — automatically.",
    icon: MessageCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    articles: [
      {
        id: "wa-1",
        title: "What is the WhatsApp Sales Assistant?",
        subtitle: "An AI agent that manages your WhatsApp — so you don't have to.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "The WhatsApp Sales Assistant is an AI agent connected to your WhatsApp Business number. It replies to incoming messages, follows up with leads who went quiet, sends promotions, and books appointments — all automatically."
          },
          {
            type: "list",
            intro: "What it handles:",
            items: [
              "Replies to new customer enquiries within seconds",
              "Follows up with people who haven't responded in 24–48 hours",
              "Sends product recommendations based on what the customer asked about",
              "Books appointments or calls directly in the chat",
              "Sends broadcast messages to your customer list (promotions, reminders, launches)"
            ]
          }
        ]
      },
      {
        id: "wa-2",
        title: "Does it work with my existing WhatsApp number?",
        subtitle: "Yes — connect your current WhatsApp Business number.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "If you already have a WhatsApp Business number, Grunt connects to it through the official WhatsApp Business API. You keep the same number your customers already know."
          },
          {
            type: "text",
            body: "If you don't have a WhatsApp Business number yet, Grunt can help you set one up. The process takes about 30 minutes."
          }
        ]
      },
      {
        id: "wa-3",
        title: "Will my customers know they're talking to an AI?",
        subtitle: "Only if you want them to. You control the persona.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "You choose how the assistant introduces itself. Many businesses name their assistant (e.g. 'Hi, I'm Sara from [Your Brand]') and customers interact with it exactly as they would a real team member. The assistant's tone, language, and personality are all set by you."
          },
          {
            type: "text",
            body: "If a conversation gets complex, you can have the assistant flag it for a human to take over."
          }
        ]
      },
      {
        id: "wa-4",
        title: "How do I send promotions to my customer list?",
        subtitle: "Schedule a broadcast message in a few clicks.",
        readTime: "2 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Go to Broadcasts in your dashboard", detail: "This is where you manage outbound messages." },
              { title: "Write your message", detail: "Or have Grunt write it for you — describe the promotion and it'll draft the copy." },
              { title: "Choose your audience", detail: "All customers, a specific segment, or a custom list you upload." },
              { title: "Schedule or send now", detail: "Pick a time or send immediately." }
            ],
            note: "WhatsApp has strict rules about promotional messages to prevent spam. Grunt ensures all messages comply with WhatsApp's policies automatically."
          }
        ]
      },
      {
        id: "wa-5",
        title: "What languages does the WhatsApp assistant support?",
        subtitle: "Arabic, English, and more.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "The WhatsApp Sales Assistant supports multiple languages including Arabic and English. It will automatically respond in the language the customer writes in — so if a customer sends Arabic, it replies in Arabic."
          },
          {
            type: "list",
            intro: "Supported languages include:",
            items: [
              "Arabic (Modern Standard and Gulf dialect)",
              "English",
              "French",
              "Spanish",
              "More languages added regularly"
            ]
          }
        ]
      }
    ]
  }
];

function ArticleView({ article, onBack }: { article: Article; onBack: () => void }) {
  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors">
        ← Back to Help Center
      </button>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{article.title}</h1>
      <p className="text-gray-500 mb-8">{article.subtitle} · {article.readTime} read</p>
      <div className="space-y-6 text-gray-700 text-[15px] leading-relaxed">
        {article.content.map((block, i) => {
          if (block.type === "text") {
            return <p key={i}>{block.body}</p>;
          }
          if (block.type === "list") {
            return (
              <div key={i}>
                {block.intro && <p className="mb-3">{block.intro}</p>}
                <ul className="space-y-2">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                {block.note && <p className="mt-3 text-sm text-gray-500 italic">{block.note}</p>}
              </div>
            );
          }
          if (block.type === "steps") {
            return (
              <div key={i}>
                {block.intro && <p className="mb-4">{block.intro}</p>}
                <ol className="space-y-4">
                  {block.steps.map((step, j) => (
                    <li key={j} className="flex gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center mt-0.5">{j + 1}</span>
                      <div>
                        <p className="font-semibold text-gray-900">{step.title}</p>
                        <p className="text-gray-600 mt-0.5">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {block.note && <p className="mt-4 text-sm text-gray-500 italic">{block.note}</p>}
              </div>
            );
          }
          if (block.type === "tips") {
            return (
              <div key={i}>
                {block.intro && <p className="mb-4">{block.intro}</p>}
                <div className="space-y-4">
                  {block.tips.map((tip, j) => (
                    <div key={j} className="bg-gray-50 rounded-lg p-4">
                      <p className="font-semibold text-gray-900 mb-1">{tip.label}</p>
                      <p className="text-gray-600">{tip.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
      <div className="mt-12 pt-8 border-t border-gray-100">
        <p className="text-sm text-gray-500 mb-4">Was this helpful?</p>
        <div className="flex gap-3">
          <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">👍 Yes</button>
          <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">👎 No</button>
        </div>
      </div>
    </div>
  );
}

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const allArticles = helpCategories.flatMap(cat =>
    cat.articles.map(a => ({ ...a, categoryTitle: cat.title, categoryId: cat.id }))
  );

  const filtered = searchQuery.trim()
    ? allArticles.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const totalPages = Math.ceil(filtered.length / ARTICLES_PER_PAGE);
  const paginatedResults = filtered.slice((currentPage - 1) * ARTICLES_PER_PAGE, currentPage * ARTICLES_PER_PAGE);

  function handleSelectArticle(article: Article) {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBack() {
    if (selectedArticle) { setSelectedArticle(null); return; }
    setSelectedCategory(null);
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-20">
        {/* Header */}
        <div className="bg-gray-950 text-white py-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Help Center</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">How can we help?</h1>
            <p className="text-gray-400 text-lg mb-8">Search for answers or browse by topic below.</p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search help articles..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); setSelectedCategory(null); setSelectedArticle(null); }}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-400 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          {/* Search Results */}
          {searchQuery.trim() && !selectedArticle && (
            <div>
              <p className="text-sm text-gray-500 mb-6">{filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{searchQuery}"</p>
              {filtered.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-gray-500 mb-4">No articles found for that search.</p>
                  <a href="https://app.getgrunt.co/" className="text-blue-600 font-medium hover:underline">Chat with us →</a>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-gray-100">
                    {paginatedResults.map(article => (
                      <button key={article.id} onClick={() => handleSelectArticle(article)} className="w-full text-left py-4 hover:bg-gray-50 px-3 rounded-lg transition-colors group">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-gray-400 mb-1">{article.categoryTitle}</p>
                            <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{article.title}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{article.subtitle}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 flex-shrink-0 mt-1 transition-colors" />
                        </div>
                      </button>
                    ))}
                  </div>
                  {totalPages > 1 && (
                    <div className="flex justify-center gap-2 mt-8">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => setCurrentPage(p)} className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${currentPage === p ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}>{p}</button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Article View */}
          {selectedArticle && !searchQuery.trim() && (
            <ArticleView article={selectedArticle} onBack={handleBack} />
          )}

          {/* Search Article View */}
          {selectedArticle && searchQuery.trim() && (
            <ArticleView article={selectedArticle} onBack={() => setSelectedArticle(null)} />
          )}

          {/* Category Article List */}
          {selectedCategory && !selectedArticle && !searchQuery.trim() && (
            <div>
              <button onClick={handleBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors">
                ← All topics
              </button>
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-4 ${selectedCategory.bgColor} ${selectedCategory.color}`}>
                <selectedCategory.icon className="w-4 h-4" />
                {selectedCategory.title}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedCategory.title}</h2>
              <p className="text-gray-500 mb-8">{selectedCategory.subtitle}</p>
              <div className={`divide-y ${selectedCategory.borderColor} border rounded-xl overflow-hidden`}>
                {selectedCategory.articles.map(article => (
                  <button key={article.id} onClick={() => handleSelectArticle(article)} className="w-full text-left px-6 py-5 bg-white hover:bg-gray-50 transition-colors group flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{article.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{article.subtitle}</p>
                      <span className="text-xs text-gray-400 mt-2 block">{article.readTime} read</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 flex-shrink-0 mt-1 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Home — category grid */}
          {!selectedCategory && !selectedArticle && !searchQuery.trim() && (
            <>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Browse by topic</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {helpCategories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left p-6 rounded-xl border ${cat.borderColor} ${cat.bgColor} hover:shadow-md transition-all group`}
                  >
                    <div className={`w-10 h-10 rounded-lg bg-white flex items-center justify-center mb-4 shadow-sm`}>
                      <cat.icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{cat.title}</h3>
                    <p className="text-sm text-gray-500">{cat.subtitle}</p>
                    <p className="text-xs text-gray-400 mt-3">{cat.articles.length} articles</p>
                  </button>
                ))}
              </div>

              {/* Still need help */}
              <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Still need help?</h3>
                <p className="text-gray-500 mb-6">Our team is online and ready to help. Usually responds within a few minutes.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="https://app.getgrunt.co/" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-xl px-6">
                      Chat with us
                    </Button>
                  </a>
                  <a href="https://calendly.com/nick-getgrunt/schedule-demo" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="rounded-xl px-6 border-gray-300">
                      Book a call
                    </Button>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <FooterGeneral />
    </div>
  );
}
