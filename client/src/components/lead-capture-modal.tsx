import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles, Lock } from "lucide-react";

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, email: string) => void;
  isLoading?: boolean;
  toolName?: string;
  locale?: "en" | "eg" | "sa";
}

const translations = {
  en: {
    title: "Almost there!",
    description: "Enter your details to unlock this free tool. We'll also send you helpful sales tips.",
    nameLabel: "Full Name",
    namePlaceholder: "John Smith",
    emailLabel: "Email Address",
    emailPlaceholder: "john@company.com",
    button: "Unlock Free Tool",
    privacy: "We respect your privacy. No spam, ever.",
    nameError: "Please enter your full name (first and last)",
    emailError: "Please enter a valid email address",
  },
  eg: {
    title: "خطوة واحدة كمان!",
    description: "دخل بياناتك عشان تستخدم الأداة المجانية دي. هنبعتلك نصايح مفيدة للمبيعات.",
    nameLabel: "الاسم بالكامل",
    namePlaceholder: "أحمد محمد",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "ahmed@company.com",
    button: "افتح الأداة المجانية",
    privacy: "نحن نحترم خصوصيتك. مفيش سبام أبداً.",
    nameError: "من فضلك اكتب اسمك بالكامل (الأول والأخير)",
    emailError: "من فضلك اكتب بريد إلكتروني صحيح",
  },
  sa: {
    title: "خطوة وحدة بس!",
    description: "حط بياناتك عشان تستخدم الأداة المجانية. بنرسلك نصايح مفيدة للمبيعات.",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "محمد عبدالله",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "mohammed@company.com",
    button: "فتح الأداة المجانية",
    privacy: "نحترم خصوصيتك. ما في سبام أبداً.",
    nameError: "الرجاء كتابة اسمك الكامل (الأول والأخير)",
    emailError: "الرجاء كتابة بريد إلكتروني صحيح",
  },
};

function isValidName(name: string): boolean {
  const trimmed = name.trim();
  const parts = trimmed.split(/\s+/);
  return parts.length >= 2 && parts.every(part => part.length >= 2);
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trimmed = email.trim().toLowerCase();
  if (!emailRegex.test(trimmed)) return false;
  const disposableDomains = ["tempmail", "throwaway", "mailinator", "guerrillamail", "10minutemail"];
  return !disposableDomains.some(d => trimmed.includes(d));
}

export function LeadCaptureModal({ isOpen, onClose, onSubmit, isLoading = false, toolName, locale = "en" }: LeadCaptureModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const t = translations[locale];
  const isRTL = locale === "eg" || locale === "sa";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; email?: string } = {};

    if (!isValidName(name)) {
      newErrors.name = t.nameError;
    }
    if (!isValidEmail(email)) {
      newErrors.email = t.emailError;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit(name.trim(), email.trim().toLowerCase());
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`sm:max-w-md ${isRTL ? "rtl" : ""}`} dir={isRTL ? "rtl" : "ltr"}>
        <DialogHeader className={isRTL ? "text-right" : ""}>
          <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <DialogTitle className="font-bold tracking-tight text-xl">{t.title}</DialogTitle>
          </div>
          <DialogDescription className={`pt-2 ${isRTL ? "text-right" : ""}`}>
            {t.description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="lead-name" className={isRTL ? "block text-right" : ""}>{t.nameLabel}</Label>
            <Input
              id="lead-name"
              placeholder={t.namePlaceholder}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={`mt-1 ${errors.name ? "border-red-500" : ""}`}
              dir={isRTL ? "rtl" : "ltr"}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="lead-email" className={isRTL ? "block text-right" : ""}>{t.emailLabel}</Label>
            <Input
              id="lead-email"
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={`mt-1 ${errors.email ? "border-red-500" : ""}`}
              dir="ltr"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <Button type="submit" className="w-full bg-gray-900 hover:bg-gray-800" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {locale === "en" ? "Generating..." : "جاري التحميل..."}
              </>
            ) : (
              <>
                <Sparkles className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                {t.button}
              </>
            )}
          </Button>

          <div className={`flex items-center gap-2 text-xs text-gray-500 justify-center ${isRTL ? "flex-row-reverse" : ""}`}>
            <Lock className="w-3 h-3" />
            <span>{t.privacy}</span>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
