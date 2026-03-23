import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown, MousePointer2, Eye, Clock, AlertTriangle, CheckCircle2, BarChart3 } from "lucide-react";

function StepConnector() {
  return (
    <div className="flex justify-center py-6">
      <div className="flex flex-col items-center gap-1">
        <div className="w-px h-8 bg-gray-300" />
        <ArrowDown className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
}

function SceneLabel({ number, label }: { number: number; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
        {number}
      </div>
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

function VisitorLands() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white rounded text-[10px] text-gray-400 px-3 py-1 text-center">mystore.com/products/premium-wireless-headphones</div>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center">
            <span className="text-gray-400 text-xs">Product Image</span>
          </div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded w-3/4" />
            <div className="h-2 bg-gray-100 rounded w-full" />
            <div className="h-2 bg-gray-100 rounded w-5/6" />
            <p className="text-lg font-bold text-gray-900 mt-2">$299.00</p>
            <div className="flex gap-1">
              <span className="text-yellow-500 text-xs">&#9733;&#9733;&#9733;</span>
              <span className="text-gray-300 text-xs">&#9733;&#9733;</span>
              <span className="text-[10px] text-gray-400 ml-1">(3 reviews)</span>
            </div>
            <div className="bg-gray-900 text-white text-xs rounded py-2 px-4 text-center mt-2">Add to Cart</div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-[11px] text-gray-400">
          <MousePointer2 className="w-3 h-3" />
          <span>A visitor just landed on this page from a Google ad ($4.20 CPC)</span>
        </div>
      </div>
    </div>
  );
}

function GruntWatching() {
  const signals = [
    { time: "0:03", action: "Scrolled past price immediately", meaning: "Didn't even process the price — looking for value signals first", icon: Eye, color: "text-amber-600", bg: "bg-amber-50" },
    { time: "0:08", action: "Hovered on reviews for 6.2 seconds", meaning: "Only 3 reviews on a $299 product. They need more social proof", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
    { time: "0:14", action: "Scrolled back up to price, then down to reviews — 4 times", meaning: "They're weighing cost vs. value. The page isn't making the case", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
    { time: "0:22", action: "Cursor moved toward Add to Cart — then pulled away", meaning: "Almost bought. Something stopped them at the last second", icon: MousePointer2, color: "text-red-600", bg: "bg-red-50" },
    { time: "0:25", action: "Mouse shot to browser tab — exited", meaning: "Decision was made. They're gone. Total time: 25 seconds", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
  ];

  return (
    <div className="space-y-2">
      {signals.map((s, i) => (
        <div key={i} className={`${s.bg} rounded-xl p-4 border border-gray-100`}>
          <div className="flex items-start gap-3">
            <div className={`flex-shrink-0 w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-mono text-gray-400 bg-white px-1.5 py-0.5 rounded">{s.time}</span>
                <span className="text-sm font-medium text-gray-900">{s.action}</span>
              </div>
              <p className="text-sm text-gray-600">{s.meaning}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function GAComparison() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">What Google Analytics shows</div>
        <div className="space-y-2.5">
          {[
            "1 session, 1 pageview",
            "Bounce rate: 100%",
            "Time on page: 25s",
            "Device: Mobile",
          ].map((item, i) => (
            <div key={i} className="flex gap-2 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
              <span className="text-sm text-gray-500">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border-l-2 border-gray-300">
          <p className="text-sm text-gray-500 italic">"They bounced. That's all we know."</p>
        </div>
      </div>
      <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">
        <div className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-3">What Grunt sees</div>
        <div className="space-y-2.5">
          {[
            "Intent level: HIGH (cursor approached CTA)",
            "Blocker: Price-to-value gap",
            "Root cause: Only 3 reviews, no value copy above price",
            "Revenue risk: $299 lost on this visit alone",
          ].map((item, i) => (
            <div key={i} className="flex gap-2 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-sm text-gray-900 font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-emerald-100/50 rounded-lg border-l-2 border-emerald-400">
          <p className="text-sm text-emerald-700 font-medium">"This visitor wanted to buy. The page lost them."</p>
        </div>
      </div>
    </div>
  );
}

function DiagnosisCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">Conversion Blocker Detected</span>
      </div>
      <h4 className="font-semibold text-gray-900 mb-2">Price shown before value proposition</h4>
      <p className="text-sm text-gray-600 mb-4">
        Visitors see $299 before understanding why the product is worth it. Combined with only 3 reviews, there isn't enough social proof to justify the price point. 68% of visitors who reach this page exhibit price-hesitation behavior.
      </p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-red-600">68%</p>
          <p className="text-[10px] text-gray-500">show price hesitation</p>
        </div>
        <div className="bg-amber-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-amber-600">$4.2k</p>
          <p className="text-[10px] text-gray-500">lost revenue / week</p>
        </div>
        <div className="bg-emerald-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-emerald-600">High</p>
          <p className="text-[10px] text-gray-500">fix confidence</p>
        </div>
      </div>
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Recommended Fix</p>
        <ul className="space-y-1.5">
          <li className="text-sm text-gray-700 flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> Move value proposition and benefits above the price</li>
          <li className="text-sm text-gray-700 flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> Add trust badges and guarantee near price</li>
          <li className="text-sm text-gray-700 flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> Surface review highlights above the fold</li>
        </ul>
      </div>
    </div>
  );
}

function FixBeingGenerated() {
  const codeLines = [
    { code: '- <div class="price-block">', color: "text-red-500" },
    { code: '-   <h2>$299.00</h2>', color: "text-red-500" },
    { code: '- </div>', color: "text-red-500" },
    { code: '+ <div class="value-block">', color: "text-emerald-600" },
    { code: '+   <h3>Why customers love it</h3>', color: "text-emerald-600" },
    { code: '+   <ul class="benefits">', color: "text-emerald-600" },
    { code: '+     <li>Premium noise cancellation</li>', color: "text-emerald-600" },
    { code: '+     <li>40hr battery life</li>', color: "text-emerald-600" },
    { code: '+   </ul>', color: "text-emerald-600" },
    { code: '+ </div>', color: "text-emerald-600" },
    { code: '+ <div class="social-proof">', color: "text-emerald-600" },
    { code: '+   "Best headphones I\'ve owned" ★★★★★', color: "text-emerald-600" },
    { code: '+ </div>', color: "text-emerald-600" },
    { code: '+ <div class="price-block">', color: "text-emerald-600" },
    { code: '+   <h2>$299.00</h2>', color: "text-emerald-600" },
    { code: '+ </div>', color: "text-emerald-600" },
  ];

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
      <div className="px-4 py-2.5 border-b border-gray-800 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-400 font-mono">Grunt Agent writing fix...</span>
        </div>
        <span className="text-[10px] text-gray-500 font-mono ml-auto">product-template.html</span>
      </div>
      <div className="p-4 font-mono text-[12px] leading-relaxed overflow-x-auto">
        {codeLines.map((line, i) => (
          <div key={i} className={`${line.color} ${line.code.startsWith('+') ? 'bg-emerald-900/20' : line.code.startsWith('-') ? 'bg-red-900/20' : ''} px-2 py-0.5 rounded`}>
            {line.code}
          </div>
        ))}
      </div>
      <div className="px-4 py-3 border-t border-gray-800 flex items-center gap-2">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-[11px] text-emerald-400">Fix generated — ready to deploy</span>
      </div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <div className="text-xs font-semibold text-red-500 uppercase tracking-widest mb-2 text-center">Before</div>
        <div className="bg-white rounded-2xl border-2 border-red-200 overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="bg-gray-100 rounded-lg h-20 flex items-center justify-center">
              <span className="text-gray-400 text-xs">Product Image</span>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-lg font-bold text-gray-900">$299.00</p>
              <p className="text-[10px] text-red-500 mt-1">Price shown first — before any value</p>
            </div>
            <div className="space-y-1">
              <div className="h-2 bg-gray-100 rounded w-full" />
              <div className="h-2 bg-gray-100 rounded w-4/5" />
            </div>
            <div className="flex gap-1 items-center">
              <span className="text-yellow-500 text-xs">&#9733;&#9733;&#9733;</span>
              <span className="text-gray-300 text-xs">&#9733;&#9733;</span>
              <span className="text-[10px] text-gray-400 ml-1">(3)</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-2 text-center">After</div>
        <div className="bg-white rounded-2xl border-2 border-emerald-200 overflow-hidden">
          <div className="p-4 space-y-3">
            <div className="bg-gray-100 rounded-lg h-20 flex items-center justify-center">
              <span className="text-gray-400 text-xs">Product Image</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-900 mb-1">Why customers love it</p>
              <div className="flex items-center gap-1 text-[10px] text-gray-600">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Premium noise cancellation</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-gray-600">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>40hr battery life</span>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-2">
              <p className="text-[10px] text-gray-700 italic">"Best headphones I've owned" — Sarah M.</p>
              <div className="flex gap-0.5 mt-0.5">
                <span className="text-yellow-500 text-[10px]">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              </div>
            </div>
            <div className="rounded-lg p-2 text-center">
              <p className="text-lg font-bold text-gray-900">$299.00</p>
              <p className="text-[10px] text-emerald-600">Price after value — conversion optimized</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultStats() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-5">
        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        <span className="font-semibold text-gray-900">Fix deployed. Here's what changed.</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-emerald-50 rounded-xl">
          <p className="text-2xl font-bold text-emerald-600">+34%</p>
          <p className="text-xs text-gray-500 mt-1">Add to Cart rate</p>
        </div>
        <div className="text-center p-3 bg-emerald-50 rounded-xl">
          <p className="text-2xl font-bold text-emerald-600">-41%</p>
          <p className="text-xs text-gray-500 mt-1">Price-bounce rate</p>
        </div>
        <div className="text-center p-3 bg-emerald-50 rounded-xl">
          <p className="text-2xl font-bold text-emerald-600">+$8.2k</p>
          <p className="text-xs text-gray-500 mt-1">Revenue / month</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-xl">
          <p className="text-2xl font-bold text-gray-900">47s</p>
          <p className="text-xs text-gray-500 mt-1">Time to deploy fix</p>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-8 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">How It Works</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
            Watch Grunt work.
            <span className="block text-gray-400 italic mt-1">One real scenario, start to finish.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            A visitor lands on your product page. Here's exactly what happens next:
          </p>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-2xl mx-auto">

          <SceneLabel number={1} label="A visitor lands on your product page" />
          <p className="text-gray-600 mb-4 text-sm">
            They clicked a Google ad. You paid $4.20 for this click. The clock is ticking.
          </p>
          <VisitorLands />

          <StepConnector />

          <SceneLabel number={2} label="Grunt watches what analytics can't see" />
          <p className="text-gray-600 mb-4 text-sm">
            Not just clicks and pageviews. Grunt reads micro-behaviors — hesitations, cursor movements, scroll patterns — the signals that reveal what's really going on in the visitor's mind.
          </p>
          <GruntWatching />

          <StepConnector />

          <SceneLabel number={3} label="Here's what GA shows vs. what Grunt sees" />
          <p className="text-gray-600 mb-4 text-sm">
            Same visitor. Same session. Completely different story.
          </p>
          <GAComparison />

          <StepConnector />

          <SceneLabel number={4} label="Grunt delivers the diagnosis" />
          <p className="text-gray-600 mb-4 text-sm">
            Not a vague suggestion. A specific, evidence-backed diagnosis with the exact revenue impact and how to fix it.
          </p>
          <DiagnosisCard />

          <StepConnector />

          <SceneLabel number={5} label="The AI agent writes and deploys the fix" />
          <p className="text-gray-600 mb-4 text-sm">
            No developer needed. Grunt's AI agent rewrites the product template, restructures the layout, and deploys the change — all in under a minute.
          </p>
          <FixBeingGenerated />

          <StepConnector />

          <SceneLabel number={6} label="Before and after" />
          <p className="text-gray-600 mb-4 text-sm">
            The same product page, transformed. Value before price. Social proof front and center. The visitor's next experience will be completely different.
          </p>
          <BeforeAfter />

          <StepConnector />

          <div className="mb-8">
            <SceneLabel number={7} label="The result" />
            <p className="text-gray-600 mb-4 text-sm">
              Within 48 hours of the fix going live, Grunt measures the impact with real behavioral data — not guesses.
            </p>
            <ResultStats />
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 text-center mt-8">
            <p className="font-bold tracking-tight text-2xl md:text-3xl text-white mb-3">
              That's it. From problem to fix
              <span className="text-emerald-400"> in under a minute.</span>
            </p>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              No meetings. No developer sprints. No guessing. Just data-driven fixes that ship instantly.
            </p>
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-10 font-semibold"
            >
              Try FREE
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-gray-500 mt-4">
              Free to install · First diagnosis in minutes
            </p>
          </div>

        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}