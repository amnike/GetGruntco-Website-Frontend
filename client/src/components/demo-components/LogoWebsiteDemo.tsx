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

const TIMINGS = [3500, 3000, 3000, 4000];

function CursorSVG() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z" fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ClickRipple() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-6 h-6 rounded-full border-2 border-primary animate-ping opacity-60" />
    </div>
  );
}

export default function LogoWebsiteDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "A pizza restaurant with a funky, bold vibe",
    "A premium skincare brand — clean and minimal",
    "A local coffee shop with a cozy, warm feel",
  ], 45);

  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  // cursor & selection state — reset each time step/cycle changes
  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Step advance timer
  useEffect(() => {
    const t = setTimeout(() => {
      if (step < 3) setStep((s) => s + 1);
      else { setStep(0); setCycle((c) => c + 1); }
    }, TIMINGS[step]);
    return () => clearTimeout(t);
  }, [step, cycle]);

  // Cursor sequence for steps 1, 2, 3
  useEffect(() => {
    if (step === 0) {
      setCursorVisible(false);
      setSelected(false);
      setClicking(false);
      return;
    }

    // Define target positions (% of card width/height) per step
    const targets: Record<number, { startX: number; startY: number; endX: number; endY: number }> = {
      1: { startX: 85, startY: 8,  endX: 30, endY: 42 },  // color palette row 1
      2: { startX: 85, startY: 8,  endX: 22, endY: 55 },  // left logo
      3: { startX: 85, startY: 8,  endX: 22, endY: 52 },  // left website
    };

    const { startX, startY, endX, endY } = targets[step] ?? targets[1];

    setCursorX(startX);
    setCursorY(startY);
    setCursorVisible(false);
    setSelected(false);
    setClicking(false);

    const t1 = setTimeout(() => {
      setCursorVisible(true);
    }, 200);

    const t2 = setTimeout(() => {
      setCursorX(endX);
      setCursorY(endY);
    }, 400);

    const t3 = setTimeout(() => {
      setClicking(true);
    }, 1100);

    const t4 = setTimeout(() => {
      setSelected(true);
      setClicking(false);
    }, 1300);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [step, cycle]);

  return (
    <div className="flex flex-col h-full overflow-hidden p-4 sm:p-5">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-3">
        {/* Progress */}
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-500 ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        <p className="text-xs font-medium text-muted-foreground">{STEP_LABELS[step]}</p>

        {/* Card with cursor overlay */}
        <div className="relative rounded-xl border border-border bg-background p-4 animate-in fade-in duration-300" key={`${step}-${cycle}`}>

          {/* Floating cursor */}
          {step > 0 && cursorVisible && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: `${cursorX}%`,
                top: `${cursorY}%`,
                transition: "left 0.7s cubic-bezier(0.4,0,0.2,1), top 0.7s cubic-bezier(0.4,0,0.2,1)",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
                <CursorSVG />
              </div>
            </div>
          )}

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
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-3">Pick a color palette for your brand</p>
              {COLOR_PALETTES.map((palette) => {
                const isSelected = selected && palette.id === 1;
                return (
                  <div
                    key={palette.id}
                    className={`relative flex items-center gap-3 rounded-lg p-3 border transition-all duration-300 ${
                      isSelected
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border"
                    }`}
                  >
                    {clicking && palette.id === 1 && <ClickRipple />}
                    <div className="flex gap-1.5">
                      {palette.colors.map((c) => (
                        <div key={c} className="w-7 h-7 rounded-md border border-black/10 flex-shrink-0" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    {isSelected && (
                      <span className="ml-auto text-xs font-medium text-primary">Selected</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Step 2: logo selection */}
          {step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your logo</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: logo1, idx: 0 },
                  { src: logo2, idx: 1 },
                ].map((opt) => {
                  const isSelected = selected && opt.idx === 0;
                  return (
                    <div
                      key={opt.idx}
                      className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${
                        isSelected ? "ring-2 ring-primary border-primary" : "border-border"
                      }`}
                    >
                      {clicking && opt.idx === 0 && <ClickRipple />}
                      <div className="bg-white flex items-center justify-center p-3" style={{ aspectRatio: "4/3" }}>
                        <img src={opt.src} alt={`Logo option ${opt.idx + 1}`} className="max-h-full max-w-full object-contain" />
                      </div>
                      {isSelected && (
                        <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: website selection */}
          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your website design</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: site1, idx: 0 },
                  { src: site2, idx: 1 },
                ].map((opt) => {
                  const isSelected = selected && opt.idx === 0;
                  return (
                    <div
                      key={opt.idx}
                      className={`relative rounded-xl overflow-hidden border transition-all duration-300 ${
                        isSelected ? "ring-2 ring-primary border-primary" : "border-border"
                      }`}
                    >
                      {clicking && opt.idx === 0 && <ClickRipple />}
                      <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
                        <img src={opt.src} alt={`Website option ${opt.idx + 1}`} className="w-full h-full object-cover object-top" />
                      </div>
                      {isSelected && (
                        <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
