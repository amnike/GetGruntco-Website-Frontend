import { useState, useEffect } from "react";

export default function LogoWebsiteDemo() {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timings = [2500, 2500, 2500, 4000];
    const t = setTimeout(() => {
      if (step < 3) setStep((s) => s + 1);
      else { setStep(0); setCycle((c) => c + 1); }
    }, timings[step]);
    return () => clearTimeout(t);
  }, [step, cycle]);

  return (
    <div className="flex flex-col h-full overflow-hidden p-4 sm:p-6 md:p-10">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-4 sm:gap-6">
        <div className="text-center">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">Cacáo Noir</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {["Pick your brand name", "Confirm your colors", "Choose your logo", "Your website is ready"][step]}
          </p>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-500 ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
        <div className="rounded-xl border border-border bg-background p-4 sm:p-5 animate-in fade-in duration-300" key={`${step}-${cycle}`}>
          {step === 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-3">Choose a name for your brand</p>
              {[
                { n: "Cacáo Noir", d: "Dark, sophisticated, artisan", sel: true },
                { n: "Truffle & Co", d: "Premium, crafted, luxurious", sel: false },
                { n: "Velvet Bean", d: "Smooth, natural, elegant", sel: false },
              ].map((opt) => (
                <div key={opt.n} className={`rounded-lg p-3 border transition-all ${opt.sel ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border"}`}>
                  <p className="text-sm font-semibold">{opt.n}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{opt.d}</p>
                </div>
              ))}
            </div>
          )}
          {step === 1 && (
            <div>
              <p className="text-sm text-muted-foreground mb-3">Your brand colors</p>
              <div className="flex gap-2 mt-3">
                {["#3d2b1f", "#c8956c", "#f5e6d3", "#1a1a1a", "#ffffff"].map((c) => (
                  <div key={c} className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg border ${c === "#ffffff" ? "border-border" : "border-black/5"}`} style={{ backgroundColor: c }} />
                ))}
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-semibold">Warm & Luxurious</h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Rich cocoa tones with golden accents — communicates premium craftsmanship</p>
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <p className="text-sm text-muted-foreground mb-3">Choose your logo</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-3">
                {[
                  { bg: "#3d2b1f", c: "#c8956c", sel: true },
                  { bg: "#f5e6d3", c: "#3d2b1f", sel: false },
                  { bg: "#1a1a1a", c: "#c8956c", sel: false },
                  { bg: "#c8956c", c: "#fff", sel: false },
                ].map((l, i) => (
                  <div key={i} className={`aspect-square rounded-xl flex items-center justify-center text-2xl sm:text-3xl font-extrabold transition-all ${l.sel ? "ring-2 ring-primary ring-offset-2" : "border border-border"}`} style={{ backgroundColor: l.bg, color: l.c }}>
                    CN
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <p className="text-sm text-muted-foreground mb-3">Your website is ready</p>
              <div className="h-36 sm:h-44 rounded-xl flex flex-col items-center justify-center gap-2 px-4" style={{ background: "linear-gradient(135deg,#3d2b1f,#5c3d2e)" }}>
                <h2 className="text-lg sm:text-xl font-bold text-white drop-shadow-md">Cacáo Noir</h2>
                <p className="text-[11px] sm:text-xs text-white/80 text-center">Artisan chocolate, crafted for moments worth savoring</p>
              </div>
              <div className="flex gap-2 mt-3 justify-center">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">cacaonoir.com</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">Live</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
