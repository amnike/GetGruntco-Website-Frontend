import { useState, useEffect } from "react";
import { useTypingPlaceholder } from "./use-typing-placeholder";
import { ArrowRight, PartyPopper } from "lucide-react";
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

const GENERATING_LABELS: Record<number, string> = {
  0: "Generating Branding Kit...",
  1: "Generating Logo Options...",
  2: "Generating Website Designs...",
};

const CONTENT_TIMINGS = [3500, 3000, 3000, 3000];
const GENERATING_DURATION = 1400;
const CONGRATS_DURATION = 3500;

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

function CongratsScreen() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
        <PartyPopper className="w-7 h-7 text-emerald-600" />
      </div>
      <div className="text-center space-y-1.5">
        <p className="text-base font-bold text-foreground">Your website is live!</p>
        <p className="text-sm text-muted-foreground">Visit it at</p>
        <a className="text-sm font-semibold text-primary underline underline-offset-2">
          mellowmushroom.com
        </a>
      </div>
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-medium text-emerald-700">Live now</span>
      </div>
    </div>
  );
}

function GeneratingScreen({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8 animate-in fade-in duration-200">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }}
          />
        ))}
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p className="text-xs text-muted-foreground">This usually takes a few seconds</p>
    </div>
  );
}

export default function LogoWebsiteDemo() {
  const typingPlaceholder = useTypingPlaceholder([
    "A pizza restaurant with a funky, bold vibe",
  ], 45);

  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [phase, setPhase] = useState<"content" | "generating" | "congrats">("content");
  const [generatingLabel, setGeneratingLabel] = useState("");

  const [cursorX, setCursorX] = useState(85);
  const [cursorY, setCursorY] = useState(10);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [selected, setSelected] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Content phase timer → generating or congrats
  useEffect(() => {
    if (phase !== "content") return;
    const t = setTimeout(() => {
      if (step < 3) {
        setGeneratingLabel(GENERATING_LABELS[step]);
        setPhase("generating");
      } else {
        setPhase("congrats");
      }
    }, CONTENT_TIMINGS[step]);
    return () => clearTimeout(t);
  }, [step, cycle, phase]);

  // Generating phase timer → advance to next step
  useEffect(() => {
    if (phase !== "generating") return;
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setPhase("content");
    }, GENERATING_DURATION);
    return () => clearTimeout(t);
  }, [phase, step]);

  // Congrats phase timer → loop back
  useEffect(() => {
    if (phase !== "congrats") return;
    const t = setTimeout(() => {
      setStep(0);
      setCycle((c) => c + 1);
      setPhase("content");
    }, CONGRATS_DURATION);
    return () => clearTimeout(t);
  }, [phase]);

  // Cursor sequence for steps 1, 2, 3 (content phase only)
  useEffect(() => {
    if (phase !== "content" || step === 0) {
      setCursorVisible(false);
      setSelected(false);
      setClicking(false);
      return;
    }

    const targets: Record<number, { endX: number; endY: number }> = {
      1: { endX: 30, endY: 42 },
      2: { endX: 22, endY: 55 },
      3: { endX: 22, endY: 52 },
    };

    const { endX, endY } = targets[step] ?? targets[1];

    setCursorX(85);
    setCursorY(10);
    setCursorVisible(false);
    setSelected(false);
    setClicking(false);

    const t1 = setTimeout(() => setCursorVisible(true), 200);
    const t2 = setTimeout(() => { setCursorX(endX); setCursorY(endY); }, 400);
    const t3 = setTimeout(() => setClicking(true), 1100);
    const t4 = setTimeout(() => { setSelected(true); setClicking(false); }, 1300);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [step, cycle, phase]);

  return (
    <div className="flex flex-col h-full overflow-hidden p-4 sm:p-5">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-3">
        {/* Progress */}
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-500 ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        <p className="text-xs font-medium text-muted-foreground">
          {phase === "generating" ? generatingLabel : STEP_LABELS[step]}
        </p>

        {/* Card */}
        <div
          className="relative rounded-xl border border-border bg-background p-4 animate-in fade-in duration-300"
          key={`${step}-${phase}-${cycle}`}
        >
          {/* Generating overlay */}
          {phase === "generating" && <GeneratingScreen label={generatingLabel} />}

          {/* Congrats screen */}
          {phase === "congrats" && <CongratsScreen />}

          {/* Floating cursor — content phase only */}
          {phase === "content" && step > 0 && cursorVisible && (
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
          {phase === "content" && step === 0 && (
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
          {phase === "content" && step === 1 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-3">Pick a color palette for your brand</p>
              {COLOR_PALETTES.map((palette) => {
                const isSelected = selected && palette.id === 1;
                return (
                  <div
                    key={palette.id}
                    className={`relative flex items-center gap-3 rounded-lg p-3 border transition-all duration-300 ${
                      isSelected ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border"
                    }`}
                  >
                    {clicking && palette.id === 1 && <ClickRipple />}
                    <div className="flex gap-1.5">
                      {palette.colors.map((c) => (
                        <div key={c} className="w-7 h-7 rounded-md border border-black/10 flex-shrink-0" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    {isSelected && <span className="ml-auto text-xs font-medium text-primary">Selected</span>}
                  </div>
                );
              })}
            </div>
          )}

          {/* Step 2: logo selection */}
          {phase === "content" && step === 2 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your logo</p>
              <div className="grid grid-cols-2 gap-3">
                {[{ src: logo1, idx: 0 }, { src: logo2, idx: 1 }].map((opt) => {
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
                        <img loading="lazy" decoding="async" src={opt.src} alt={`Logo ${opt.idx + 1}`} className="max-h-full max-w-full object-contain" />
                      </div>
                      {isSelected && <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: website selection */}
          {phase === "content" && step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Choose your website design</p>
              <div className="grid grid-cols-2 gap-3">
                {[{ src: site1, idx: 0 }, { src: site2, idx: 1 }].map((opt) => {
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
                        <img loading="lazy" decoding="async" src={opt.src} alt={`Website ${opt.idx + 1}`} className="w-full h-full object-cover object-top" />
                      </div>
                      {isSelected && <div className="bg-primary/10 text-primary text-center text-xs font-medium py-1">Selected</div>}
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
