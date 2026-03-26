import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Eye, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import frankBodyImage from "@assets/fbody_1769879178928.png";
import frankBodyImg from "@assets/image_1771738859935.png";
import shopByConcernImg from "@assets/CleanShot_2026-02-22_at_08.18.11@2x_1771741204026.png";

export default function CaseStudyFrankBody() {
  useEffect(() => {
    document.title = "Frank Body × Grunt — Customer Story";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Customer Stories</span>
          </Link>
          <span className="text-xs text-gray-400 uppercase tracking-widest block mb-3">Customer Story</span>
          <h1 className="font-bold tracking-tight text-4xl sm:text-5xl text-gray-900 tracking-tight mb-6">
            Frank Body
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
            How an Australian skincare brand discovered that visitors were leaving because they couldn't find the right product — and how Grunt fixed it automatically, without a developer.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img loading="lazy" decoding="async"
              src={frankBodyImage}
              alt="Frank Body products"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-6">Who is Frank Body?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Frank Body is an Australian skincare brand that sells over 50 products — body scrubs, moisturizers, face masks, and more. They're known for their cheeky branding and clean ingredients. Their products are in stores like Ulta, Target, and Sephora.
          </p>
          <p className="text-gray-600 leading-relaxed">
            They have a lot of traffic on their website. People visit, browse around, look at multiple products... and then leave without buying anything. Sound familiar?
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Step 1</span>
          </div>
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">Grunt noticed something was wrong</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Before Grunt asks anyone anything, it watches. It looks at how people behave on your website — how they scroll, what pages they visit, how long they stay, whether they come back to the same page over and over.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            On Frank Body's site, Grunt spotted a clear pattern: <strong>145 visitors in just one week</strong> were showing signs of confusion. They were visiting 6+ product pages each, going back and forth between the same pages multiple times, scrolling up and down repeatedly — and then leaving without adding a single thing to their cart.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            In plain English: these visitors wanted to buy something, but they couldn't figure out which product was right for them. With 50+ products and no easy way to narrow it down, they gave up.
          </p>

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

          <div className="mt-8 bg-gray-50 rounded-xl p-5 border border-gray-200">
            <p className="text-sm font-medium text-gray-900 mb-2">What does this mean in simple terms?</p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Imagine you walk into a store with 50 different moisturizers. No signs. No staff. You look at a few, pick them up, put them back, walk to another shelf, come back to the first one... and eventually walk out. That's exactly what was happening on Frank Body's website — except 145 times in one week.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Step 2</span>
          </div>
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">Grunt asked one simple question</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Instead of guessing why visitors were leaving, Grunt did something no analytics tool can do: <strong>it asked them.</strong>
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            A small, non-intrusive bar appeared at the bottom of the page — only for visitors who were showing confused behavior. It said:
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            <em>"Having trouble finding the right product?"</em> with two quick-tap options: "Not sure what I need" and "Found it, thanks."
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            That's it. One question. Two buttons. It took visitors less than 2 seconds to respond, and most people didn't even notice it was powered by AI — it just looked like a helpful part of the website.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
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
                <img loading="lazy" decoding="async" src={frankBodyImg} alt="Frank Body website" className="w-full block" draggable={false} />
                <div className="absolute bottom-0 left-0 right-0 bg-white/85 backdrop-blur-sm border-t border-gray-100/50 px-2.5 py-1 flex items-center gap-2">
                  <p className="text-[8px] text-gray-400 whitespace-nowrap">Having trouble finding the right product?</p>
                  <div className="flex gap-1">
                    <div className="text-[7px] px-1.5 py-0.5 rounded-full border border-gray-200/80 text-gray-400 bg-white">Not sure what I need</div>
                    <div className="text-[7px] px-1.5 py-0.5 rounded-full border border-gray-200/80 text-gray-400 bg-white">Found it, thanks</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-900 mb-4">Here's what visitors said:</p>
              <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">"Not sure what I need"</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-rose-400 rounded-full" style={{width: '73%'}} /></div>
                    <span className="text-gray-900 font-semibold w-8 text-right">73%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">"Found it, thanks"</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-400 rounded-full" style={{width: '21%'}} /></div>
                    <span className="text-gray-900 font-semibold w-8 text-right">21%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Dismissed</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-gray-400 rounded-full" style={{width: '6%'}} /></div>
                    <span className="text-gray-900 font-semibold w-8 text-right">6%</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <strong>73% of confused visitors said they didn't know what they needed.</strong> Only 6% closed the question. That means almost everyone who was struggling was happy to tell you why — you just have to ask.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Step 3</span>
          </div>
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">Grunt diagnosed the problem</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Now Grunt had two pieces of information:
          </p>
          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-amber-600 text-xs font-bold">1</span>
              </div>
              <p className="text-gray-600"><strong>Behavioral data</strong> — visitors were bouncing between product pages, scrolling back and forth, and leaving without buying</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-amber-600 text-xs font-bold">2</span>
              </div>
              <p className="text-gray-600"><strong>Their own words</strong> — 73% said "I don't know what I need"</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Grunt combined these two signals and arrived at a clear diagnosis:
          </p>
          <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-8">
            <p className="text-gray-700 leading-relaxed">
              <strong>The problem isn't the products. The problem is navigation.</strong> Frank Body has great products, but when someone with sensitive skin lands on the site, they see 50+ options and have no idea where to start. There's no way to filter by concern — like acne, anti-aging, or pregnancy-safe products. So they browse, get overwhelmed, and leave.
            </p>
          </div>
          <p className="text-gray-600 leading-relaxed">
            This is the kind of insight you'd normally need a UX researcher, weeks of user interviews, and a team of analysts to figure out. Grunt got there in days, automatically.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Step 4</span>
          </div>
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">Grunt built and deployed the fix</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Here's where it gets interesting. Grunt didn't just tell Frank Body what was wrong — it actually fixed it.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Grunt's AI wrote the code to add a new "Shop By Concern" navigation tab to Frank Body's website. This tab lets visitors browse products by what they actually care about — Anti-Aging, Acne, Pregnancy & Post Natal — instead of scrolling through every product hoping to find the right one.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Frank Body reviewed the change, approved it, and it went live. No developer needed. No waiting weeks for a sprint cycle. The fix was deployed the same day the problem was identified.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-xs font-medium text-emerald-700">Fix deployed — No Developer Needed!</span>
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
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden select-none pointer-events-none">
              <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex items-center gap-1.5">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] text-gray-400 mx-auto">frankbody.com</span>
              </div>
              <img loading="lazy" decoding="async" src={shopByConcernImg} alt="Shop By Concern navigation added to Frank Body" className="w-full block" draggable={false} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-6">Let's break that down one more time</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Because this is the part people usually can't believe:
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-amber-600" />
                </div>
                <div className="w-0.5 flex-1 bg-gray-200 mt-2"></div>
              </div>
              <div className="pb-6">
                <p className="font-medium text-gray-900 mb-1">Grunt watched visitor behavior</p>
                <p className="text-sm text-gray-500">No surveys. No pop-ups. Just quietly tracking how people scrolled, clicked, and navigated — and flagging when something looked off.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div className="w-0.5 flex-1 bg-gray-200 mt-2"></div>
              </div>
              <div className="pb-6">
                <p className="font-medium text-gray-900 mb-1">It asked one question to confused visitors</p>
                <p className="text-sm text-gray-500">A tiny bar at the bottom of the page. Not a full survey. Not a chatbot. Just one question with two quick-tap answers. 94% of visitors responded.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="w-5 h-5 text-purple-600" />
                </div>
                <div className="w-0.5 flex-1 bg-gray-200 mt-2"></div>
              </div>
              <div className="pb-6">
                <p className="font-medium text-gray-900 mb-1">It diagnosed the root cause</p>
                <p className="text-sm text-gray-500">Behavior + visitor response = clear picture. Visitors loved the products but couldn't navigate to the right one. The problem was the website, not the products.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <div>
                <p className="font-medium text-gray-900 mb-1">It wrote the fix and deployed it</p>
                <p className="text-sm text-gray-500">Grunt built a "Shop By Concern" tab, Frank Body approved it, and it went live the same day. Revenue per visit jumped 23%. Add-to-cart rate jumped 18%.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-6">Why does this matter for your business?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Every website has a version of this problem. Visitors are leaving and you don't know why. Maybe they can't find what they're looking for. Maybe the pricing page is confusing. Maybe they don't trust your checkout process. Maybe they just don't understand what you're selling.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            You could hire a UX researcher for $10,000+ and wait months for insights. You could run surveys that nobody fills out. You could stare at Google Analytics and guess.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Or you could let Grunt watch, ask, diagnose, and fix it — automatically, in days instead of months, without hiring anyone.
          </p>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>Frank Body is one of our first design partners.</strong> We're working with a handful of brands right now to prove this works across different industries. If you want to be one of them, we'd love to talk.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-bold tracking-tight text-2xl mb-4">Want Grunt to find what's broken on your site?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            See exactly why visitors are leaving your website — and let Grunt fix it for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              Try FREE
            </Button>
            <Link href="/researcher">
              <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white w-full sm:w-auto">
                Learn About Researcher
              </Button>
            </Link>
          </div>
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
