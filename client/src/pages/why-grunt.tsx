import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus } from "lucide-react";

const ORANGE = "#E8983E";
const YELLOW = "#F7CE46";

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
  { label: "Diagnoses the problem", detail: "Which pages, which products, what's wrong, and how much it's costing you — in plain English" },
  { label: "Writes the fix", detail: "AI agents generate the actual code — copy changes, layout adjustments, CTA repositioning" },
  { label: "Deploys it to your store", detail: "One click. Live on your site. What used to take a developer days, done in seconds" },
  { label: "Verifies it worked", detail: "Before-and-after screenshots. If anything breaks, one-click rollback. Zero risk" },
];

export default function WhyGrunt() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      <Navbar />

      <div className="max-w-[720px] mx-auto px-6 pt-14 pb-18">

        <div className="text-center mb-14 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-[36px] font-bold leading-[1.2] tracking-tight mb-4">
            Understand <span style={{ color: ORANGE }}>why</span> visitors aren't buying.
            <br />Then <span style={{ color: YELLOW }}>fix it</span>.
          </h1>
          <p className="text-[17px] text-gray-500 max-w-[480px] mx-auto leading-relaxed font-light">
            Analytics tools show you data and leave you guessing.
            <br />Grunt shows you the answer — and deploys the fix.
          </p>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-bold text-gray-600 uppercase tracking-[2px] font-mono">
              What analytics tools tell you
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <div className="bg-white/[0.02] rounded-[14px] border border-white/[0.05] px-6 py-4">
            {othersShow.map((item, i) => (
              <div
                key={i}
                className={`flex gap-3 py-2.5 ${i < othersShow.length - 1 ? "border-b border-white/[0.03]" : ""}`}
              >
                <div className="w-2 h-2 rounded-full bg-gray-700 flex-shrink-0 mt-[7px]" />
                <span className="text-[15px] text-gray-500 leading-relaxed">{item}</span>
              </div>
            ))}
            <div className="mt-3.5 p-3 bg-white/[0.02] rounded-lg border-l-2 border-gray-700">
              <span className="text-sm text-gray-600 italic">
                "Okay... so why didn't they buy? What do I do about this?"
              </span>
            </div>
          </div>
        </div>

        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-[2px] font-mono" style={{ color: ORANGE }}>
              What Grunt shows you
            </span>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${ORANGE}33, transparent)` }} />
          </div>

          <div
            className="rounded-[14px] px-6 py-4"
            style={{
              background: "rgba(232, 152, 62, 0.03)",
              border: "1px solid rgba(232, 152, 62, 0.12)",
            }}
          >
            {gruntShows.map((item, i) => (
              <div
                key={i}
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="cursor-pointer"
                style={{
                  padding: "12px 0",
                  borderBottom: i < gruntShows.length - 1 ? "1px solid rgba(232, 152, 62, 0.06)" : "none",
                }}
              >
                <div className="flex gap-3 items-start">
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-[7px]" style={{ background: ORANGE }} />
                  <div className="flex-1">
                    <span className="text-[15px] text-gray-200 leading-relaxed font-medium">
                      {item.line}
                    </span>
                    <div
                      className="overflow-hidden transition-all duration-300"
                      style={{
                        maxHeight: expanded === i ? 80 : 0,
                        opacity: expanded === i ? 1 : 0,
                        marginTop: expanded === i ? 6 : 0,
                      }}
                    >
                      <span className="text-[13px] leading-relaxed font-light opacity-85" style={{ color: ORANGE }}>
                        {item.sub}
                      </span>
                    </div>
                  </div>
                  <div
                    className="text-gray-600 text-lg flex-shrink-0 mt-0.5 transition-transform duration-200"
                    style={{ transform: expanded === i ? "rotate(45deg)" : "rotate(0deg)" }}
                  >
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-14">
          <div className="w-8 h-px mx-auto mb-5 opacity-40" style={{ background: ORANGE }} />
          <p className="text-[22px] font-bold text-white leading-tight tracking-tight">
            Knowing why is half the battle.
            <br /><span style={{ color: ORANGE }}>Grunt fights the other half too.</span>
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[11px] font-bold uppercase tracking-[2px] font-mono" style={{ color: YELLOW }}>
              Then Grunt fixes it
            </span>
            <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${YELLOW}33, transparent)` }} />
          </div>

          <div className="grid gap-2.5">
            {fixSteps.map((step, i) => (
              <div
                key={i}
                className="flex gap-4 p-4 rounded-xl items-start"
                style={{
                  background: "rgba(247, 206, 70, 0.03)",
                  border: "1px solid rgba(247, 206, 70, 0.08)",
                }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[13px] font-bold flex-shrink-0 font-mono"
                  style={{
                    background: `linear-gradient(135deg, ${ORANGE}, ${YELLOW})`,
                    color: "#0D0D0D",
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-gray-200 mb-0.5">{step.label}</div>
                  <div className="text-[13px] text-gray-500 leading-relaxed font-light">{step.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 p-5 bg-white/[0.02] rounded-[14px] border border-white/[0.05] grid grid-cols-[1fr_auto_1fr] gap-5 items-center">
            <div className="text-center">
              <div className="text-[11px] text-gray-600 uppercase tracking-[1.5px] font-mono mb-1.5">
                The old way
              </div>
              <div className="text-2xl font-bold text-gray-700 font-mono">$5k-$20k</div>
              <div className="text-xs text-gray-600 mt-1">per month, results in 4-8 weeks</div>
            </div>
            <div className="w-px h-14 bg-white/[0.06]" />
            <div className="text-center">
              <div className="text-[11px] uppercase tracking-[1.5px] font-mono font-bold mb-1.5" style={{ color: ORANGE }}>
                With Grunt
              </div>
              <div className="text-2xl font-bold font-mono" style={{ color: ORANGE }}>Seconds</div>
              <div className="text-xs text-gray-500 mt-1">from diagnosis to deployed fix</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-14">
          <a href="https://app.getgrunt.co/sign-up">
            <Button
              className="rounded-xl px-11 py-4 h-auto text-base font-bold text-[#0D0D0D] hover:scale-[1.02] transition-all duration-200 hover:shadow-[0_8px_32px_rgba(232,152,62,0.3)]"
              style={{ background: `linear-gradient(135deg, ${ORANGE}, ${YELLOW})` }}
            >
              Stop guessing. Start fixing.
            </Button>
          </a>
          <p className="text-[13px] text-gray-600 mt-3.5 font-light">
            Free to install · First diagnosis in minutes
          </p>
        </div>

      </div>

      <FooterGeneral />
    </div>
  );
}