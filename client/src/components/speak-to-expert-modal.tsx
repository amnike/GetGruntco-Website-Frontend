import { useState, useEffect } from "react";
import { X, ChevronRight } from "lucide-react";

export function SpeakToExpertModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formStep, setFormStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", business: "", hasWebsite: "", goal: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [expertCount, setExpertCount] = useState(() => Math.floor(Math.random() * 3) + 2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (expertCount >= 7) return;
    const delay = Math.random() * 6000 + 4000;
    const t = setTimeout(() => setExpertCount(n => Math.min(n + 1, 7)), delay);
    return () => clearTimeout(t);
  }, [expertCount]);

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!form.business.trim()) errs.business = "Tell us about your business";
    if (!form.hasWebsite) errs.hasWebsite = "Please select an option";
    if (!form.goal) errs.goal = "Please select a goal";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (isMobile && formStep === 1 && validateStep1()) setFormStep(2);
  };

  const handleSubmit = async () => {
    const valid = isMobile ? validateStep2() : (validateStep1() && validateStep2());
    if (!valid) return;
    setSubmitting(true);
    try {
      await fetch("/api/talk-to-expert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (_) {}
    setSubmitting(false);
    setStep(2);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-500">
              {expertCount} expert{expertCount !== 1 ? "s" : ""} available to assist you
            </span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 1 && (
          <div className="px-6 py-6">
            {isMobile && (
              <div className="flex items-center gap-1.5 mb-5">
                <div className={`h-1.5 rounded-full transition-all ${formStep === 1 ? "w-6 bg-gray-900" : "w-3 bg-gray-300"}`} />
                <div className={`h-1.5 rounded-full transition-all ${formStep === 2 ? "w-6 bg-gray-900" : "w-3 bg-gray-300"}`} />
              </div>
            )}

            <h2 className="font-bold text-xl text-gray-900 mb-1">
              {isMobile && formStep === 2 ? "Almost there." : "Let's get you set up right."}
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              {isMobile && formStep === 2 ? "Just a couple more things." : "A few quick questions so we can make the most of your time."}
            </p>

            <div className="flex flex-col gap-4">
              {(!isMobile || formStep === 1) && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Your name</label>
                    <input
                      value={form.name}
                      onChange={e => set("name", e.target.value)}
                      placeholder="Nick"
                      className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Email</label>
                    <input
                      value={form.email}
                      onChange={e => set("email", e.target.value)}
                      placeholder="nick@example.com"
                      type="email"
                      className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
              )}

              {(!isMobile || formStep === 2) && (
                <>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">What kind of business do you run?</label>
                    <input
                      value={form.business}
                      onChange={e => set("business", e.target.value)}
                      placeholder="e.g. dental clinic, clothing brand, real estate agency…"
                      className={`w-full border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent ${errors.business ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.business && <p className="text-[10px] text-red-500 mt-1">{errors.business}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-2">Do you currently have a website?</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["No", "Yes, outdated", "Yes, it's fine"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => set("hasWebsite", opt)}
                          className={`rounded-xl px-3 py-2.5 text-xs font-medium border transition-all ${form.hasWebsite === opt ? "bg-gray-900 text-white border-gray-900" : errors.hasWebsite ? "border-red-300 text-gray-600" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.hasWebsite && <p className="text-[10px] text-red-500 mt-1">{errors.hasWebsite}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-2">What's your main goal right now?</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Get online", "Grow my sales", "Rebrand", "Launch something new"].map(opt => (
                        <button
                          key={opt}
                          onClick={() => set("goal", opt)}
                          className={`rounded-xl px-3 py-2.5 text-xs font-medium border transition-all text-left ${form.goal === opt ? "bg-gray-900 text-white border-gray-900" : errors.goal ? "border-red-300 text-gray-600" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {errors.goal && <p className="text-[10px] text-red-500 mt-1">{errors.goal}</p>}
                  </div>
                </>
              )}
            </div>

            {isMobile && formStep === 1 ? (
              <button
                onClick={handleNext}
                className="w-full mt-6 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 bg-gray-900 text-white hover:bg-gray-800 transition-all"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full mt-6 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-all bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60"
              >
                {submitting ? "Sending…" : <>Speak To Expert <ChevronRight className="w-4 h-4" /></>}
              </button>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col">
            <div className="px-6 py-4">
              <p className="text-sm font-medium text-gray-700">Pick a time that works for you, {form.name}.</p>
              <p className="text-xs text-gray-400 mt-0.5">30 min · Zoom link sent with confirmation</p>
            </div>
            <iframe
              src={`https://calendly.com/nick-getgrunt/schedule-demo?name=${encodeURIComponent(form.name)}&email=${encodeURIComponent(form.email)}&hide_gdpr_banner=1`}
              className="w-full border-0"
              style={{ height: 520 }}
              title="Book a time"
            />
          </div>
        )}
      </div>
    </div>
  );
}
