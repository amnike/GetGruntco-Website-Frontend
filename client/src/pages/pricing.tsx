import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Shield, CheckCircle2, Zap, Users, Lock, Star, Fingerprint, Clock, Gift, BadgeCheck } from "lucide-react";
import { useState, useEffect } from "react";

function SpotsCounter() {
  const [dots, setDots] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDots((prev) => (prev + 1) % 4);
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Founding Merchant Program</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[10px] text-amber-600 font-mono">Limited</span>
        </div>
      </div>
      <div className="p-6 text-center">
        <p className="text-sm text-gray-500 mb-2">Early access spots remaining</p>
        <div className="flex items-center justify-center gap-1 mb-3">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-4 rounded-sm transition-colors ${
                i < 38 ? 'bg-gray-200' : 'bg-emerald-400'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-gray-400">
          <span className="text-emerald-600 font-semibold">12 spots</span> of 50 still available{'.'.repeat(dots)}
        </p>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-12 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <Star className="w-3 h-3 text-amber-500" />
            FOUNDING MERCHANT PROGRAM
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 mb-5 leading-[1.1]">
            We're onboarding
            <span className="block text-emerald-700 mt-1">founding merchants.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-4 leading-relaxed">
            Grunt is in early access. We're working directly with a small group of merchants to refine our behavioral intelligence engine before general availability. Limited spots. Outsized value.
          </p>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-8">
            Founding merchants get lifetime pricing, priority support, and direct input into what we build next.
          </p>
        </div>
      </section>

      <section className="pb-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <SpotsCounter />
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">What founding merchants get</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">Everything. At the lowest price we'll ever offer.</h2>
          </div>

          <div className="bg-white rounded-2xl border-2 border-emerald-200 overflow-hidden relative">
            <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-mono px-3 py-1 rounded-bl-xl tracking-widest">
              EARLY ACCESS
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <BadgeCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="font-serif text-2xl text-gray-900">Founding Merchant</h3>
              </div>
              <p className="text-sm text-gray-500 mb-6">For stores ready to stop guessing and start knowing.</p>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-serif text-5xl text-gray-900">$0</span>
                <span className="text-gray-500">/month during early access</span>
              </div>
              <p className="text-xs text-gray-400 mb-8">When we launch paid plans, founding merchants lock in the lowest tier permanently.</p>

              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-full font-semibold text-base mb-6"
              >
                Claim your spot
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="space-y-3">
                <IncludedItem text="Patent-pending behavioral intelligence — the full engine, not a lite version" />
                <IncludedItem text="AI-powered conversion diagnosis on every page of your store" />
                <IncludedItem text="Automatic fixes deployed through the official Shopify Admin API" />
                <IncludedItem text="One-click rollback on every change — your store is always safe" />
                <IncludedItem text="Continuous optimization — Grunt works 24/7, not just once" />
                <IncludedItem text="Lifetime founding merchant pricing when paid plans launch" />
                <IncludedItem text="Priority support — direct access to the team building the product" />
                <IncludedItem text="Input into the roadmap — tell us what to build next" />
              </div>
            </div>

            <div className="bg-gray-50 px-6 sm:px-8 py-4 border-t border-gray-100">
              <div className="flex items-center justify-center gap-6 text-xs text-gray-500 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3 h-3" />
                  <span>No credit card required</span>
                </div>
                <span className="text-gray-300">·</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  <span>Setup in under 60 seconds</span>
                </div>
                <span className="text-gray-300">·</span>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3 h-3" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Why early access?</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3">We're building something that's never existed before.</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Behavioral intelligence for e-commerce is a new category. We want to get it right — and that means working closely with real merchants on real stores.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                <Fingerprint className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">New technology</h3>
              <p className="text-sm text-gray-600">
                Patent-pending behavioral signals that no other tool captures. We need real-world data to calibrate the models — and founding merchants provide it.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Small group, big impact</h3>
              <p className="text-sm text-gray-600">
                We're intentionally limiting early access so we can work directly with each merchant. Your feedback shapes the product. Your store gets white-glove attention.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                <Gift className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Founding rewards</h3>
              <p className="text-sm text-gray-600">
                In exchange for early trust, founding merchants lock in the lowest pricing we'll ever offer. When we go to market, your rate is grandfathered permanently.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">The timeline</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">What happens after you sign up</h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
            <div className="space-y-4">
              <TimelineStep number={1} title="Install in one click" detail="Connect Grunt to your store via Shopify's standard OAuth. No code, no passwords, no developer." time="60 seconds" />
              <TimelineStep number={2} title="First behavioral scan" detail="Grunt deploys its tracking pixel and begins reading visitor micro-behaviors across your store." time="Under 15 minutes" />
              <TimelineStep number={3} title="First diagnosis delivered" detail="You'll see exactly which conversion blockers are costing you sales — with evidence, not guesses." time="Same day" />
              <TimelineStep number={4} title="First fix deployed" detail="Grunt's AI agent writes and deploys the first conversion fix through the Shopify Admin API." time="Within 24 hours" />
              <TimelineStep number={5} title="Continuous optimization begins" detail="Grunt keeps monitoring, diagnosing, and fixing — 24/7. Every visitor makes the system smarter." time="Ongoing" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Questions</p>
            <h2 className="font-serif text-2xl md:text-3xl text-gray-900">Before you decide</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="free" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Is it really free during early access?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes. No credit card required. No hidden fees. No surprise charges. We're in early access because we're building a new category of product and we need real-world data from real stores. Founding merchants get full access to the platform at no cost while we're in this phase.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="paid" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What happens when paid plans launch?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Founding merchants get grandfathered into the lowest pricing tier permanently. You'll never pay more than the founding rate, regardless of how pricing evolves. We'll give you plenty of notice before any transition, and you'll always have the option to cancel.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="spots" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Why limit the number of spots?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                We want to work closely with each founding merchant. That means direct access to our team, fast response times, and personalized attention to your store. We can't deliver that experience at scale yet — so we're keeping the group small and intentional.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="store-size" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Does my store need a minimum amount of traffic?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Grunt works best with stores that have at least a few hundred visitors per month — enough for the behavioral engine to identify meaningful patterns. But there's no hard minimum. If you're getting traffic and want to convert more of it, Grunt can help.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="obligation" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Is there any obligation?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                None. You can uninstall at any time with one click. If you uninstall, all the fixes Grunt deployed stay in your theme — they're native Liquid template changes, not dependent on our app running. No lock-in, no penalties, no guilt.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-gray-800 text-amber-400 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest">
                <Star className="w-3 h-3" />
                LIMITED EARLY ACCESS
              </div>
              <h2 className="font-serif text-2xl md:text-4xl text-white mb-4 leading-tight">
                Stop guessing why visitors leave.
                <span className="block text-emerald-400">Start knowing.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-4 leading-relaxed">
                Founding merchants get full access to Grunt's patent-pending behavioral intelligence engine — free during early access, with locked-in pricing for life after.
              </p>
              <p className="text-gray-500 max-w-md mx-auto mb-8 text-sm leading-relaxed">
                No credit card. No developers. No risk. First diagnosis in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                  className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-10 font-semibold"
                >
                  Claim your founding spot
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Patent-pending</span>
                </div>
                <span className="text-gray-700">·</span>
                <span>Free during early access</span>
                <span className="text-gray-700">·</span>
                <span>12 spots remaining</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}

function IncludedItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-gray-700">{text}</p>
    </div>
  );
}

function TimelineStep({ number, title, detail, time }: { number: number; title: string; detail: string; time: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
          {number}
        </div>
        {number < 5 && <div className="w-px h-full bg-gray-200 mt-1" />}
      </div>
      <div className="pb-5">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <span className="text-[10px] font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{time}</span>
        </div>
        <p className="text-sm text-gray-600">{detail}</p>
      </div>
    </div>
  );
}
