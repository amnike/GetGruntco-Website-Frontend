import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus, ArrowRight } from "lucide-react";

const othersShow = [
  "Someone visited your product page",
  "They scrolled 72% of the page",
  "They didn't buy",
  "Your bounce rate is 73%",
];

const gruntShows = [
  {
    line: 'Their cursor moved toward "Add to Cart" — then pulled away',
    sub: "They almost bought. Something stopped them at the last second.",
  },
  {
    line: "They scrolled between the price and reviews 4 times",
    sub: "They were weighing it. The value wasn't clear enough for the price.",
  },
  {
    line: "They left 2.8 seconds after seeing the price",
    sub: "The price caused the exit. Not the product. Not the layout. The price.",
  },
  {
    line: "The Buy button wasn't even on screen when they left",
    sub: "They didn't choose not to buy — they couldn't find how to.",
  },
  {
    line: "This visitor doesn't see the value — it's not that they can't afford it",
    sub: "Two people leave at the same price. One needs a discount. The other needs better copy. Opposite fixes.",
  },
];

const fixSteps = [
  { label: "Diagnoses the problem", detail: "Which pages, which products, what's wrong, and how much it's costing you — in simple words!" },
  { label: "Writes the fix", detail: "AI agents generate the actual code — copy changes, layout adjustments, CTA repositioning" },
  { label: "Deploys it to your store", detail: "One click. Live on your site. What used to take a developer days, done in seconds" },
  { label: "Verifies it worked", detail: "Before-and-after screenshots. If anything breaks, one-click rollback. Zero risk" },
];

export default function WhyGrunt() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="ltr">
      <Navbar />

      <section className="pt-32 pb-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">Why Grunt</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
            We're not another
            <span className="block text-gray-400 italic mt-1">Analytics tool.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            Analytics tools show you data and leave you guessing.
            <br />Grunt shows you the answer — and deploys the fix.
          </p>
        </div>
      </section>

      <section className="pb-16 px-8">
        <div className="max-w-2xl mx-auto">

          <div className="mb-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                What analytics tools tell you
              </span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 px-6 py-4 shadow-sm">
              {othersShow.map((item, i) => (
                <div
                  key={i}
                  className={`flex gap-3 py-3 ${i < othersShow.length - 1 ? "border-b border-gray-100" : ""}`}
                >
                  <div className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0 mt-[7px]" />
                  <span className="text-[15px] text-gray-500 leading-relaxed">{item}</span>
                </div>
              ))}
              <div className="mt-3 p-3 bg-gray-50 rounded-lg border-l-2 border-gray-300">
                <span className="text-sm text-gray-500 italic">
                  "Okay... so why didn't they buy? What do I do about this?"
                </span>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-10"
            >
              See what Grunt finds
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="mb-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">
                What Grunt shows you
              </span>
              <div className="flex-1 h-px bg-emerald-200" />
            </div>

            <div className="bg-white rounded-2xl border border-emerald-200 px-6 py-4 shadow-sm">
              {gruntShows.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className={`cursor-pointer py-3 ${i < gruntShows.length - 1 ? "border-b border-emerald-50" : ""}`}
                >
                  <div className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0 mt-[7px]" />
                    <div className="flex-1">
                      <span className="text-[15px] text-gray-900 leading-relaxed font-medium">
                        {item.line}
                      </span>
                      <div
                        className="overflow-hidden transition-all duration-300"
                        style={{
                          maxHeight: expanded === i ? 100 : 0,
                          opacity: expanded === i ? 1 : 0,
                          marginTop: expanded === i ? 6 : 0,
                        }}
                      >
                        <span className="text-sm text-emerald-600 leading-relaxed">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <div
                      className="text-gray-400 flex-shrink-0 mt-0.5 transition-transform duration-200"
                      style={{ transform: expanded === i ? "rotate(45deg)" : "rotate(0deg)" }}
                    >
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-16">
            <div className="w-8 h-px mx-auto mb-6 bg-emerald-400 opacity-60" />
            <p className="font-bold tracking-tight text-3xl md:text-[32px] text-gray-900 leading-tight tracking-tight">
              Knowing why is half the battle.
              <br /><span className="text-emerald-600">Grunt fights the other half too.</span>
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-10"
              >
                Try FREE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-semibold text-gray-900 uppercase tracking-widest">
                Then Grunt fixes it
              </span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>

            <div className="space-y-3">
              {fixSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200 items-start shadow-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center text-sm font-semibold text-white flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-gray-900 mb-0.5">{step.label}</div>
                    <div className="text-sm text-gray-500 leading-relaxed">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm grid grid-cols-[1fr_auto_1fr] gap-5 items-center">
              <div className="text-center">
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">
                  The old way
                </div>
                <div className="text-2xl font-bold text-gray-300 font-bold tracking-tight">$5k-$20k</div>
                <div className="text-xs text-gray-400 mt-1">per month, results in 4-8 weeks</div>
              </div>
              <div className="w-px h-14 bg-gray-200" />
              <div className="text-center">
                <div className="text-xs text-emerald-600 uppercase tracking-widest font-semibold mb-2">
                  With Grunt
                </div>
                <div className="text-2xl font-bold text-gray-900 font-bold tracking-tight">Seconds</div>
                <div className="text-xs text-gray-500 mt-1">from diagnosis to deployed fix</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-14">
            <Button
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-10"
            >
              Stop guessing. Start fixing.
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="text-sm text-gray-400 mt-4">
              Free to install · First diagnosis in minutes
            </p>
          </div>

        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}