import { useState, useEffect } from "react";
import { useTypingPlaceholder } from "./use-typing-placeholder";
import { ArrowRight } from "lucide-react";
import logo1 from "@assets/image_1774530143044.png";
import logo2 from "@assets/image_1774530179454.png";
import site1 from "@assets/image_1774530271320.png";
import site2 from "@assets/image_1774530415639.png";

const COLOR_PALETTES = [
  { id: 1, colors: ["#4B0082", "#5B2D8E", "#FF00FF", "#E91E90"] },
  { id: 2, colors: ["#E83428", "#000000", "#F6A43A", "#4F8CC3"] },
];

const STEP_LABELS = [
  "Tell us what you need",
  "Choose your brand colors",
  "Choose your logo",
  "Choose your website design",
];

const TIMINGS = [3500, 2500, 2500, 4000];

export default function LogoWebsiteDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "A pizza restaurant with a funky, bold vibe",
    "A premium skincare brand — clean and minimal",
    "A local coffee shop with a cozy, warm feel",
  ], 45);

  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      if (step < 3) setStep((s) => s + 1);
      else { setStep(0); setCycle((c) => c + 1); }
    }, TIMINGS[step]);
    return () => clearTimeout(t);
  }, [step, cycle]);

  return (
    <div className="flex flex-col h-full overflow-hidden p-4 sm:p-6">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-4">
        {/* Progress */}
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-500 ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        <p className="text-xs font-medium text-muted-foreground">{STEP_LABELS[step]}</p>

        <div className="rounded-xl border border-border bg-background p-4 animate-in fade-in duration-300" key={`${step}-${cycle}`}>

          {/* Step 0: typing prompt */}
          {step === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Describe what you need in one sentence</p>
              <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2.5 border-border">
                <div className="flex-1 text-sm text-foreground/70 truncate">
                  {typingPlaceholder}
                  <span className="inline-block w-[2px] h-[1.1em] bg-foreground/30 ml-0.5 align-text-bottom animate-pulse" />
                </div>
              </div>
              <div className="flex justify-end">
                <button className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg">
                  Build it <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 1: brand colors */}
          {step === 1 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Pick a color palette for your brand</p>
              <div className="space-y-2">
                {COLOR_PALETTES.map((palette) => (
                  <div
                    key={palette.id}
                    className={`flex items-center gap-3 rounded-lg p-3 border transition-all cursor-pointer ${
                      palette.id === 1
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border"
                    }`}
                  >
                    <div className="flex gap-1.5">
                      {palette.colors.map((c) => (
                        <div key={c} className="w-7 h-7 rounded-md border border-black/10 flex-shrink-0" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    {palette.id === 1 && (
                      <span className="ml-auto text-xs font-medium text-primary">Selected</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: logo selection */}
          {step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your logo</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: logo1, selected: true },
                  { src: logo2, selected: false },
                ].map((opt, i) => (
                  <div
                    key={i}
                    className={`rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      opt.selected ? "ring-2 ring-primary border-primary" : "border-border"
                    }`}
                  >
                    <div className="bg-white flex items-center justify-center p-3" style={{ aspectRatio: "4/3" }}>
                      <img src={opt.src} alt={`Logo option ${i + 1}`} className="max-h-full max-w-full object-contain" />
                    </div>
                    {opt.selected && (
                      <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: website selection */}
          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your website design</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: site1, selected: true },
                  { src: site2, selected: false },
                ].map((opt, i) => (
                  <div
                    key={i}
                    className={`rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      opt.selected ? "ring-2 ring-primary border-primary" : "border-border"
                    }`}
                  >
                    <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
                      <img src={opt.src} alt={`Website option ${i + 1}`} className="w-full h-full object-cover object-top" />
                    </div>
                    {opt.selected && (
                      <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
