import fs from "fs";
import path from "path";

const BASE_URL = "https://getgrunt.co";
const DEFAULT_IMAGE = `${BASE_URL}/website-preview.png`;

interface PageMeta {
  title: string;
  description: string;
  image?: string;
}

const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Grunt — AI Super App to Start & Grow Your Business",
    description: "Market research, website builder, AI sales chat, WhatsApp automation, and mobile apps — all in one platform for $19.99/month.",
    image: `${BASE_URL}/og-home.png`,
  },
  "/create-ads": {
    title: "Get Winning Ads That Convert | Grunt",
    description: "Get AI-generated video ads similar to top-performing brands. Proven hooks, copy, and formats — ready to launch in minutes.",
    image: `${BASE_URL}/og-create-ads.png`,
  },
  "/get-sales": {
    title: "AI Sales Agent That Closes Deals 24/7 | Grunt",
    description: "Never miss a lead again. Grunt's AI sales agent replies instantly on WhatsApp, qualifies leads, and books appointments — while you sleep.",
  },
  "/research": {
    title: "AI Market Research in Minutes | Grunt",
    description: "Stop guessing. Grunt researches your market, competitors, and customers in seconds — so you can build a business people actually want.",
    image: `${BASE_URL}/og-market-research.png`,
  },
  "/market-research": {
    title: "AI Market Research in Minutes | Grunt",
    description: "Stop guessing. Grunt researches your market, competitors, and customers in seconds — so you can build a business people actually want.",
    image: `${BASE_URL}/og-market-research.png`,
  },
  "/website-logo": {
    title: "AI Logo & Website Builder | Grunt",
    description: "Get a professional logo and website built by AI in minutes — no designer needed. Looks like it cost thousands, built for less.",
    image: `${BASE_URL}/og-get-logo-website.png`,
  },
  "/get-logo-website": {
    title: "AI Logo & Website Builder | Grunt",
    description: "Get a professional logo and website built by AI in minutes — no designer needed. Looks like it cost thousands, built for less.",
    image: `${BASE_URL}/og-get-logo-website.png`,
  },
  "/build-an-app": {
    title: "Build a Mobile App Without Code | Grunt",
    description: "Turn your business idea into a real mobile app — no coding required. Grunt builds your app in days, not months.",
    image: `${BASE_URL}/og-build-an-app-2.png`,
  },
  "/build-app": {
    title: "Build a Mobile App Without Code | Grunt",
    description: "Turn your business idea into a real mobile app — no coding required. Grunt builds your app in days, not months.",
    image: `${BASE_URL}/og-build-an-app-2.png`,
  },
  "/ecommerce": {
    title: "WhatsApp Store Manager for E-Commerce | Grunt",
    description: "Sell more on WhatsApp. Grunt's AI manages your store, answers questions, takes orders, and follows up — 24/7 on autopilot.",
  },
  "/studio": {
    title: "AI Social Media Content Studio | Grunt",
    description: "Never run out of content. Grunt creates scroll-stopping posts, captions, and videos for your brand — every single day.",
  },
  "/real-estate": {
    title: "AI Sales Agent for Real Estate | Grunt",
    description: "Follow up with every lead instantly. Grunt's AI qualifies buyers, books viewings, and keeps your pipeline full — automatically.",
  },
  "/conversions": {
    title: "Turn Website Visitors Into Paying Customers | Grunt",
    description: "Your website is getting traffic. Grunt's AI converts those visitors into leads and sales with intelligent chat — no human needed.",
  },
  "/dental": {
    title: "AI Sales Agent for Dental Clinics | Grunt",
    description: "Fill your appointment book automatically. Grunt's AI handles patient inquiries, bookings, and follow-ups for your dental clinic.",
  },
  "/restaurants": {
    title: "AI Sales Agent for Restaurants | Grunt",
    description: "More reservations, more orders. Grunt's AI handles WhatsApp inquiries, takes reservations, and promotes your daily specials — automatically.",
  },
  "/salons": {
    title: "AI Booking Assistant for Salons | Grunt",
    description: "Never miss a booking again. Grunt's AI handles appointment requests, reminders, and promotions for your salon — 24/7.",
  },
  "/coffee-shop": {
    title: "Your Cafe Needs an App | Grunt",
    description: "Cafes with their own app earn over $500k in extra revenue from mobile orders alone. Grunt builds yours in under 90 minutes.",
    image: `${BASE_URL}/og-coffee-shop.png`,
  },
  "/ar/coffee-shop": {
    title: "مطعمك يحتاج تطبيق | Grunt",
    description: "المطاعم التي لديها تطبيق خاص بها تحقق أكثر من 500,000 دولار إيرادات إضافية من الطلبات عبر الموبايل.",
    image: `${BASE_URL}/og-ar-coffee-shop.png`,
  },
  "/grow-business": {
    title: "Grow Your Business with AI | Grunt",
    description: "Grunt gives you the AI tools that big companies pay millions for — at a price that works for small businesses.",
  },
  "/start-business": {
    title: "Start Your Business with AI | Grunt",
    description: "From idea to launch in days. Grunt's AI helps you research, plan, and build a business that actually makes money.",
  },
  "/pricing": {
    title: "Simple Pricing. No Surprises | Grunt",
    description: "Start free, upgrade when you're ready. Only pay for what your business actually needs. Free, Pro, and Max plans available.",
    image: `${BASE_URL}/og-pricing.png`,
  },
  "/for-agencies": {
    title: "White-Label AI Platform for Agencies | Grunt",
    description: "Resell Grunt's AI tools under your own brand. Set your own pricing and keep 100% of the margin.",
  },
  "/optimize-conversions": {
    title: "Stop Losing Visitors Who Don't Buy | Grunt",
    description: "Grunt's AI studies why visitors leave your store without buying — then fixes it automatically. Works with Shopify, WooCommerce, BigCommerce, and Magento.",
    image: `${BASE_URL}/og-optimize-conversions.png`,
  },
  "/researcher": {
    title: "AI That Talks to Your Customers For You | Grunt",
    description: "Grunt Researcher quietly asks the right questions at the right moment — so you always know what's stopping visitors from buying.",
    image: `${BASE_URL}/og-researcher.png`,
  },
  "/product/sales": {
    title: "Turn Objections Into Opportunities | Grunt",
    description: "When customers say it's too expensive or I need to think about it, Grunt knows exactly how to respond. AI-powered follow-ups that close deals.",
    image: `${BASE_URL}/og-product-sales.png`,
  },
};

function injectOgTags(html: string, meta: PageMeta, url: string): string {
  const image = meta.image || DEFAULT_IMAGE;
  const canonicalUrl = `${BASE_URL}${url}`;

  return html
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.description)}$2`
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.title)}$2`
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.description)}$2`
    )
    .replace(
      /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
      `$1${escapeHtml(canonicalUrl)}$2`
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
      `$1${escapeHtml(image)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.title)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.description)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/,
      `$1${escapeHtml(image)}$2`
    )
    .replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
      `$1${escapeHtml(canonicalUrl)}$2`
    )
    .replace(
      /(<title>)[^<]*(<\/title>)/,
      `$1${escapeHtml(meta.title)}$2`
    );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getTemplatePath(): string {
  const isProd = process.env.NODE_ENV === "production";
  if (isProd) {
    return path.resolve(import.meta.dirname, "public", "index.html");
  }
  return path.resolve(import.meta.dirname, "..", "client", "index.html");
}

const BOT_UA = /whatsapp|facebookexternalhit|twitterbot|linkedinbot|slackbot|telegrambot|discordbot|googlebot|bingbot|yandexbot|applebot|duckduckbot|sogou|baiduspider|rogerbot|semrushbot|ahrefsbot/i;

function isBot(userAgent: string): boolean {
  return BOT_UA.test(userAgent);
}

export function servePageWithOg(pagePath: string): (req: any, res: any, next: any) => void {
  return (req, res, next) => {
    const ua = req.headers["user-agent"] || "";
    if (!isBot(ua)) return next();

    const meta = PAGE_META[pagePath];
    if (!meta) return next();

    try {
      const templatePath = getTemplatePath();
      if (!fs.existsSync(templatePath)) return next();
      const html = fs.readFileSync(templatePath, "utf-8");
      const injected = injectOgTags(html, meta, pagePath);
      res.status(200).set({ "Content-Type": "text/html" }).end(injected);
    } catch {
      next();
    }
  };
}

export function registerOgMiddleware(app: any) {
  for (const pagePath of Object.keys(PAGE_META)) {
    app.get(pagePath, servePageWithOg(pagePath));
  }
}
