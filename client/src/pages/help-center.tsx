import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import {
  Search, Zap, Shield, Store, RotateCcw, BarChart3, Brain, Wrench,
  CreditCard, ArrowRight, BookOpen, Fingerprint, Eye, ChevronLeft,
  Clock, ArrowDown, MousePointer, LayoutDashboard, Gauge, RefreshCw,
  CheckCircle2, AlertTriangle, Lightbulb, Monitor, Smartphone, FileText,
  MessageCircle
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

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
    id: "getting-started",
    title: "Getting Started",
    subtitle: "New here? Start with these guides.",
    icon: Zap,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    articles: [
      {
        id: "gs-1",
        title: "What is Grunt and how does it work?",
        subtitle: "The 60-second overview of what we do and why stores love it.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Grunt is a conversion intelligence platform for e-commerce stores. It watches how your visitors behave — where they hesitate, what they skip, when they almost buy but don't — and automatically fixes the issues causing lost sales."
          },
          {
            type: "text",
            body: "Think of it like this: you hired a conversion expert who works 24/7, never sleeps, analyzes every single visitor, and deploys fixes to your store in under a minute. That's Grunt."
          },
          {
            type: "list",
            intro: "Here's what happens after you install:",
            items: [
              "Grunt starts watching visitor behavior on your store immediately",
              "Within minutes, it begins spotting patterns — hesitation, confusion, friction",
              "It diagnoses the specific reasons visitors aren't buying",
              "It writes a fix and deploys it through your store's official API",
              "Your conversion rate goes up. You sell more. That's it."
            ]
          },
          {
            type: "text",
            body: "No developers needed. No code to write. No analytics dashboards to stare at. Grunt handles everything from detection to deployment."
          }
        ]
      },
      {
        id: "gs-2",
        title: "How to install Grunt on your store",
        subtitle: "Step-by-step install guide. Takes about 60 seconds.",
        readTime: "1 min",
        content: [
          {
            type: "steps",
            intro: "Installing Grunt is a one-click process. Here's exactly what to do:",
            steps: [
              { title: "Find Grunt in the Shopify App Store", detail: "Search for \"Grunt\" or go directly to our app listing page." },
              { title: "Click \"Add app\"", detail: "Shopify will ask you to authorize. This uses Shopify's standard OAuth flow — we never see your password." },
              { title: "Approve the permissions", detail: "Grunt needs access to read your theme (to understand your store) and write to your theme (to deploy fixes). That's it. We don't access customer data, orders, or payments." },
              { title: "You're done", detail: "Grunt connects automatically and starts tracking visitor behavior within seconds. Your first diagnosis report is usually ready within 15 minutes." }
            ],
            note: "The entire process takes under 60 seconds. No code to paste, no theme files to edit, no developer needed."
          }
        ]
      },
      {
        id: "gs-3",
        title: "Your first 24 hours with Grunt",
        subtitle: "What to expect after you install — hour by hour.",
        readTime: "3 min",
        content: [
          {
            type: "steps",
            intro: "Here's a timeline of what happens after you hit install:",
            steps: [
              { title: "First 5 minutes", detail: "Grunt connects to your store and begins tracking visitor behavior. The lightweight tracking pixel loads alongside your store — no speed impact." },
              { title: "First 15 minutes", detail: "If you have active traffic, Grunt starts detecting behavioral patterns. You may see your first diagnosis report — a plain-English explanation of a conversion blocker on your store." },
              { title: "First hour", detail: "Grunt has enough data to identify the highest-impact issues. It starts generating fixes — structural changes to your product pages, layout adjustments, trust signal placement." },
              { title: "First 24 hours", detail: "Your first fix is deployed through the Admin API. You can see exactly what changed and roll it back with one click if you want. Most stores see measurable improvement within the first week." }
            ]
          },
          {
            type: "tips",
            intro: "Tips for your first day:",
            tips: [
              { label: "Don't touch anything", body: "Grunt works best when it can observe natural visitor behavior. Let it run for at least 24 hours before judging results." },
              { label: "Check your reports", body: "Each diagnosis includes the behavioral evidence and estimated revenue impact. Read them — they'll teach you things about your store you never knew." },
              { label: "Trust the rollback", body: "If a fix doesn't feel right, one click undoes it. Your original theme is always saved." }
            ]
          }
        ]
      },
      {
        id: "gs-4",
        title: "Do I need any technical skills?",
        subtitle: "Short answer: no. Here's the long answer.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Grunt is built for store owners, not developers. Every part of the platform — from installation to diagnosis to deployment — is designed to work without any technical knowledge."
          },
          {
            type: "list",
            intro: "You don't need to know:",
            items: [
              "How to code (HTML, CSS, Liquid, JavaScript — none of it)",
              "How to read analytics dashboards or interpret data",
              "How Shopify themes work under the hood",
              "What an API is or how to use one",
              "Anything about conversion rate optimization theory"
            ]
          },
          {
            type: "text",
            body: "Reports are written in plain English. Fixes are deployed automatically. Rollbacks are one click. If you can read an email, you can use Grunt."
          }
        ]
      },
      {
        id: "gs-5",
        title: "What stores work best with Grunt?",
        subtitle: "Any Shopify store, any theme, any product type.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Grunt works with any Shopify store — physical products, digital goods, subscriptions, services. The behavioral intelligence engine adapts to your specific visitors and your specific conversion challenges."
          },
          {
            type: "list",
            intro: "Grunt works especially well for stores that:",
            items: [
              "Get decent traffic but want more sales from it",
              "Have tried other optimization tools but didn't see results",
              "Don't have a developer or CRO team on staff",
              "Sell products where the buying decision involves hesitation (price, trust, complexity)",
              "Want to grow revenue without spending more on ads"
            ]
          },
          {
            type: "text",
            body: "Works with every Shopify theme — Dawn, Prestige, Impulse, custom themes, all of them. Works on every Shopify plan from Basic to Plus."
          }
        ]
      }
    ]
  },
  {
    id: "behavioral-intelligence",
    title: "Behavioral Intelligence",
    subtitle: "How Grunt reads your visitors' minds.",
    icon: Brain,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    articles: [
      {
        id: "bi-1",
        title: "What is behavioral intelligence?",
        subtitle: "It's not analytics. It's not heatmaps. It's something new.",
        readTime: "3 min",
        content: [
          {
            type: "text",
            body: "Traditional analytics tells you what happened — 67% bounce rate, 2.3 pages per session, 1.8% conversion rate. Useful, but it doesn't tell you why. Behavioral intelligence fills in the why."
          },
          {
            type: "text",
            body: "Grunt analyzes micro-behaviors — tiny signals that visitors produce without even knowing it. The way a cursor drifts before someone leaves. The speed at which someone scrolls past your value proposition. How long they hover over the price before deciding. Whether they zoom in on product images or skip them entirely."
          },
          {
            type: "text",
            body: "These signals are invisible to traditional tools. But when you combine them, they tell an incredibly detailed story about what your visitors are thinking, feeling, and struggling with."
          },
          {
            type: "tips",
            intro: "Here's the difference in practice:",
            tips: [
              { label: "Google Analytics says", body: "\"67% of visitors bounced from your product page.\"" },
              { label: "A heatmap says", body: "\"Most clicks happened near the top. Nobody scrolled to the reviews.\"" },
              { label: "Grunt says", body: "\"Visitors are seeing the price before they understand the value. 72% hesitate on the price for 4+ seconds, then scroll looking for social proof — but your reviews are below the fold. Moving the value proposition above the price and surfacing review highlights would address this.\" Then Grunt deploys the fix." }
            ]
          }
        ]
      },
      {
        id: "bi-2",
        title: "Signals Grunt tracks on your store",
        subtitle: "The invisible behaviors that reveal purchase intent.",
        readTime: "3 min",
        content: [
          {
            type: "text",
            body: "Grunt tracks a range of proprietary behavioral signals. Each one tells a different part of the story. Combined, they paint a complete picture of visitor intent."
          },
          {
            type: "tips",
            tips: [
              { label: "Scroll depth & velocity", body: "How far visitors scroll and how fast. Rapid scrolling means they're scanning, not reading. Stopping suddenly means something caught their attention — or confused them." },
              { label: "Cursor movement & hover intent", body: "Where the cursor goes reveals where attention goes. Hovering over an element means interest. Hovering and not clicking means hesitation. Cursor drifting toward the close button means you're losing them." },
              { label: "Click hesitation", body: "The pause before a click tells you everything. A confident buyer clicks immediately. A hesitant buyer hovers, waits, moves away, comes back. Grunt reads these pauses." },
              { label: "Form field friction", body: "Which form fields cause people to slow down, make errors, or abandon the form entirely. Common in checkout flows where too many fields or confusing labels kill conversions." },
              { label: "Exit trajectory", body: "The cursor path someone takes before leaving the page. It reveals what pushed them away — was it the price, the shipping info, the lack of reviews?" },
              { label: "Device-aware context", body: "Mobile visitors behave differently from desktop visitors. Grunt adapts its analysis based on the device, screen size, and input method." },
              { label: "Scroll entropy", body: "Erratic scrolling — up, down, up again — signals confusion. The visitor is lost or looking for something they can't find. Smooth scrolling signals engagement." },
              { label: "Micro-hesitation patterns", body: "Brief pauses (under 2 seconds) that happen in specific zones of the page. Individually they're noise. In aggregate, they reveal exactly where your page creates doubt." }
            ]
          },
          {
            type: "text",
            body: "This is patent-pending technology. No other tool reads these signals the way Grunt does."
          }
        ]
      },
      {
        id: "bi-3",
        title: "How Grunt is different from heatmaps and analytics",
        subtitle: "A side-by-side comparison so you know what you're getting.",
        readTime: "2 min",
        content: [
          {
            type: "tips",
            intro: "Most store owners have tried at least one of these tools. Here's how Grunt compares:",
            tips: [
              { label: "vs. Google Analytics", body: "GA tells you what happened (bounce rate, session duration). Grunt tells you why it happened (visitors are confused by pricing layout) and then fixes it. GA is reporting. Grunt is action." },
              { label: "vs. Hotjar / Heatmaps", body: "Heatmaps show you where clicks happened. Grunt reads the behaviors between clicks — the hesitation, the cursor drift, the scroll velocity changes — and diagnoses the root cause. Heatmaps are observation. Grunt is diagnosis + treatment." },
              { label: "vs. A/B Testing tools", body: "A/B testing requires you to come up with ideas, build variants, and wait weeks for statistical significance. Grunt identifies the problem, writes the solution, and deploys it — automatically. You can still A/B test on the Max plan if you want." },
              { label: "vs. CRO Agencies", body: "Agencies charge $3,000-$10,000/month, take weeks to deliver recommendations, and still need developers to implement changes. Grunt does it all — diagnosis, fix, deployment — for a fraction of the cost, in under a minute." }
            ]
          }
        ]
      },
      {
        id: "bi-4",
        title: "Will tracking slow down my store?",
        subtitle: "No. Here's exactly why.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Grunt's behavioral tracking pixel is built to be invisible to your visitors and to your page speed score."
          },
          {
            type: "list",
            intro: "Here's what we do to ensure zero speed impact:",
            items: [
              "The pixel loads asynchronously — it doesn't block page rendering",
              "It runs after your page content is fully loaded",
              "Data is batched and sent in the background, not on every mouse move",
              "It's under 5KB compressed — smaller than most product images",
              "Your Lighthouse performance score and Core Web Vitals stay the same"
            ]
          },
          {
            type: "text",
            body: "We've tested across hundreds of stores. Zero measurable speed impact. Your visitors will never know Grunt is watching."
          }
        ]
      }
    ]
  },
  {
    id: "fixes",
    title: "Fixes & Deployments",
    subtitle: "How Grunt changes your store (safely).",
    icon: Wrench,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    articles: [
      {
        id: "fx-1",
        title: "How fixes are deployed to your store",
        subtitle: "Through the official Shopify Admin API. No hacks, no scripts.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "This is important, so we'll be clear: Grunt deploys fixes through the official Shopify Admin API — the same API that Shopify's own tools use."
          },
          {
            type: "list",
            intro: "What we don't do:",
            items: [
              "We don't inject JavaScript into your storefront",
              "We don't paste code into your theme files manually",
              "We don't use browser extensions or bookmarklets",
              "We don't require you to add any code snippets",
              "We don't use third-party script loaders"
            ]
          },
          {
            type: "list",
            intro: "What we do:",
            items: [
              "Read your theme templates through the Admin API to understand your store's structure",
              "Generate native Liquid template changes based on behavioral diagnosis",
              "Deploy those changes through the same API, with version control",
              "Every change is tracked, versioned, and rollback-ready"
            ]
          },
          {
            type: "text",
            body: "Your theme stays clean. Your store stays fast. Everything goes through proper channels."
          }
        ]
      },
      {
        id: "fx-2",
        title: "What kind of fixes does Grunt make?",
        subtitle: "Real examples of changes Grunt deploys to stores.",
        readTime: "3 min",
        content: [
          {
            type: "text",
            body: "Every fix is based on actual behavioral data from your visitors. Grunt doesn't guess — it reads the signals and responds to what your visitors are actually doing."
          },
          {
            type: "tips",
            intro: "Here are common types of fixes Grunt deploys:",
            tips: [
              { label: "Layout reordering", body: "Moving the value proposition above the price when visitors consistently hesitate on pricing before understanding what they're getting." },
              { label: "Social proof placement", body: "Surfacing review highlights near the buy button when visitors scroll down looking for validation before purchasing." },
              { label: "Mobile optimization", body: "Adjusting tap targets, text sizes, and image layouts when mobile visitors struggle with elements designed for desktop." },
              { label: "Form simplification", body: "Reducing form fields or adjusting labels when visitors repeatedly abandon forms at specific points." },
              { label: "Trust signal insertion", body: "Adding security badges, shipping guarantees, or return policy highlights where visitors hesitate before checkout." },
              { label: "CTA visibility", body: "Improving button contrast, size, or placement when visitors scroll past calls to action without engaging." }
            ]
          },
          {
            type: "text",
            body: "Every fix includes the behavioral evidence behind it — you'll always know why Grunt made a specific change."
          }
        ]
      },
      {
        id: "fx-3",
        title: "How fast are fixes deployed?",
        subtitle: "From detection to live on your store.",
        readTime: "1 min",
        content: [
          {
            type: "steps",
            intro: "The full pipeline from detection to deployment:",
            steps: [
              { title: "Detection", detail: "Behavioral engine identifies a conversion blocker based on visitor signal patterns." },
              { title: "Diagnosis", detail: "AI analyzes the root cause and estimates revenue impact." },
              { title: "Fix generation", detail: "A native Liquid template change is written to address the specific issue." },
              { title: "Validation", detail: "Structural validation ensures the fix won't break anything." },
              { title: "Deployment", detail: "Fix is pushed through the Admin API. Live on your store. Zero downtime." }
            ],
            note: "Average time from detection to deployment: under a minute. Visitors on your site won't notice a thing."
          }
        ]
      },
      {
        id: "fx-4",
        title: "Will fixes break my other apps?",
        subtitle: "No. Here's why they can't.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Grunt modifies your theme's Liquid templates through the Admin API. It doesn't touch app blocks, app embeds, or scripts installed by other apps."
          },
          {
            type: "list",
            intro: "Grunt works alongside all popular Shopify apps including:",
            items: [
              "Klaviyo, Mailchimp (email marketing)",
              "Yotpo, Judge.me, Loox (reviews)",
              "ReCharge, Bold (subscriptions)",
              "Gorgias, Zendesk (support)",
              "Any custom app or script you're running"
            ]
          },
          {
            type: "text",
            body: "If two apps somehow try to modify the same template section, Grunt's validation catches the conflict before deployment. Nothing ships unless it passes."
          }
        ]
      },
      {
        id: "fx-5",
        title: "What happens to fixes if I uninstall Grunt?",
        subtitle: "You keep everything. No strings attached.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Every fix Grunt deploys becomes a native part of your Shopify theme. They're standard Liquid template changes — not dependent on Grunt running in the background."
          },
          {
            type: "list",
            intro: "If you uninstall:",
            items: [
              "All deployed fixes stay in your theme and keep working",
              "No residual scripts or code left behind",
              "No broken layouts or missing elements",
              "Your store works exactly as it did the moment before you uninstalled",
              "The only thing that stops is new diagnoses and new fixes"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "rollback",
    title: "Rollback & Safety",
    subtitle: "How to undo anything, instantly.",
    icon: RotateCcw,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    articles: [
      {
        id: "rb-1",
        title: "How to roll back a fix",
        subtitle: "One click. Under 2 seconds. Your store goes back to the way it was.",
        readTime: "1 min",
        content: [
          {
            type: "steps",
            intro: "Rolling back a fix is the simplest thing you'll do in Grunt:",
            steps: [
              { title: "Go to your Grunt dashboard", detail: "You'll see a list of all deployed fixes with their dates and impact." },
              { title: "Find the fix you want to undo", detail: "Each fix shows what was changed and why." },
              { title: "Click \"Undo\"", detail: "That's it. Your previous version is restored in under 2 seconds." }
            ],
            note: "You can undo individual fixes or roll all the way back to your original pre-Grunt theme. Your choice."
          }
        ]
      },
      {
        id: "rb-2",
        title: "Is my original theme always safe?",
        subtitle: "Yes. Always. No matter what.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Before Grunt makes its very first change to your store, it saves a complete snapshot of your original theme. This snapshot is stored separately and is never modified — no matter how many fixes Grunt deploys over time."
          },
          {
            type: "list",
            intro: "Your safety net includes:",
            items: [
              "Full backup of your original theme before any Grunt changes",
              "Individual version snapshots for every fix deployed",
              "One-click restore to any previous version",
              "Structural validation on every fix before it ships",
              "Free plan saves 2 versions, Pro saves 30, Max saves unlimited"
            ]
          }
        ]
      },
      {
        id: "rb-3",
        title: "Can Grunt break my store?",
        subtitle: "We've built multiple layers of protection to make sure it can't.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "This is the most important question, so here's an honest answer: every change carries theoretical risk. Here's what we do to make the actual risk effectively zero."
          },
          {
            type: "tips",
            intro: "Our safety layers:",
            tips: [
              { label: "Structural validation", body: "Every fix is checked for valid Liquid syntax, proper HTML structure, and template integrity before deployment. If it doesn't pass, it doesn't ship." },
              { label: "Conflict detection", body: "Grunt checks for conflicts with other app blocks and theme customizations before deploying." },
              { label: "Version control", body: "Every change is saved as a snapshot. Nothing is ever overwritten permanently." },
              { label: "Instant rollback", body: "Even if something looks wrong, one click restores your previous version in under 2 seconds." },
              { label: "Original theme preservation", body: "Your starting point is always available. You can go all the way back to day zero at any time." }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "shopify",
    title: "Shopify Integration",
    subtitle: "How Grunt connects to your store.",
    icon: Store,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    articles: [
      {
        id: "sh-1",
        title: "How Grunt connects to Shopify",
        subtitle: "OAuth 2.0 — the same way every trusted app connects.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Grunt connects through Shopify's standard OAuth 2.0 authorization flow. This is the same secure method used by every legitimate app in the Shopify ecosystem."
          },
          {
            type: "steps",
            intro: "Here's what happens during connection:",
            steps: [
              { title: "You click \"Add app\" in the Shopify App Store", detail: "Shopify's own authorization screen appears — not ours." },
              { title: "Shopify asks you to approve permissions", detail: "You'll see exactly what Grunt is requesting access to. We only ask for theme read/write access." },
              { title: "You click \"Install\"", detail: "Shopify creates a secure token and sends it to Grunt. We never see your login credentials." },
              { title: "Connection established", detail: "Grunt can now read your theme templates and deploy fixes through the Admin API." }
            ]
          },
          {
            type: "text",
            body: "We don't access customer data, order information, payment details, or anything beyond what's needed for conversion optimization."
          }
        ]
      },
      {
        id: "sh-2",
        title: "What permissions does Grunt need?",
        subtitle: "Only theme access. Nothing else.",
        readTime: "1 min",
        content: [
          {
            type: "list",
            intro: "Grunt requests these Shopify permissions:",
            items: [
              "Read themes — so we can understand your store's template structure",
              "Write themes — so we can deploy fixes through the Admin API"
            ]
          },
          {
            type: "list",
            intro: "Grunt does NOT request access to:",
            items: [
              "Customer data (names, emails, addresses)",
              "Order data (purchases, revenue, transactions)",
              "Payment information (credit cards, billing)",
              "Product inventory or pricing data",
              "Staff accounts or admin settings"
            ]
          }
        ]
      },
      {
        id: "sh-3",
        title: "Does Grunt work with my Shopify plan?",
        subtitle: "Basic, Shopify, Advanced, Plus — all of them.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Grunt works with every Shopify plan tier. The behavioral intelligence engine adapts to your store regardless of which Shopify plan you're on."
          },
          {
            type: "list",
            intro: "Supported Shopify plans:",
            items: [
              "Shopify Basic",
              "Shopify (standard)",
              "Shopify Advanced",
              "Shopify Plus",
              "Development stores (for testing)"
            ]
          }
        ]
      },
      {
        id: "sh-4",
        title: "Does it work with my theme?",
        subtitle: "Dawn, Prestige, custom — Grunt adapts to anything.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Grunt reads your theme's structure through the Admin API and generates fixes that are native to your specific template architecture. It doesn't matter whether you're using a free theme, a premium theme, or a fully custom build."
          },
          {
            type: "list",
            intro: "Tested and working with:",
            items: [
              "Dawn (Shopify's default)",
              "Prestige, Impulse, Debut, Supply",
              "Premium themes from Out of the Sandbox, Archetype, etc.",
              "Fully custom themes built by developers",
              "Headless/Hydrogen setups (limited support — contact us)"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "data-privacy",
    title: "Data & Privacy",
    subtitle: "What we collect, what we don't, and who owns it.",
    icon: Shield,
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    borderColor: "border-gray-200",
    articles: [
      {
        id: "dp-1",
        title: "What data does Grunt collect?",
        subtitle: "Anonymous behavior only. Never personal information.",
        readTime: "2 min",
        content: [
          {
            type: "list",
            intro: "Grunt collects:",
            items: [
              "Cursor movements and hover patterns",
              "Scroll depth, speed, and direction changes",
              "Click locations and hesitation timing",
              "Form field interaction patterns",
              "Page navigation sequences",
              "Device type and screen dimensions"
            ]
          },
          {
            type: "list",
            intro: "Grunt never collects:",
            items: [
              "Names, emails, or personal details",
              "Credit card numbers or payment info",
              "Passwords or login credentials",
              "IP addresses or location data",
              "Personal browsing history outside your store"
            ]
          },
          {
            type: "text",
            body: "All behavioral data is anonymized at the point of collection. We analyze patterns across your visitor base, not individual people."
          }
        ]
      },
      {
        id: "dp-2",
        title: "Who owns my data?",
        subtitle: "You do. Full stop.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Your store data, behavioral insights, and conversion reports belong to you. Period."
          },
          {
            type: "list",
            intro: "Our data promises:",
            items: [
              "We never share your data with third parties",
              "We never sell it to anyone",
              "We don't use your data to train models for other customers",
              "Each store's behavioral data is completely isolated",
              "You can request full data export or deletion at any time"
            ]
          }
        ]
      },
      {
        id: "dp-3",
        title: "GDPR and privacy compliance",
        subtitle: "Built with privacy in mind from day one.",
        readTime: "1 min",
        content: [
          {
            type: "list",
            intro: "How Grunt handles privacy compliance:",
            items: [
              "Only anonymized behavioral data is collected — no personal profiles",
              "No cookies used for visitor tracking",
              "No cross-site tracking of any kind",
              "Data deletion available on request or automatic within 30 days of uninstall",
              "Fully compatible with GDPR, CCPA, and other privacy regulations"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "pricing-billing",
    title: "Pricing & Billing",
    subtitle: "Plans, payments, and what you get.",
    icon: CreditCard,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    articles: [
      {
        id: "pb-1",
        title: "Understanding Grunt's plans",
        subtitle: "Free, Pro, and Max — what's included in each.",
        readTime: "2 min",
        content: [
          {
            type: "tips",
            intro: "Grunt offers three plans designed for different stages of growth:",
            tips: [
              { label: "Free — $0/month", body: "2 AI-generated fixes total, basic behavioral tracking, 1 page diagnosed, 2 version history snapshots. Perfect for trying Grunt and seeing what it can do with your store. No credit card required." },
              { label: "Pro — $19/month", body: "10 fixes per month, advanced behavioral tracking, all pages diagnosed, 24/7 monitoring, 30 version snapshots, weekly performance digest. For stores ready to actively improve conversions." },
              { label: "Max — $199/month", body: "Full behavioral intelligence suite, auto-deploy, A/B testing, unlimited version history, priority support, real-time alerting. For stores serious about maximizing every visitor." }
            ]
          },
          {
            type: "text",
            body: "All plans include: one-click rollback, Shopify Admin API deployment, original theme backup, and plain-English diagnosis reports."
          }
        ]
      },
      {
        id: "pb-2",
        title: "How to upgrade or downgrade your plan",
        subtitle: "Change anytime. No penalties.",
        readTime: "1 min",
        content: [
          {
            type: "steps",
            steps: [
              { title: "Open your Grunt dashboard", detail: "Click your account or plan settings." },
              { title: "Choose your new plan", detail: "You'll see a clear comparison of what changes." },
              { title: "Confirm", detail: "Upgrades take effect immediately. Downgrades take effect at the end of your current billing cycle." }
            ],
            note: "Important: All fixes deployed on a higher plan stay in your theme even after downgrading. They're permanent theme changes, not something that disappears."
          }
        ]
      },
      {
        id: "pb-3",
        title: "What happens if I cancel?",
        subtitle: "You keep everything. We remove nothing.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Cancel anytime — no penalties, no lock-in contracts, no broken layouts."
          },
          {
            type: "list",
            intro: "When you cancel:",
            items: [
              "Every deployed fix stays in your theme and keeps working",
              "No scripts or code removed from your store",
              "Your store continues exactly as it was",
              "New diagnoses and fixes stop, but everything already deployed remains",
              "Behavioral data is deleted from our servers within 30 days"
            ]
          }
        ]
      },
      {
        id: "pb-4",
        title: "How does billing work?",
        subtitle: "Through Shopify. Simple.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Billing is handled through Shopify's standard app billing system. Charges appear on your regular Shopify invoice alongside your other app charges. No separate payment setup, no credit card form on our end, no surprises."
          }
        ]
      }
    ]
  },
  {
    id: "reports",
    title: "Reports & Insights",
    subtitle: "Understanding your diagnosis reports.",
    icon: BarChart3,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
    articles: [
      {
        id: "rp-1",
        title: "How to read a diagnosis report",
        subtitle: "Everything in your report, explained simply.",
        readTime: "3 min",
        content: [
          {
            type: "text",
            body: "Every diagnosis report is written in plain English. No analytics jargon, no confusing charts. Here's what each section means:"
          },
          {
            type: "tips",
            tips: [
              { label: "Conversion blocker", body: "The specific issue Grunt identified. Example: \"Visitors are leaving your product page because the price appears before any value explanation.\"" },
              { label: "Behavioral evidence", body: "The signals that led to this diagnosis. Example: \"73% of visitors pause on the price for 4+ seconds, then scroll rapidly looking for reviews or benefits before bouncing.\"" },
              { label: "Revenue impact", body: "How much this issue is estimated to cost you per month. Based on your traffic, the percentage of visitors affected, and your average order value." },
              { label: "Recommended fix", body: "What Grunt plans to change and why. Example: \"Move value proposition and key benefits above the price. Surface 3 review highlights next to the buy button.\"" },
              { label: "Confidence score", body: "How certain Grunt is about this diagnosis, based on how much behavioral data supports it. Higher confidence = more visitors exhibited this pattern." }
            ]
          }
        ]
      },
      {
        id: "rp-2",
        title: "How to check if a fix is working",
        subtitle: "Track the impact of every change Grunt makes.",
        readTime: "2 min",
        content: [
          {
            type: "steps",
            intro: "On Pro and Max plans, every fix comes with performance tracking:",
            steps: [
              { title: "Go to your Grunt dashboard", detail: "Find the fix you want to check." },
              { title: "Look at \"Before vs. After\"", detail: "See how visitor behavior changed since the fix was deployed. Did hesitation decrease? Did more people click the buy button?" },
              { title: "Check revenue impact", detail: "The estimated revenue change attributed to this specific fix." },
              { title: "Decide", detail: "Keep the fix, roll it back, or let Grunt continue optimizing." }
            ],
            note: "On the Max plan, you can also run A/B tests — showing the old version to half your visitors and the new version to the other half for a direct comparison."
          }
        ]
      },
      {
        id: "rp-3",
        title: "What does \"revenue impact\" mean?",
        subtitle: "How we estimate the dollar value of each fix.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Revenue impact is Grunt's estimate of how much money a specific conversion blocker is costing you — or how much a fix recovered."
          },
          {
            type: "list",
            intro: "It's calculated using:",
            items: [
              "How many visitors are affected by the blocker (based on behavioral signals)",
              "The estimated conversion loss caused by that specific issue",
              "Your average order value",
              "Your current traffic volume"
            ]
          },
          {
            type: "text",
            body: "It's an estimate, not an exact number. But it gives you a clear sense of which issues matter most and which fixes are making the biggest difference."
          }
        ]
      },
      {
        id: "rp-4",
        title: "Weekly performance digest",
        subtitle: "Your weekly summary of what Grunt did and what happened.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "On Pro and Max plans, Grunt sends you a weekly email digest with everything you need to know."
          },
          {
            type: "list",
            intro: "Each digest includes:",
            items: [
              "Fixes deployed that week and their performance",
              "New conversion blockers identified",
              "Overall conversion trend for your store",
              "Revenue impact summary",
              "Upcoming recommendations and next steps"
            ]
          },
          {
            type: "text",
            body: "It takes 2 minutes to read and gives you a complete picture of your store's conversion health without logging in."
          }
        ]
      }
    ]
  },
  {
    id: "community",
    title: "Asked by Store Owners",
    subtitle: "Real questions from real merchants.",
    icon: MessageCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    articles: [
      {
        id: "cq-1",
        title: "I'm getting like 500 visitors a day but barely any sales — will this actually help?",
        subtitle: "Asked by a clothing store owner doing ~15k visitors/month.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "This is actually the perfect scenario for Grunt. You have traffic — the problem is somewhere between landing on your store and clicking \"buy.\" Something is creating friction or doubt, and you just can't see it."
          },
          {
            type: "text",
            body: "Grunt will watch how those 500 daily visitors actually behave — where they hesitate, what they skip, when they almost add to cart but don't. Within the first day, you'll have a diagnosis report telling you exactly what's going wrong. And Grunt will start fixing it automatically."
          },
          {
            type: "text",
            body: "Most stores in this traffic range see noticeable improvement within the first week. You already have the hard part (traffic). Grunt handles the rest."
          }
        ]
      },
      {
        id: "cq-2",
        title: "My developer spent $3,000 on my theme — I don't want anything messing it up",
        subtitle: "Asked by a home decor store owner with a custom theme.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Totally get it. Here's why you don't need to worry:"
          },
          {
            type: "list",
            intro: "",
            items: [
              "Before Grunt touches anything, it saves a complete backup of your theme",
              "Every single change can be undone with one click in under 2 seconds",
              "Fixes go through the official Shopify Admin API — no scripts injected, no code pasted into random files",
              "Every fix is validated before it ships — if it could break something, it doesn't deploy",
              "Your developer can review any changes Grunt makes in the theme editor"
            ]
          },
          {
            type: "text",
            body: "We've worked with plenty of stores running $5k-$10k custom themes. The fixes are native Liquid changes that your developer would recognize immediately. Nothing sketchy, nothing hidden."
          }
        ]
      },
      {
        id: "cq-3",
        title: "I already use Hotjar and Google Analytics — why do I need another tool?",
        subtitle: "Asked by a supplements brand owner.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Good question. Here's the honest difference:"
          },
          {
            type: "tips",
            tips: [
              { label: "Google Analytics", body: "Tells you your bounce rate is 67%. Useful, but doesn't tell you why." },
              { label: "Hotjar", body: "Shows you a heatmap of where people clicked. Interesting, but you still have to figure out what to do about it." },
              { label: "Grunt", body: "Tells you that visitors are seeing the price before they understand the value, 72% hesitate for 4+ seconds, then scroll looking for social proof that isn't there — and then Grunt deploys a fix that moves the value proposition up and surfaces review highlights. Automatically." }
            ]
          },
          {
            type: "text",
            body: "GA and Hotjar show you data. Grunt reads the invisible signals between the clicks, diagnoses the root cause, and fixes it. You can keep using your other tools — Grunt doesn't conflict with them."
          }
        ]
      },
      {
        id: "cq-4",
        title: "What if Grunt makes a change and my conversion rate drops?",
        subtitle: "Asked by an electronics store owner.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Roll it back. One click, under 2 seconds, done. Your store goes right back to the way it was."
          },
          {
            type: "text",
            body: "Every change Grunt makes is versioned. Your original theme is always preserved. On the Max plan you can even A/B test a fix before committing to it — showing the old version to half your visitors and the new one to the other half."
          },
          {
            type: "text",
            body: "But honestly? This almost never happens. Fixes are based on hard behavioral data from your actual visitors, not guesses. When Grunt says something is broken, it's because hundreds of visitors are exhibiting the same friction pattern."
          }
        ]
      },
      {
        id: "cq-5",
        title: "I only sell one product — is Grunt still worth it?",
        subtitle: "Asked by a single-product DTC brand.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Actually, single-product stores might benefit the most. When you only have one product page, every small improvement directly impacts your bottom line. There's no traffic splitting across 200 product pages."
          },
          {
            type: "text",
            body: "Grunt will focus all its behavioral analysis on your one product page, your landing page, and your checkout flow. Every visitor interaction gets analyzed. Every friction point gets diagnosed. You'll know exactly where people drop off and why — and Grunt will fix it."
          },
          {
            type: "text",
            body: "Start with the free plan and see what Grunt finds. With a single product, the first diagnosis usually comes within minutes."
          }
        ]
      },
      {
        id: "cq-6",
        title: "How is this different from hiring a CRO agency?",
        subtitle: "Asked by a fashion store owner who got burned by an agency.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Agencies typically charge $3,000-$10,000/month. They take 2-4 weeks to deliver a report. Then they hand you a list of recommendations and you need a developer to implement them. That's another 1-2 weeks and more money."
          },
          {
            type: "text",
            body: "Grunt does the analysis in minutes, not weeks. It generates fixes automatically. And it deploys them through the Admin API — no developer needed. The whole process from \"here's a problem\" to \"it's fixed on your live store\" takes under a minute."
          },
          {
            type: "text",
            body: "Plus, Grunt doesn't stop after one round. It monitors continuously and deploys new fixes as it spots new issues. An agency gives you a report and moves on. Grunt keeps working."
          }
        ]
      },
      {
        id: "cq-7",
        title: "I'm not tech savvy at all — is this going to be confusing?",
        subtitle: "Asked by a store owner who runs everything solo.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "If you can install a Shopify app, you can use Grunt. That's the hardest part — and it's literally one click."
          },
          {
            type: "text",
            body: "After that, everything is automatic. You don't need to configure anything, set up tracking codes, or read analytics dashboards. Grunt watches your visitors, finds problems, and fixes them. You get reports in plain English — no charts to interpret, no data to analyze."
          },
          {
            type: "text",
            body: "If something doesn't feel right, one click undoes it. That's the entire learning curve."
          }
        ]
      },
      {
        id: "cq-8",
        title: "My store gets traffic mostly from Instagram and TikTok — does that matter?",
        subtitle: "Asked by a beauty brand owner.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Doesn't matter where the traffic comes from. Grunt tracks what happens after visitors land on your store, not how they got there."
          },
          {
            type: "text",
            body: "That said, social traffic actually tends to have specific behavioral patterns — shorter attention spans, more mobile users, higher sensitivity to page layout and load time. Grunt picks up on all of this and optimizes for your specific visitor profile."
          },
          {
            type: "text",
            body: "If you're paying for Instagram and TikTok ads, you're already spending money on traffic. Grunt makes sure more of that paid traffic actually converts."
          }
        ]
      },
      {
        id: "cq-9",
        title: "Can I use Grunt on multiple stores?",
        subtitle: "Asked by a store owner running 3 Shopify stores.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Yes. Each store gets its own Grunt installation and its own plan. Behavioral data is kept completely separate between stores — what Grunt learns about Store A doesn't mix with Store B."
          },
          {
            type: "text",
            body: "You can run different plans on different stores too. Maybe your biggest store gets Max while you start the others on Free to see what Grunt finds."
          }
        ]
      },
      {
        id: "cq-10",
        title: "I tried like 5 conversion tools and nothing worked — why would this be different?",
        subtitle: "Asked by a pet supplies store owner.",
        readTime: "2 min",
        content: [
          {
            type: "text",
            body: "Most conversion tools fall into two camps: tools that show you data (and expect you to figure out what to do with it), and tools that make generic changes (pop-ups, countdown timers, urgency bars) that don't address your actual problems."
          },
          {
            type: "text",
            body: "Grunt is neither. It reads behavioral signals that other tools literally can't see — cursor hesitation, scroll velocity changes, hover intent, exit trajectories. Then it diagnoses the specific root cause of your conversion drop and deploys a fix tailored to your store and your visitors."
          },
          {
            type: "text",
            body: "It's not a pop-up tool. It's not a heatmap. It's not an A/B testing platform that needs you to come up with ideas. It does the thinking, the diagnosing, and the fixing. Start free and see what it finds — worst case, you learn something about your store you didn't know."
          }
        ]
      },
      {
        id: "cq-11",
        title: "Does Grunt work during Black Friday / high traffic events?",
        subtitle: "Asked by a gift shop owner before BFCM.",
        readTime: "1 min",
        content: [
          {
            type: "text",
            body: "Yes, and high-traffic events are actually when Grunt is most valuable. More visitors means more behavioral data, which means faster and more confident diagnoses."
          },
          {
            type: "text",
            body: "The tracking pixel is lightweight and won't affect your store's performance during traffic spikes. Fixes deploy through the Admin API with zero downtime. And if you're on the Max plan, Grunt can auto-deploy fixes in real time as it spots issues during the event."
          },
          {
            type: "text",
            body: "If you're planning for BFCM, install Grunt at least a week before so it has time to learn your baseline visitor behavior. That way it's ready to optimize when the traffic hits."
          }
        ]
      }
    ]
  }
];

export default function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeCatId, setActiveCatId] = useState<string | null>(null);

  const filteredCategories = helpCategories.map((cat) => ({
    ...cat,
    articles: cat.articles.filter(
      (a) =>
        !searchTerm ||
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.content.some(block => {
          if (block.type === "text") return block.body.toLowerCase().includes(searchTerm.toLowerCase());
          if (block.type === "steps") return block.steps.some(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()) || s.detail.toLowerCase().includes(searchTerm.toLowerCase()));
          if (block.type === "list") return block.items.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()));
          if (block.type === "tips") return block.tips.some(t => t.label.toLowerCase().includes(searchTerm.toLowerCase()) || t.body.toLowerCase().includes(searchTerm.toLowerCase()));
          return false;
        })
    ),
  })).filter((cat) => cat.articles.length > 0);

  const displayCategories = activeCategory
    ? filteredCategories.filter((c) => c.id === activeCategory)
    : filteredCategories;

  const totalArticles = helpCategories.reduce((sum, cat) => sum + cat.articles.length, 0);

  const openArticle = (article: Article, catId: string) => {
    setActiveArticle(article);
    setActiveCatId(catId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeArticle = () => {
    setActiveArticle(null);
    setActiveCatId(null);
  };

  const currentCat = activeCatId ? helpCategories.find(c => c.id === activeCatId) : null;

  if (activeArticle && currentCat) {
    return (
      <div className="min-h-screen bg-[#f8f6f1]">
        <Navbar />
        <section className="pt-28 sm:pt-32 pb-16 px-4 sm:px-8">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={closeArticle}
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to {currentCat.title}
            </button>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-6 h-6 rounded-md ${currentCat.bgColor} flex items-center justify-center`}>
                  <currentCat.icon className={`w-3 h-3 ${currentCat.color}`} />
                </div>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">{currentCat.title}</span>
                <span className="text-xs text-gray-400">·</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {activeArticle.readTime} read
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl text-gray-900 mb-2 leading-tight">
                {activeArticle.title}
              </h1>
              <p className="text-gray-500">{activeArticle.subtitle}</p>
            </div>

            <div className="space-y-6">
              {activeArticle.content.map((block, bi) => {
                if (block.type === "text") {
                  return (
                    <p key={bi} className="text-gray-700 leading-relaxed">
                      {block.body}
                    </p>
                  );
                }

                if (block.type === "steps") {
                  return (
                    <div key={bi}>
                      {block.intro && <p className="text-gray-700 mb-4">{block.intro}</p>}
                      <div className="space-y-3">
                        {block.steps.map((step, si) => (
                          <div key={si} className="flex gap-3">
                            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mt-0.5">
                              {si + 1}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{step.title}</p>
                              <p className="text-gray-600 text-sm leading-relaxed mt-0.5">{step.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {block.note && (
                        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                          <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-amber-800">{block.note}</p>
                        </div>
                      )}
                    </div>
                  );
                }

                if (block.type === "list") {
                  return (
                    <div key={bi}>
                      {block.intro && <p className="text-gray-700 mb-3">{block.intro}</p>}
                      <ul className="space-y-2">
                        {block.items.map((item, ii) => (
                          <li key={ii} className="flex gap-2.5 items-start">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                      {block.note && (
                        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                          <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-amber-800">{block.note}</p>
                        </div>
                      )}
                    </div>
                  );
                }

                if (block.type === "tips") {
                  return (
                    <div key={bi}>
                      {block.intro && <p className="text-gray-700 mb-3">{block.intro}</p>}
                      <div className="space-y-3">
                        {block.tips.map((tip, ti) => (
                          <div key={ti} className="bg-white rounded-xl border border-gray-200 p-4">
                            <p className="font-semibold text-gray-900 text-sm mb-1">{tip.label}</p>
                            <p className="text-gray-600 text-sm leading-relaxed">{tip.body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">More in {currentCat.title}</p>
              <div className="space-y-2">
                {currentCat.articles
                  .filter(a => a.id !== activeArticle.id)
                  .slice(0, 3)
                  .map(a => (
                    <button
                      key={a.id}
                      onClick={() => openArticle(a, currentCat.id)}
                      className="w-full text-left bg-white rounded-xl border border-gray-200 p-4 hover:border-gray-300 hover:shadow-sm transition-all"
                    >
                      <p className="font-medium text-gray-900 text-sm">{a.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{a.subtitle}</p>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>
        <FooterGeneral />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-8 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <BookOpen className="w-3 h-3" />
            HELP CENTER
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-gray-900 mb-4 leading-[1.1]">
            Learn everything about Grunt
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto mb-8">
            {totalArticles} guides and how-tos across {helpCategories.length} topics. Written for store owners, not developers.
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="pb-4 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                !activeCategory
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              All topics
            </button>
            {helpCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {!searchTerm && !activeCategory && (
        <section className="py-6 px-4 sm:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {helpCategories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`text-left rounded-2xl border ${cat.borderColor} ${cat.bgColor} p-5 hover:shadow-md transition-all group`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                      <h3 className="font-semibold text-gray-900 text-sm">{cat.title}</h3>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{cat.subtitle}</p>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      {cat.articles.length} {cat.articles.length === 1 ? "guide" : "guides"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-6 px-4 sm:px-8 pb-12">
        <div className="max-w-3xl mx-auto space-y-10">
          {displayCategories.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-10 h-10 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-1">No results found</p>
              <p className="text-gray-400 text-sm">Try a different search term</p>
            </div>
          )}

          {displayCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id}>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`w-7 h-7 rounded-lg ${cat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                  </div>
                  <h2 className="font-semibold text-gray-900">{cat.title}</h2>
                  <span className="text-xs text-gray-400 font-mono">{cat.articles.length} guides</span>
                </div>

                <div className="space-y-2">
                  {cat.articles.map((article) => (
                    <button
                      key={article.id}
                      onClick={() => openArticle(article, cat.id)}
                      className="w-full text-left bg-white rounded-xl border border-gray-200 px-5 py-4 hover:border-gray-300 hover:shadow-sm transition-all group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm group-hover:text-emerald-700 transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-1">{article.subtitle}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-[10px] text-gray-400 font-mono whitespace-nowrap">{article.readTime}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-emerald-500 transition-colors" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-6 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link href="/how-it-works" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <Eye className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">How It Works</h3>
                <p className="text-xs text-gray-500">See the full journey</p>
              </div>
            </Link>
            <Link href="/what-we-see-v2" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <Fingerprint className="w-5 h-5 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">What We Detect</h3>
                <p className="text-xs text-gray-500">All the behavioral signals</p>
              </div>
            </Link>
            <Link href="/pricing" className="block">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all text-center">
                <CreditCard className="w-5 h-5 text-indigo-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 text-sm mb-1">Pricing</h3>
                <p className="text-xs text-gray-500">Free, Pro, and Max</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-10 text-center">
            <h2 className="font-serif text-xl md:text-2xl text-white mb-3">
              Can't find what you need?
            </h2>
            <p className="text-gray-400 max-w-md mx-auto mb-6 text-sm">
              Real people, real answers. No bots, no ticket queues.
            </p>
            <Button
              size="lg"
              onClick={() => window.location.href = 'mailto:nick@getgrunt.co'}
              className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8 font-semibold"
            >
              Email our team
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
