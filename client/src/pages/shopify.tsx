import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Shield, Lock, CheckCircle2, RotateCcw, Zap, ShieldCheck, Eye, Brain, Bot, Code2, Store, Fingerprint, ArrowDownUp, RefreshCw, Server, FileCode, Activity, Layers } from "lucide-react";
import { useState, useEffect } from "react";
import { SiShopify } from "react-icons/si";

function ShopifyInstallFlow() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: "Click \"Add app\"", detail: "From the Shopify App Store listing", icon: Store, status: "complete" },
    { label: "Authorize via OAuth", detail: "Standard Shopify OAuth 2.0 — no passwords shared", icon: Lock, status: "complete" },
    { label: "Grunt connects", detail: "Read-only access to your theme + write access via Admin API", icon: Code2, status: "complete" },
    { label: "First scan begins", detail: "Behavioral tracking pixel deployed to your storefront", icon: Eye, status: "complete" },
    { label: "First diagnosis ready", detail: "Conversion blockers identified in under 15 minutes", icon: Brain, status: "active" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SiShopify className="w-4 h-4 text-[#96bf48]" />
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Shopify App Install Flow</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">OAuth 2.0</span>
      </div>
      <div className="p-5">
        <div className="space-y-2">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-500 ${
                i === step ? 'bg-emerald-50 border border-emerald-200 scale-[1.01]' : i < step ? 'bg-gray-50' : 'bg-gray-50/50 opacity-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                i < step ? 'bg-emerald-100 text-emerald-600' : i === step ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : <s.icon className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${i <= step ? 'text-gray-900' : 'text-gray-400'}`}>{s.label}</p>
                <p className={`text-xs ${i <= step ? 'text-gray-500' : 'text-gray-300'}`}>{s.detail}</p>
              </div>
              {i === step && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminAPIFlow() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const phases = [
    { label: "Diagnosis complete", detail: "Price-to-value gap identified on product template", api: "READ  /admin/api/themes/{id}/assets.json", color: "bg-purple-50 border-purple-200" },
    { label: "Fix generated", detail: "Product template restructured — value prop moved above price", api: "POST  /admin/api/themes/{id}/assets.json", color: "bg-blue-50 border-blue-200" },
    { label: "Deployed via Admin API", detail: "Theme asset updated through official Shopify API", api: "PUT   /admin/api/themes/{id}/assets.json", color: "bg-emerald-50 border-emerald-200" },
    { label: "Rollback ready", detail: "Original template saved — one-click restore available", api: "PUT   /admin/api/themes/{id}/assets.json (revert)", color: "bg-amber-50 border-amber-200" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Server className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Shopify Admin API — Fix Pipeline</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-600 font-mono">Live</span>
        </div>
      </div>
      <div className="p-5 space-y-3">
        {phases.map((p, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl border transition-all duration-500 ${
              i === phase ? p.color + ' scale-[1.01]' : 'bg-gray-50/50 border-gray-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <p className={`text-sm font-medium ${i === phase ? 'text-gray-900' : 'text-gray-500'}`}>{p.label}</p>
              {i <= phase && i < 3 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              {i === 3 && i === phase && <RotateCcw className="w-3.5 h-3.5 text-amber-500" />}
            </div>
            <p className={`text-xs mb-1.5 ${i === phase ? 'text-gray-600' : 'text-gray-400'}`}>{p.detail}</p>
            <code className={`text-[10px] font-mono block ${i === phase ? 'text-gray-500' : 'text-gray-300'}`}>{p.api}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

function RollbackDemo() {
  const [showRollback, setShowRollback] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowRollback((prev) => !prev);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Version Control</span>
        </div>
        <span className="text-[10px] font-mono text-gray-400">Last 3 changes</span>
      </div>
      <div className="p-5 space-y-2">
        <div className={`p-3 rounded-xl border transition-all duration-700 ${showRollback ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Product template v3</p>
              <p className="text-xs text-gray-500">Value prop moved above price · 12 min ago</p>
            </div>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${showRollback ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              {showRollback ? 'Rolling back...' : 'Active'}
            </span>
          </div>
        </div>
        <div className={`p-3 rounded-xl border transition-all duration-700 ${showRollback ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-100'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Product template v2</p>
              <p className="text-xs text-gray-500">Review highlights added · 2 hours ago</p>
            </div>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${showRollback ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
              {showRollback ? 'Restored' : 'Saved'}
            </span>
          </div>
        </div>
        <div className="p-3 rounded-xl border bg-gray-50 border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Product template v1</p>
              <p className="text-xs text-gray-500">Original · before Grunt</p>
            </div>
            <span className="text-[10px] font-mono bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Saved</span>
          </div>
        </div>
        <div className="mt-3 bg-gray-900 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">
            {showRollback ? (
              <span className="text-amber-400">Rollback complete. Previous version restored in 1.2 seconds.</span>
            ) : (
              <span>Every change is versioned. One click to restore any previous state. Your original theme is always safe.</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Shopify() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-12 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white text-gray-600 text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest border border-gray-200">
            <SiShopify className="w-3.5 h-3.5 text-[#96bf48]" />
            BUILT FOR SHOPIFY MERCHANTS
          </div>
          <h1 className="font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl text-gray-900 mb-5 leading-[1.1]">
            Losing sales?
            <span className="block text-emerald-700 mt-1">Grunt fixes it.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-4 leading-relaxed">
            One-click install from the Shopify App Store. AI-powered behavioral diagnosis. Automatic fixes deployed through the official Shopify Admin API. No code. No developers. No risk.
          </p>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-8">
            Grunt reads what your visitors can't put into words — and deploys conversion fixes while you sleep.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-[#96bf48] hover:bg-[#7ea53e] text-white rounded-full px-10 font-semibold text-base"
            >
              <SiShopify className="mr-2 h-4 w-4" />
              Install on Shopify
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.location.href = '/how-it-works'}
              className="border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400 rounded-full px-8"
            >
              See how it works
            </Button>
          </div>
          <div className="flex items-center justify-center gap-5 text-sm text-gray-500 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>Official Shopify App</span>
            </div>
            <span className="text-gray-300 hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>OAuth 2.0 install</span>
            </div>
            <span className="text-gray-300 hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>One-click rollback</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">One-click install</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-3">From App Store to first diagnosis in minutes</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              No code snippets to paste. No theme files to edit. No developer needed. Click install, authorize via Shopify's standard OAuth flow, and Grunt connects securely to your store.
            </p>
          </div>
          <ShopifyInstallFlow />
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <Lock className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900 mb-1">No passwords shared</p>
              <p className="text-xs text-gray-500">Shopify's OAuth 2.0 handles authentication. We never see your login credentials.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <ShieldCheck className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900 mb-1">Scoped permissions</p>
              <p className="text-xs text-gray-500">We request only the permissions we need. Theme access for fixes. Nothing else.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <Zap className="w-5 h-5 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900 mb-1">Under 60 seconds</p>
              <p className="text-xs text-gray-500">Total install time. No configuration. No setup wizard. It just works.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">How fixes are deployed</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-3">Through the official Shopify Admin API. Not script injection.</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Some tools inject JavaScript into your storefront and hope for the best. Grunt deploys fixes the right way — through Shopify's official Admin API, the same way Shopify's own tools work. Your theme stays clean. Your store stays fast.
            </p>
          </div>

          <AdminAPIFlow />

          <div className="mt-6 bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">What this means for your store</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X2 className="w-3 h-3 text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">No script injection</p>
                  <p className="text-xs text-gray-500">We don't inject JavaScript into your storefront. No render-blocking scripts. No page speed impact.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X2 className="w-3 h-3 text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">No theme file hacks</p>
                  <p className="text-xs text-gray-500">We don't paste code into your theme.liquid. Changes go through the proper API channel.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Official Admin API</p>
                  <p className="text-xs text-gray-500">Every fix is deployed through Shopify's sanctioned API. The same API Shopify's own tools use.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Version-controlled</p>
                  <p className="text-xs text-gray-500">Every change is saved. Every version is recoverable. Your original theme is never lost.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">One-click rollback</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-3">Don't like a fix? Undo it instantly.</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Every change Grunt makes is versioned. Your original theme is saved before any modification. If you don't like a fix — or just want to go back — one click restores your previous version in under 2 seconds.
            </p>
          </div>
          <RollbackDemo />
          <div className="mt-6 bg-gray-900 rounded-2xl p-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">1.2s</p>
                <p className="text-[10px] text-gray-500 mt-1">Rollback time</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">100%</p>
                <p className="text-[10px] text-gray-500 mt-1">Versions preserved</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">0</p>
                <p className="text-[10px] text-gray-500 mt-1">Risk to your store</p>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-xl">
                <p className="text-2xl font-bold text-emerald-400">Always</p>
                <p className="text-[10px] text-gray-500 mt-1">Original theme saved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Built for Shopify merchants</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-3">We understand what's at stake</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Your store is your livelihood. You've spent months perfecting your theme, your product pages, your checkout flow. We built Grunt with the same care you put into your store.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Zero downtime deployments</h3>
                  <p className="text-sm text-gray-600">
                    Fixes deploy through the Admin API without any store downtime. Your customers never see a loading screen, a broken layout, or a maintenance page. The transition is seamless — visitors on your site during a fix won't even notice.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Works with any Shopify theme</h3>
                  <p className="text-sm text-gray-600">
                    Dawn, Debut, Impulse, Prestige, custom themes — Grunt works with all of them. We read your theme's structure through the API and generate fixes that are native to your template language (Liquid). No conflicts with your existing apps.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Fingerprint className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Patent-pending behavioral intelligence</h3>
                  <p className="text-sm text-gray-600">
                    Grunt doesn't just track clicks and pageviews. It reads micro-behaviors — cursor hesitation, scroll entropy, hover patterns, exit trajectories — to diagnose exactly why visitors aren't converting. Then it writes and deploys the fix automatically.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <RefreshCw className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Continuous optimization loop</h3>
                  <p className="text-sm text-gray-600">
                    Grunt doesn't make one fix and stop. It continuously monitors visitor behavior, identifies new conversion blockers as they emerge, and deploys fixes around the clock. Every visitor interaction makes the system smarter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">Common questions</p>
            <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900">Shopify merchants ask us</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="slow" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Will Grunt slow down my store?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                No. Grunt's behavioral tracking pixel is lightweight and loads asynchronously — it doesn't block rendering or affect your page speed score. Fixes are deployed through the Shopify Admin API as theme asset updates, not injected scripts. Your Lighthouse score stays the same.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="break" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Can Grunt break my store?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Every change Grunt makes is versioned, and your original theme is saved before any modification. If anything doesn't look right, one click rolls back to the previous version in under 2 seconds. We also run structural validation on every fix before deploying it — if the fix doesn't pass, it doesn't ship.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="access" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What data does Grunt access?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Grunt accesses your theme files (to read your templates and deploy fixes) and anonymous visitor behavior data (cursor movements, scroll patterns, click interactions). We never access customer personal data, payment information, or order details. All behavioral data is anonymized at collection.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="apps" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Will Grunt conflict with my other Shopify apps?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                No. Grunt works through the Admin API and modifies theme templates at the Liquid level. It doesn't interfere with app blocks, app embeds, or other apps' scripts. If you're using apps like Klaviyo, Yotpo, or ReCharge, Grunt works alongside them without conflict.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="uninstall" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                What happens if I uninstall Grunt?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                You keep every fix that Grunt deployed. They're native Liquid template changes in your theme — not dependent on our app running. If you uninstall, your store continues working exactly as it was, with all improvements intact. No residual scripts, no broken layouts.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="themes" className="bg-white rounded-xl border border-gray-200 px-5 overflow-hidden">
              <AccordionTrigger className="text-sm font-medium text-gray-900 hover:no-underline py-4">
                Does Grunt work with custom themes?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-gray-600 pb-4">
                Yes. Grunt reads your theme's structure through the Admin API and generates fixes that are native to your specific template architecture. Whether you're using Dawn, a premium theme like Prestige, or a fully custom theme built by a developer, Grunt adapts to your Liquid templates.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-gray-800 text-[#96bf48] text-[10px] font-mono px-3 py-1.5 rounded-full mb-6 tracking-widest">
                <SiShopify className="w-3 h-3" />
                SHOPIFY APP STORE
              </div>
              <h2 className="font-bold tracking-tight text-2xl md:text-4xl text-white mb-4 leading-tight">
                Your store deserves more than
                <span className="block text-emerald-400">guesswork.</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-4 leading-relaxed">
                One-click install. AI-powered diagnosis. Automatic fixes through the official Shopify Admin API. One-click rollback if you change your mind. Free to start.
              </p>
              <p className="text-gray-500 max-w-md mx-auto mb-8 text-sm leading-relaxed">
                Join Shopify merchants who stopped guessing and started knowing exactly why visitors leave — and what to do about it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                  className="bg-[#96bf48] hover:bg-[#7ea53e] text-white rounded-full px-10 font-semibold"
                >
                  <SiShopify className="mr-2 h-4 w-4" />
                  Install on Shopify
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => window.location.href = '/the-difference'}
                  className="border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 rounded-full px-8"
                >
                  See what we detect
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Patent-pending</span>
                </div>
                <span className="text-gray-700">·</span>
                <span>Free to install</span>
                <span className="text-gray-700">·</span>
                <span>One-click rollback</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}

function X2({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
