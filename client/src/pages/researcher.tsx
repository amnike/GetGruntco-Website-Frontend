import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Eye, Brain, MessageCircle, Sparkles, Star, ShoppingCart, ArrowDown, ArrowRight, TrendingUp, CheckCircle2, MousePointer2, AlertCircle } from "lucide-react";
import { SiShopify, SiWordpress, SiSquarespace, SiWix, SiWebflow, SiMagento, SiBigcommerce, SiWoo, SiWhatsapp, SiInstagram, SiFacebook } from "react-icons/si";
import frankBodyImg from "@assets/image_1771738859935.png";
import shopByConcernImg from "@assets/CleanShot_2026-02-22_at_08.18.11@2x_1771741204026.png";

const platformLogos = [
  { name: "Shopify", Icon: SiShopify, color: "#7AB55C" },
  { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
  { name: "Squarespace", Icon: SiSquarespace, color: "#000000" },
  { name: "Wix", Icon: SiWix, color: "#0C6EFC" },
  { name: "Webflow", Icon: SiWebflow, color: "#4353FF" },
  { name: "Magento", Icon: SiMagento, color: "#EE672F" },
  { name: "BigCommerce", Icon: SiBigcommerce, color: "#121118" },
  { name: "WooCommerce", Icon: SiWoo, color: "#96588A" },
  { name: "WhatsApp", Icon: SiWhatsapp, color: "#25D366" },
  { name: "Instagram", Icon: SiInstagram, color: "#E4405F" },
  { name: "Facebook", Icon: SiFacebook, color: "#1877F2" },
];

function LiveDemo() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-4 lg:gap-6 items-start">

        <div>
          <div className="mb-3 px-1">
            <p className="text-sm font-semibold text-gray-900 mb-1">Detects exit intent from behavior</p>
            <p className="text-xs text-gray-500 leading-relaxed">Researcher reads mouse movement, scroll pauses, and tab switches — then steps in with one quiet question that doesn't interrupt the experience.</p>
          </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden relative" style={{ height: 380 }}>
          <svg className="absolute animate-cursor-click pointer-events-none" width="16" height="20" viewBox="0 0 16 20" fill="none" style={{ zIndex: 20 }}>
            <path d="M1 1L1 12.5L4 9.5L7 15L9 14L6 8L10 8L1 1Z" fill="white" stroke="#1f2937" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <span className="text-[10px] text-gray-400 mx-auto">yourstore.com</span>
          </div>
          <div className="p-4 relative h-[calc(100%-36px)]">
            <div className="flex gap-3 mb-3">
              <div className="w-14 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="w-4 h-4 text-gray-300" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-900 mb-0.5">Travel Backpack</p>
                <div className="flex gap-0.5 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-2 h-2 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-xs font-bold text-gray-900">$189</p>
              </div>
            </div>

            <div className="space-y-1.5 mb-3">
              <div className="h-2 bg-gray-100 rounded-full w-full"></div>
              <div className="h-2 bg-gray-100 rounded-full w-4/5"></div>
              <div className="h-2 bg-gray-100 rounded-full w-3/5"></div>
            </div>

            <div className="flex gap-2 mb-3">
              <div className="flex-1 bg-gray-900 text-white text-[10px] font-medium py-2 rounded-lg text-center">Add to Cart</div>
              <div className="px-3 border border-gray-200 text-[10px] text-gray-400 py-2 rounded-lg text-center">Wishlist</div>
            </div>

            <div className="space-y-1.5 mb-2">
              <div className="h-1.5 bg-gray-100 rounded-full w-full"></div>
              <div className="h-1.5 bg-gray-100 rounded-full w-5/6"></div>
              <div className="h-1.5 bg-gray-100 rounded-full w-2/3"></div>
            </div>

            <div className="absolute bottom-3 left-3 right-3">
              <div className="rounded-lg relative">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 3 }}>
                  <rect x="1" y="1" rx="8" ry="8" fill="none" stroke="#374151" strokeWidth="2" strokeDasharray="8 6" className="animate-dash-flow" style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }} />
                </svg>
                <div className="bg-white rounded-lg p-2.5 relative" style={{ zIndex: 2 }}>
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-2 h-2 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-gray-700 mb-1.5">Curious — what would make this a yes?</p>
                      <div className="text-[9px] px-2 py-1 rounded border bg-gray-900 text-white border-gray-900 mb-1 animate-scale-pulse origin-center">Not sure the price is worth it</div>
                      <div className="text-[9px] px-2 py-1 rounded border bg-white border-gray-200 text-gray-500">Want more reviews first</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        <div className="hidden lg:flex items-center justify-center self-center">
          <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
            <circle cx="8" cy="12" r="6" fill="#1f2937" />
            <line x1="18" y1="12" x2="58" y2="12" stroke="#1f2937" strokeWidth="2.5" strokeDasharray="6 5" className="animate-dash-flow" />
            <polygon points="58,5 72,12 58,19" fill="#1f2937" />
          </svg>
        </div>
        <div className="flex lg:hidden justify-center py-2">
          <svg width="24" height="60" viewBox="0 0 24 60" fill="none">
            <circle cx="12" cy="8" r="6" fill="#1f2937" />
            <line x1="12" y1="18" x2="12" y2="42" stroke="#1f2937" strokeWidth="2.5" strokeDasharray="6 5" className="animate-dash-flow-down" />
            <polygon points="5,42 12,56 19,42" fill="#1f2937" />
          </svg>
        </div>

        <div>
          <div className="mb-3 px-1">
            <p className="text-sm font-semibold text-gray-900 mb-1">Turns feedback into action</p>
            <p className="text-xs text-gray-500 leading-relaxed">Combines visitor behavior data with their exact words to diagnose the problem and recommend a specific fix — automatically.</p>
          </div>
        <div className="rounded-2xl relative shadow-sm">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 3 }}>
            <rect x="1.5" y="1.5" rx="16" ry="16" fill="none" stroke="#374151" strokeWidth="2.5" strokeDasharray="10 7" className="animate-dash-flow" style={{ width: 'calc(100% - 3px)', height: 'calc(100% - 3px)' }} />
          </svg>
          <div className="bg-white rounded-2xl relative" style={{ zIndex: 2 }}>
          <div className="border-b border-gray-100 px-4 py-3 flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gray-900 flex items-center justify-center">
              <Brain className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-semibold text-gray-900">Your Report</span>
          </div>
          <div className="p-4 space-y-3">

            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">What visitors said</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-[11px] text-gray-700">"Price doesn't feel worth it"</span>
                  <span className="text-[10px] font-bold text-gray-900">73%</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-[11px] text-gray-700">"Need more reviews"</span>
                  <span className="text-[10px] font-bold text-gray-900">21%</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-[11px] text-gray-700">Other</span>
                  <span className="text-[10px] font-bold text-gray-900">6%</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">What Grunt observed</p>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-gray-600">
                  <Eye className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  <span>4.2x avg scroll reversals near pricing</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-600">
                  <Eye className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  <span>62% of bouncers hovered on $189 for 6+ sec</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-600">
                  <Eye className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  <span>2,847 sessions analyzed this week</span>
                </div>
              </div>
            </div>

            <div>
              <div className="border-t border-gray-100 pt-3">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">Recommended change</p>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                  <p className="text-[11px] text-gray-800 font-medium">Move customer testimonials and value breakdown above the price section</p>
                  <p className="text-[10px] text-gray-500 mt-1">Visitors need to understand why it's worth $189 before they see $189.</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1 text-[10px] text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Auto-deploying fix</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
          </div>
        </div>
        </div>
      </div>
      <div className="mt-10 flex items-center gap-3 justify-center">
        <div className="h-px w-12 bg-gray-200" />
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <p className="text-sm text-gray-700">Grunt writes the code in seconds and deploys the fix to your site with your approval — <span className="font-medium text-gray-900">no developer needed!</span></p>
        </div>
        <div className="h-px w-12 bg-gray-200" />
      </div>
    </div>
  );
}


function DetectionAnimation() {
  return (
    <div className="max-w-3xl mx-auto mb-16">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none">
        <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
          </div>
          <span className="text-[10px] text-gray-400 mx-auto">Grunt Dashboard</span>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-medium text-gray-700">145 users flagged — Last 7 days</span>
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 rounded-full px-2 py-0.5">
              <AlertCircle className="w-2.5 h-2.5 text-amber-500" />
              <span className="text-[8px] text-amber-600 font-medium">Pattern detected</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-lg font-semibold text-gray-900">6</p>
              <p className="text-[9px] text-gray-400">Pages visited / user</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-lg font-semibold text-amber-500">3x</p>
              <p className="text-[9px] text-gray-400">Same page revisits / user</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-lg font-semibold text-amber-500">12</p>
              <p className="text-[9px] text-gray-400">Scroll reversals / user</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-lg font-semibold text-red-400">0</p>
              <p className="text-[9px] text-gray-400">Added to cart / user</p>
            </div>
          </div>
          <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <Eye className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] font-medium text-gray-700">Grunt's observation</p>
                <p className="text-[10px] text-gray-500 mt-0.5">Visitors are browsing many products but not converting. High page revisits suggest they can't find what fits their need. Deploying Researcher to confirm.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Examples() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden relative select-none pointer-events-none">
        <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
          </div>
          <span className="text-[10px] text-gray-400 mx-auto">frankbody.com</span>
        </div>
        <div className="relative">
          <img src={frankBodyImg} alt="Frank Body website" className="w-full block" draggable={false} />
          <div className="absolute bottom-0 left-0 right-0 bg-white/85 backdrop-blur-sm border-t border-gray-100/50 px-2.5 py-1 flex items-center gap-2">
            <p className="text-[8px] text-gray-400 whitespace-nowrap">Having trouble finding the right product?</p>
            <div className="flex gap-1">
              <div className="text-[7px] px-1.5 py-0.5 rounded-full border border-gray-200/80 text-gray-400 bg-white cursor-pointer">Not sure what I need</div>
              <div className="text-[7px] px-1.5 py-0.5 rounded-full border border-gray-200/80 text-gray-400 bg-white cursor-pointer">Found it, thanks</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-3 text-xs">
        <div>
          <p className="font-medium text-gray-900 mb-1.5">Having trouble finding the right product?</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">"Not sure what I need"</span>
              <div className="flex items-center gap-1.5">
                <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-rose-400 rounded-full" style={{width: '73%'}} /></div>
                <span className="text-gray-900 font-semibold w-7 text-right">73%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">"Found it, thanks"</span>
              <div className="flex items-center gap-1.5">
                <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-400 rounded-full" style={{width: '21%'}} /></div>
                <span className="text-gray-900 font-semibold w-7 text-right">21%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Dismissed</span>
              <div className="flex items-center gap-1.5">
                <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-gray-400 rounded-full" style={{width: '6%'}} /></div>
                <span className="text-gray-900 font-semibold w-7 text-right">6%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-3">
          <p className="font-medium text-gray-900 mb-1">Recommended change</p>
          <p className="text-gray-500 leading-relaxed">Add "Shop By Concern" navigation so visitors find products by need, not guesswork.</p>
        </div>
        <div className="flex items-center gap-1.5 pt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-emerald-600 font-medium">Auto-deploying fix</span>
        </div>
      </div>
    </div>
  );
}

function Resolution() {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="space-y-5 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-700">Fix deployed - No Developer Needed!</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Grunt added a "Shop By Concern" tab so visitors could browse by need — Anti-Aging, Acne, Pregnancy & Post Natal — instead of guessing which product to pick.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div>
              <p className="text-2xl font-bold text-emerald-700">+23%</p>
              <p className="text-xs text-gray-500">Revenue per visit</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-700">+18%</p>
              <p className="text-xs text-gray-500">Add-to-cart rate</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none order-1 lg:order-2">
          <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <span className="text-[10px] text-gray-400 mx-auto">frankbody.com</span>
          </div>
          <img src={shopByConcernImg} alt="Shop By Concern navigation added to Frank Body" className="w-full block" draggable={false} />
        </div>
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "How do you make sure visitors actually respond?",
    a: "Researcher uses AI to craft questions based on each visitor's real-time behavior and sentiment — so the question always feels relevant, not random. You can also incentivize responses with a discount or coupon code for genuine engagement, turning a moment of hesitation into a conversion."
  },
  {
    q: "Why do I need Researcher?",
    a: "Great products are built on customer feedback — not assumptions. Most founders build something they believe in, only to find it doesn't sell because it's not what customers actually wanted. Or they build the right product but fail to position it the way customers think about it. Researcher closes that gap by talking directly to your visitors in real time, so you know exactly what to sell and how to sell it — straight from the people who matter most."
  },
  {
    q: "Is Researcher a chatbot?",
    a: "No — and that's the point. Chatbots sit in a corner waiting for visitors to ask for help. Most people never click them. Researcher is the opposite: it watches behavior silently, detects when someone is struggling, and asks one targeted question at exactly the right moment. There's no chat window, no back-and-forth conversation, no \"How can I help you today?\" It's a single, smart question that gets a real answer — then disappears."
  },
  {
    q: "Will Researcher annoy my visitors?",
    a: "No. Researcher only appears when it detects signals like confusion, frustration, or exit intent — things like repeated scrolling, bouncing between pages, or a cursor moving to close the tab. It asks one short question and disappears. Visitors barely notice it's there."
  },
  {
    q: "Does it slow down my website?",
    a: "Not at all. Researcher loads asynchronously and weighs less than 5KB. It has zero impact on your page speed or Core Web Vitals scores."
  },
  {
    q: "Do I need a developer to set it up?",
    a: "No. You paste one line of code into your site — or use our native integrations with Shopify, WordPress, Webflow, and others. Setup takes under 2 minutes."
  },
  {
    q: "How does Grunt deploy fixes without a developer?",
    a: "Grunt's AI writes the actual code change — whether it's adding a navigation tab, moving a section, or restructuring a page. You review and approve the change before it goes live. Nothing ships without your say-so."
  },
  {
    q: "What kind of results can I expect?",
    a: "It depends on your site and traffic, but our early partners have seen 15–25% lifts in revenue per visit within the first few weeks. Researcher identifies problems you didn't know existed — that's where the biggest gains hide."
  },
];

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="divide-y divide-gray-200">
      {faqs.map((faq, i) => (
        <div key={i} className="py-4">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-sm font-medium text-gray-900 pr-4">{faq.q}</span>
            <ArrowDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
          </button>
          {openIndex === i && (
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">{faq.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ResearcherPage() {
  useEffect(() => {
    document.title = "Grunt Researcher — Ask Your Visitors Why They Left";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium uppercase tracking-widest text-emerald-700 bg-emerald-100 px-4 py-1.5 rounded-full mb-4">Researcher 2.0 Is Here</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5">
            <span className="text-gray-900">Talking to customers</span><br />
            <span className="text-gray-400 italic">is hard</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
            Grunt Researcher talks to your customers to understand their concerns without interrupting user experience.
          </p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            size="lg"
          >
            Try it free
          </Button>
        </div>
      </section>

      <section className="pb-8">
        <div className="max-w-4xl mx-auto px-4 overflow-hidden relative">
          <p className="text-center text-xs uppercase tracking-wider text-gray-400 mb-4">Works with your favorite platforms</p>
          <div className="relative">
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#f8f6f1] to-transparent z-10" />
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#f8f6f1] to-transparent z-10" />
            <div className="flex gap-8 items-center animate-scroll-logos">
              {[...platformLogos, ...platformLogos, ...platformLogos].map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex-shrink-0 flex items-center gap-2.5 px-5 py-2.5 bg-white/60 rounded-xl border border-gray-200/60 opacity-60 hover:opacity-100 transition-opacity"
                >
                  <logo.Icon className="w-6 h-6" style={{ color: logo.color }} />
                  <span className="text-xs font-medium text-gray-500">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-10">
            How it works
          </h2>
          <LiveDemo />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="flex flex-col items-center">
              <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 w-full flex items-end justify-center h-[180px] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.08]">
                  <Eye className="w-24 h-24 text-gray-900" />
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 px-3 py-2 flex items-center gap-2 relative z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-[11px] text-gray-500">3 visitors showing confusion signals</span>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mt-4 text-center">Watches silently</h3>
              <p className="text-sm text-gray-400 text-center">Detects confusion before they leave</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 w-full flex items-center justify-center h-[180px]">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3 max-w-[220px]">
                  <p className="text-[11px] text-gray-500 mb-2">Not finding what you need?</p>
                  <div className="flex gap-1.5">
                    <div className="text-[10px] px-2.5 py-1 rounded-full bg-gray-900 text-white">Yes, I'm stuck</div>
                    <div className="text-[10px] px-2.5 py-1 rounded-full border border-gray-200 text-gray-500">No, all good</div>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mt-4 text-center">Asks one question</h3>
              <p className="text-sm text-gray-400 text-center">Not a chatbot — just one smart question</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 w-full flex items-center justify-center h-[180px]">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-4 py-3 max-w-[220px]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span className="text-[11px] font-medium text-emerald-700">Fix deployed</span>
                  </div>
                  <p className="text-[10px] text-gray-400">Added "Shop By Concern" navigation</p>
                  <div className="flex gap-3 mt-2">
                    <span className="text-[10px] font-semibold text-emerald-600">+23% revenue</span>
                    <span className="text-[10px] font-semibold text-blue-600">+18% cart</span>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mt-4 text-center">Fixes it for you</h3>
              <p className="text-sm text-gray-400 text-center">Writes and deploys the code automatically</p>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-3">
            Real example: Frank Body
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-xl mx-auto mb-10">
            Frank Body — Australian skincare, 50+ products, one of Grunt's first design partners.
          </p>
          <div className="w-16 h-px bg-gray-200 mx-auto mb-10" />
          <p className="text-center text-sm text-gray-500 max-w-lg mx-auto mb-6">Grunt flagged 145 visitors browsing but never adding to cart:</p>
          <DetectionAnimation />
          <p className="text-center text-sm text-gray-500 max-w-lg mx-auto mb-6">So Researcher stepped in with one simple question to confirm the problem:</p>
          <Examples />
          <p className="text-center text-sm text-gray-500 max-w-lg mx-auto mt-12 mb-6">With the problem confirmed, Grunt automatically deployed a fix:</p>
          <Resolution />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-3">
            Works with any platform!
          </h2>
          <p className="text-center text-sm text-gray-500 max-w-md mx-auto mb-10">
            Drop Researcher into your site in under 2 minutes — no dev work needed.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {platformLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2.5 px-5 py-3 bg-white rounded-xl border border-gray-200 shadow-sm"
              >
                <logo.Icon className="w-5 h-5" style={{ color: logo.color }} />
                <span className="text-sm font-medium text-gray-700">{logo.name}</span>
              </div>
            ))}
          </div>

          <div className="w-16 h-px bg-gray-200 mx-auto mb-12" />

          <h3 className="font-serif text-lg sm:text-xl text-gray-900 text-center mb-2">
            3 subtle widget styles
          </h3>
          <p className="text-center text-xs text-gray-400 mb-8">
            Researcher blends into your site — without disturbing the user experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none">
              <div className="bg-gray-100 h-24 flex items-end justify-center px-4 pb-0 relative">
                <div className="w-full bg-white/90 backdrop-blur-sm border-t border-gray-100 rounded-t-lg px-3 py-2 flex items-center gap-2">
                  <p className="text-[9px] text-gray-500 whitespace-nowrap">Quick question before you go?</p>
                  <div className="flex gap-1 ml-auto">
                    <div className="text-[7px] px-2 py-0.5 rounded-full bg-gray-900 text-white">Yes</div>
                    <div className="text-[7px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-500">No thanks</div>
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <p className="text-xs font-medium text-gray-900">Bottom bar</p>
                <p className="text-[10px] text-gray-400">Slim, non-intrusive strip</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none">
              <div className="bg-gray-100 h-24 flex items-end justify-end px-3 pb-3 relative">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2.5 w-40">
                  <p className="text-[8px] text-gray-500 mb-1.5">Having trouble finding what you need?</p>
                  <div className="space-y-1">
                    <div className="text-[7px] px-2 py-1 rounded-lg bg-gray-50 border border-gray-100 text-gray-600 text-center">Yes, I'm stuck</div>
                    <div className="text-[7px] px-2 py-1 rounded-lg bg-gray-50 border border-gray-100 text-gray-600 text-center">No, all good</div>
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <p className="text-xs font-medium text-gray-900">Corner card</p>
                <p className="text-[10px] text-gray-400">Small floating tooltip</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none">
              <div className="bg-gray-100 h-24 flex items-center justify-center px-4 relative">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative bg-white rounded-xl shadow-xl px-4 py-3 w-48 text-center">
                  <p className="text-[9px] text-gray-700 font-medium mb-2">Before you go —</p>
                  <p className="text-[7px] text-gray-400 mb-2">What stopped you from buying today?</p>
                  <div className="flex gap-1 justify-center">
                    <div className="text-[7px] px-2 py-1 rounded-full bg-gray-900 text-white">Price</div>
                    <div className="text-[7px] px-2 py-1 rounded-full border border-gray-200 text-gray-500">Not sure</div>
                    <div className="text-[7px] px-2 py-1 rounded-full border border-gray-200 text-gray-500">Other</div>
                  </div>
                </div>
              </div>
              <div className="px-4 py-3 text-center">
                <p className="text-xs font-medium text-gray-900">Center modal</p>
                <p className="text-[10px] text-gray-400">Focused exit-intent popup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 text-center mb-10">
            Frequently asked questions
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-4">
            Your visitors already know why they're leaving.
          </h2>
          <p className="text-gray-400 mb-8">Let Grunt ask them.</p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8"
            size="lg"
          >
            Try it free
          </Button>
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
