import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronLeft, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import brandMark from "@assets/grunt-en-badge-horizontal_1774278389558.png";

interface NavbarArProps {
  region?: "eg" | "sa";
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

type PanelItem = { href: string; label: string; desc: string; external?: boolean };
type LeftItem = { id: string; label: string; href: string; desc: string };

const startBusinessItems: LeftItem[] = [
  { id: "start-new",          label: "ابدأ مشروعاً جديداً",   href: "/studio",          desc: "شعار، موقع، وخطة نمو — من فكرة واحدة" },
  { id: "sb-market-research", label: "اكتشف فرصاً ربحية",     href: "/market-research", desc: "تعرّف على المنتجات الرائجة ذات الهامش الحقيقي قبل المنافسين" },
  { id: "sb-build-app",       label: "ابنِ تطبيقاً",           href: "/build-an-app",    desc: "موقع وتطبيق بأقل من ٩٩ دولار" },
  { id: "sb-logo-website",    label: "احصل على شعار أو موقع",  href: "/get-logo-website", desc: "أنشئ علامتك التجارية وشعارك وموقعك في ثوانٍ" },
];

const startBusinessPanels: Record<string, PanelItem[]> = {
  "start-new": [
    { href: "/studio",          label: "كيف يعمل",         desc: "شاهد كيف يبني Grunt مشروعك بالكامل من فكرة واحدة" },
    { href: "/the-difference",  label: "ما الفرق",          desc: "ChatGPT يعطيك نصائح. Grunt ينفّذ لك." },
    { href: "https://app.getgrunt.co/", label: "جرّب Studio مجاناً", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "sb-market-research": [
    { href: "/market-research", label: "كيف يعمل",         desc: "شاهد كيف يكتشف Market Research المنتجات الرابحة" },
    { href: "/the-difference",  label: "ما الفرق",          desc: "ChatGPT يعطيك نصائح. Grunt ينفّذ لك." },
    { href: "https://app.getgrunt.co/", label: "جرّب أبحاث السوق", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "sb-build-app": [
    { href: "/build-an-app",    label: "كيف يعمل",         desc: "من الفكرة إلى متجر التطبيقات في دقائق" },
    { href: "/the-difference",  label: "ما الفرق",          desc: "ChatGPT يعطيك نصائح. Grunt ينفّذ لك." },
    { href: "https://app.getgrunt.co/", label: "ابنِ تطبيقي", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "sb-logo-website": [
    { href: "/studio",           label: "كيف يعمل",         desc: "أنشئ علامتك التجارية الكاملة بفكرة واحدة" },
    { href: "/website-difference", label: "ما الفرق",       desc: "لماذا Grunt أفضل من Shopify وWooCommerce" },
    { href: "https://app.getgrunt.co/", label: "ابدأ مجاناً", desc: "لا تحتاج بطاقة ائتمان", external: true },
  ],
};

const startBusinessPanelLabels: Record<string, string> = {
  "start-new":          "مستعد للإطلاق؟",
  "sb-market-research": "لا تعرف ماذا تبيع؟",
  "sb-build-app":       "تحتاج تطبيقاً للموبايل؟",
  "sb-logo-website":    "تحتاج علامة تجارية؟",
};

const growBusinessItems: LeftItem[] = [
  { id: "gb-increase-sales",  label: "زِد مبيعاتك",          href: "/optimize-conversions",  desc: "شاهد كيف يحوّل Grunt الزوار إلى عملاء يدفعون" },
  { id: "gb-build-app",       label: "ابنِ تطبيقاً",           href: "/build-an-app",          desc: "ابنِ تطبيقاً للموبايل بأقل من ٩٩ دولار" },
  { id: "gb-sales-assistant", label: "مساعد مبيعات ٢٤/٧",    href: "/researcher",            desc: "ذكاء اصطناعي يتحدث مع الزوار ويساعد على البيع طوال اليوم" },
  { id: "gb-whatsapp",        label: "مبيعات واتساب",          href: "/product/sales",         desc: "أغلق الصفقات وتابع العملاء على واتساب — تلقائياً" },
  { id: "gb-stores",          label: "للمتاجر الفعلية",        href: "/researcher/enterprise", desc: "نشر Grunt في متجرك لفهم العملاء بشكل أعمق" },
];

const growBusinessPanels: Record<string, PanelItem[]> = {
  "gb-increase-sales": [
    { href: "/optimize-conversions", label: "كيف يعمل",   desc: "شاهد كيف يحوّل Grunt الزوار إلى عملاء" },
    { href: "/why-grunt",            label: "لماذا Grunt", desc: "لماذا تختار الشركات Grunt على غيره" },
    { href: "https://app.getgrunt.co/", label: "جرّبه مجاناً", desc: "ابدأ — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "gb-build-app": [
    { href: "/build-an-app",         label: "كيف يعمل",   desc: "تطبيق بعلامتك التجارية في دقائق" },
    { href: "https://app.getgrunt.co/", label: "ابنِ تطبيقي", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "gb-sales-assistant": [
    { href: "/researcher",           label: "كيف يعمل",   desc: "شاهد كيف يساعدك المساعد على البيع أكثر" },
    { href: "https://app.getgrunt.co/", label: "جرّبه مجاناً", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "gb-whatsapp": [
    { href: "/product/sales",        label: "كيف يعمل",   desc: "شاهد كيف تُغلق مبيعات واتساب الصفقات تلقائياً" },
    { href: "https://app.getgrunt.co/", label: "جرّب مبيعات واتساب", desc: "ابدأ مجاناً — لا تحتاج بطاقة ائتمان", external: true },
  ],
  "gb-stores": [
    { href: "/researcher/enterprise", label: "حل المؤسسات", desc: "نشر Grunt في متجرك الفعلي" },
    { href: "https://calendly.com/nick-getgrunt/schedule-demo", label: "تحدث مع خبير", desc: "تحدث مع فريقنا عن احتياجات متجرك", external: true },
  ],
};

const growBusinessPanelLabels: Record<string, string> = {
  "gb-increase-sales":  "اكسب المزيد من العملاء",
  "gb-build-app":       "تحتاج تطبيقاً للموبايل؟",
  "gb-sales-assistant": "لا تفوّت أي عميل محتمل",
  "gb-whatsapp":        "أغلق صفقات أكثر",
  "gb-stores":          "لديك متجر فعلي؟",
};

function DropdownLink({ item, onClose }: { item: PanelItem; onClose: () => void }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        onClick={onClose}
        className="block py-2 group"
        target={item.href.startsWith("https://calendly") ? "_blank" : undefined}
        rel={item.href.startsWith("https://calendly") ? "noopener noreferrer" : undefined}
      >
        <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
        <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
      </a>
    );
  }
  return (
    <Link href={item.href} onClick={onClose} className="block py-2 group">
      <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
      <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
    </Link>
  );
}

function MobileLink({ item, onClose }: { item: PanelItem; onClose: () => void }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        className="block py-2"
        onClick={onClose}
        target={item.href.startsWith("https://calendly") ? "_blank" : undefined}
        rel={item.href.startsWith("https://calendly") ? "noopener noreferrer" : undefined}
      >
        <span className="text-lg font-medium text-gray-700">{item.label}</span>
        <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
      </a>
    );
  }
  return (
    <Link href={item.href} className="block py-2" onClick={onClose}>
      <span className="text-lg font-medium text-gray-700">{item.label}</span>
      <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
    </Link>
  );
}

function TwoColDropdownRtl({
  isOpen,
  items,
  panels,
  panelLabels,
  activePanel,
  setActivePanel,
  onClose,
}: {
  isOpen: boolean;
  items: LeftItem[];
  panels: Record<string, PanelItem[]>;
  panelLabels: Record<string, string>;
  activePanel: string;
  setActivePanel: (id: string) => void;
  onClose: () => void;
}) {
  if (!isOpen) return null;
  return (
    <div className="absolute top-full right-1/2 translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[620px]" dir="rtl">
      <div className="grid grid-cols-2 gap-0 divide-x divide-gray-100 p-6">
        {/* Right column: main items (first in RTL) */}
        <div className="pl-6">
          <div className="space-y-0.5">
            {items.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setActivePanel(item.id)}
                className={`rounded-lg px-3 py-2.5 cursor-pointer transition-colors ${activePanel === item.id ? "bg-gray-50" : "hover:bg-gray-50/50"}`}
              >
                <Link href={item.href} onClick={onClose} className="block">
                  <span className={`block text-sm font-semibold transition-colors ${activePanel === item.id ? "text-primary" : "text-gray-900"}`}>{item.label}</span>
                  <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
        {/* Left column: panel detail */}
        <div className="pr-6">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {panelLabels[activePanel] ?? ""}
          </span>
          <div className="mt-3 space-y-1">
            {(panels[activePanel] ?? []).map((item) => (
              <DropdownLink key={item.href + item.label} item={item} onClose={onClose} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavbarAr({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarArProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen]   = useState(false);
  const [isMobileStartOpen, setIsMobileStartOpen] = useState(false);
  const [isMobileGrowOpen, setIsMobileGrowOpen]   = useState(false);

  const startRef = useRef<HTMLDivElement>(null);
  const growRef  = useRef<HTMLDivElement>(null);

  const startTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const growTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isGrowOpen,  setIsGrowOpen]  = useState(false);

  const [startPanel, setStartPanel] = useState("start-new");
  const [growPanel,  setGrowPanel]  = useState("gb-increase-sales");

  const openStart = () => { if (startTimer.current) clearTimeout(startTimer.current); setIsStartOpen(true); };
  const closeStart = () => { startTimer.current = setTimeout(() => { setIsStartOpen(false); setStartPanel("start-new"); }, 150); };
  const openGrow  = () => { if (growTimer.current)  clearTimeout(growTimer.current);  setIsGrowOpen(true); };
  const closeGrow = () => { growTimer.current  = setTimeout(() => { setIsGrowOpen(false);  setGrowPanel("gb-increase-sales"); }, 150); };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (startRef.current && !startRef.current.contains(e.target as Node)) { setIsStartOpen(false); setStartPanel("start-new"); }
      if (growRef.current  && !growRef.current.contains(e.target  as Node)) { setIsGrowOpen(false);  setGrowPanel("gb-increase-sales"); }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="rtl">

          {/* Logo — first in DOM = right side in RTL */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center" dir="ltr">
              <img
                loading="eager"
                decoding="async"
                src={brandMark}
                alt="Grunt AI"
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] object-contain object-left"
              />
            </Link>
          </div>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-6">
            {/* ابدأ عملك */}
            <div ref={startRef} className="relative" onMouseEnter={openStart} onMouseLeave={closeStart}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                ابدأ عملك
                <ChevronDown className={`w-4 h-4 transition-transform ${isStartOpen ? "rotate-180" : ""}`} />
              </button>
              <TwoColDropdownRtl
                isOpen={isStartOpen}
                items={startBusinessItems}
                panels={startBusinessPanels}
                panelLabels={startBusinessPanelLabels}
                activePanel={startPanel}
                setActivePanel={setStartPanel}
                onClose={() => setIsStartOpen(false)}
              />
            </div>

            {/* طوّر عملك */}
            <div ref={growRef} className="relative" onMouseEnter={openGrow} onMouseLeave={closeGrow}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                طوّر عملك
                <ChevronDown className={`w-4 h-4 transition-transform ${isGrowOpen ? "rotate-180" : ""}`} />
              </button>
              <TwoColDropdownRtl
                isOpen={isGrowOpen}
                items={growBusinessItems}
                panels={growBusinessPanels}
                panelLabels={growBusinessPanelLabels}
                activePanel={growPanel}
                setActivePanel={setGrowPanel}
                onClose={() => setIsGrowOpen(false)}
              />
            </div>

            <Link href="/pricing" className="text-gray-700 hover:text-gray-900 font-medium">
              الأسعار
            </Link>

            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              قصص العملاء
            </Link>
          </div>

          {/* CTA buttons — last in DOM = left side in RTL */}
          <div className="flex items-center gap-2 sm:gap-4" dir="ltr">
            <Button
              onClick={() => window.location.href = "https://app.getgrunt.co/"}
              size="sm"
              className="bg-[#f7732a] hover:bg-[#e8621a] text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              جرّب مجاناً
            </Button>
            <button
              onClick={() => window.location.href = "https://app.getgrunt.co/"}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              دخول
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto" dir="rtl">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)} dir="ltr">
              <img
                loading="eager"
                decoding="async"
                src={brandMark}
                alt="Grunt AI"
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] object-contain object-left"
              />
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-700 hover:text-gray-900">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 pt-6 pb-8">
            {/* ابدأ عملك */}
            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileStartOpen(!isMobileStartOpen)} className="flex items-center justify-between w-full py-4">
                <div className="text-right">
                  <span className="text-2xl font-semibold text-gray-900">ابدأ عملك</span>
                  <p className="text-sm text-gray-500 mt-0.5">مستعد لإطلاق مشروع جديد؟</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 mr-3 ${isMobileStartOpen ? "rotate-180" : ""}`} />
              </button>
              {isMobileStartOpen && (
                <div className="pb-4 pr-4 space-y-1">
                  {startBusinessItems.map((item) => (
                    <MobileLink key={item.id} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              )}
            </div>

            {/* طوّر عملك */}
            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileGrowOpen(!isMobileGrowOpen)} className="flex items-center justify-between w-full py-4">
                <div className="text-right">
                  <span className="text-2xl font-semibold text-gray-900">طوّر عملك</span>
                  <p className="text-sm text-gray-500 mt-0.5">طوّر مشروعك القائم</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 mr-3 ${isMobileGrowOpen ? "rotate-180" : ""}`} />
              </button>
              {isMobileGrowOpen && (
                <div className="pb-4 pr-4 space-y-1">
                  {growBusinessItems.map((item) => (
                    <MobileLink key={item.id} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              )}
            </div>

            <Link href="/pricing" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">الأسعار</span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </Link>

            <Link href="/case-studies" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">قصص العملاء</span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => { window.location.href = "https://app.getgrunt.co/"; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center font-semibold text-gray-900 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                دخول
              </button>
              <Button
                onClick={() => { window.location.href = "https://app.getgrunt.co/"; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-xl"
              >
                جرّب مجاناً
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
