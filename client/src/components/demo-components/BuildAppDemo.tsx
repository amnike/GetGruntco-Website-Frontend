import { useState, useEffect, type ReactNode, createContext, useContext } from "react";
import { Zap, ArrowRight, Star, CheckCircle2 } from "lucide-react";
import appStoreBadge from "@assets/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917_1774536391457.png";
import googlePlayBadge from "@assets/GetItOnGooglePlay_Badge_Web_color_English_1774536397646.png";
import appStoreBadgeAr from "@assets/Download_on_the_App_Store_Badge_AR_RGB_blk_102417_1774758526730.png";
import googlePlayBadgeAr from "@assets/GetItOnGooglePlay_Badge_Web_color_Arabic-Saudi-Arabia_1774758538267.png";

/* ─── locale context ──────────────────────────────────────── */
const LocaleCtx = createContext<"en" | "ar">("en");

/* convert 0-9 digits to Eastern Arabic numerals ٠١٢٣٤٥٦٧٨٩ */
const toEAr = (s: string | number) =>
  String(s).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/* ─── prompts ─────────────────────────────────────────────── */
const PROMPTS = [
  { text: "rewards loyal coffee shop regulars",  app: "MelloRoast",   tagline: "Loyalty Rewards App",   gradient: "from-amber-500 to-orange-500" },
  { text: "lets my bakery take custom orders",   app: "Sweet & Co.",  tagline: "Custom Order App",      gradient: "from-pink-500 to-rose-600" },
  { text: "quotes home cleaning jobs instantly", app: "CleanPro",     tagline: "Instant Quote App",     gradient: "from-teal-500 to-cyan-600" },
  { text: "lets gym members book classes",       app: "FitZone",      tagline: "Class Booking App",     gradient: "from-violet-500 to-indigo-600" },
];

/* ─── app screens ─────────────────────────────────────────── */

/* Starbucks-inspired coffee loyalty app */
function CoffeeAppScreen() {
  const locale = useContext(LocaleCtx);
  const ar = locale === "ar";
  const DOTS = [0, 16, 40, 60, 100]; /* % positions for 25 / 50 / 150 / 200 / 400 */
  return (
    <div className="flex flex-col h-full bg-white text-gray-900" dir={ar ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="px-3 pt-2.5 pb-1.5 flex items-start justify-between">
        <div>
          <p className="text-[13px] font-bold leading-tight">{ar ? "مرحباً، فاطمة!" : "Good morning, Sarah!"}</p>
          <div className="flex gap-2.5 mt-1">
            <span className="text-[8px] text-gray-500">{ar ? "✉ البريد" : "✉ Inbox"}</span>
            <span className="text-[8px] text-gray-500">{ar ? "📅 السجل" : "📅 History"}</span>
          </div>
        </div>
        <span className="text-gray-300 text-sm mt-0.5">⚙</span>
      </div>

      {/* Star balance */}
      <div className="px-3 pb-1">
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[26px] font-black leading-none">{ar ? toEAr("278") : "278"}</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 mb-0.5" />
          </div>
          <span className="text-[7.5px] text-gray-400 mb-0.5">{ar ? "خيارات المكافآت ∨" : "Rewards options ∨"}</span>
        </div>
        <p className="text-[7.5px] text-gray-400 -mt-0.5">{ar ? "رصيد النجوم" : "Star balance"}</p>

        {/* Track */}
        <div className="relative mt-2 mb-1 h-3 flex items-center">
          <div className="absolute inset-x-0 h-[2px] bg-gray-200 rounded-full" />
          <div className="absolute left-0 h-[2px] w-[57%] bg-amber-400 rounded-full" />
          {DOTS.map((pct, i) => (
            <div key={i}
              className={`absolute w-2 h-2 rounded-full border-2 ${i <= 3 ? "bg-amber-400 border-amber-400" : "bg-white border-gray-300"}`}
              style={{ left: `${pct}%`, transform: "translateX(-50%)" }} />
          ))}
          {/* Current position — green marker */}
          <div className="absolute w-3 h-3 rounded-full bg-[#00704A] border-2 border-white shadow-sm z-10"
            style={{ left: "57%", transform: "translateX(-50%)" }} />
        </div>
        <div className="flex justify-between">
          {["25", "50", "150", "200", "400"].map((n) => (
            <span key={n} className="text-[6.5px] text-gray-400">{ar ? toEAr(n) : n}</span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-2">
          <button className="border border-gray-800 rounded-full px-3 py-0.5 text-[8.5px] font-semibold">{ar ? "التفاصيل" : "Details"}</button>
          <button className="bg-gray-900 text-white rounded-full px-3 py-0.5 text-[8.5px] font-semibold">{ar ? "استبدال" : "Redeem"}</button>
        </div>
      </div>

      {/* Promo card with real photo */}
      <div className="mx-2.5 mt-1 rounded-2xl overflow-hidden relative flex-shrink-0" style={{ height: 68 }}>
        <img loading="lazy" decoding="async"
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"
          className="absolute inset-0 w-full h-full object-cover"
          alt="latte"
        />
        <div className="absolute inset-0 bg-[#1e3932]/80" />
        <span className="absolute top-1.5 left-2 bg-[#00704A] text-white text-[6.5px] font-bold px-1.5 py-0.5 rounded-full">{ar ? "جديد" : "NEW"}</span>
        <div className="absolute inset-0 flex flex-col justify-center pr-3 pl-20">
          <p className="text-white text-[9px] font-black tracking-wider leading-tight uppercase">{ar ? "لحم وشيدر" : "Ham, Cheddar"}</p>
          <p className="text-white text-[9px] font-black tracking-wider leading-none uppercase">{ar ? "وفلفل حار" : "& Peppers"}</p>
          <p className="text-white/60 text-[7px] uppercase tracking-wide mt-0.5">{ar ? "بيض سو فيد" : "Sous Vide Egg Bites"}</p>
        </div>
        {/* Food photo on the left */}
        <img loading="lazy" decoding="async"
          src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=200&q=80"
          className="absolute left-0 top-0 h-full w-20 object-cover"
          alt="food"
        />
      </div>

      {/* Product blurb */}
      <div className="px-3 pt-1.5 flex-1 min-h-0">
        <p className="text-[9.5px] font-bold leading-tight">{ar ? "عجة بالشيدر والفلفل" : "Ode to the Denver Omelette"}</p>
        <p className="text-[7.5px] text-gray-400 mt-0.5 leading-relaxed line-clamp-2">{ar ? "بيض سو فيد بالشيدر والفلفل، غني بالبروتين ونكهات لا تُقاوم." : "Protein-packed Ham, Cheddar & Peppers sous vide egg bites, bursting with classic flavors."}</p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <button className="bg-[#00704A] text-white rounded-full px-2.5 py-0.5 text-[7.5px] font-semibold">{ar ? "التفاصيل" : "Details"}</button>
          <button className="border border-gray-200 text-gray-500 rounded-full px-2.5 py-0.5 text-[7.5px]">{ar ? "الرسائل" : "Messages"}</button>
          <button className="ml-auto bg-[#00704A] text-white rounded-full px-3 py-1 text-[8px] font-bold whitespace-nowrap">{ar ? `دفع - ${toEAr("24")} ر.س` : "Pay - $6.43"}</button>
        </div>
      </div>

      {/* Bottom nav – green active */}
      <div className="flex border-t border-gray-100 bg-white flex-shrink-0">
        {[
          { icon: "★", label: ar ? "الرئيسية" : "Home", active: true },
          { icon: "🃏", label: ar ? "البطاقات" : "Cards" },
          { icon: "☕", label: ar ? "الطلبات" : "Order" },
          { icon: "🎁", label: ar ? "الهدايا" : "Gift" },
          { icon: "🏪", label: ar ? "الفروع" : "Stores" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "text-[#00704A]" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-[#00704A] font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Circular food photo grid — like the Starbucks Food screen */
function BakeryAppScreen() {
  const locale = useContext(LocaleCtx);
  const ar = locale === "ar";
  return (
    <div className="flex flex-col h-full bg-white" dir={ar ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="px-3 pt-2.5 pb-1 flex items-center gap-2 border-b border-gray-100">
        <span className="text-gray-400 text-sm leading-none">‹</span>
        <p className="text-[13px] font-bold text-gray-900">{ar ? "الطعام" : "Food"}</p>
      </div>

      {/* 2×2 circular photo grid */}
      <div className="flex-1 px-2 pt-3 overflow-hidden">
        <div className="grid grid-cols-2 gap-x-2 gap-y-4">
          {[
            { en: "Plain Bagel",        ar: "خبز البيغل",       img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=200&q=80" },
            { en: "Buttery Croissant",  ar: "كرواسان بالزبدة",  img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80" },
            { en: "Blueberry Muffin",   ar: "مافن التوت",        img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=200&q=80" },
            { en: "Banana Walnut Muff", ar: "مافن الموز",        img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
          ].map((item) => (
            <div key={item.en} className="flex flex-col items-center gap-1.5">
              <div className="w-[62px] h-[62px] rounded-full overflow-hidden bg-gray-100 shadow-sm">
                <img loading="lazy" decoding="async" src={item.img} className="w-full h-full object-cover" alt={item.en} />
              </div>
              <p className="text-[8.5px] font-medium text-gray-800 text-center leading-tight">{ar ? item.ar : item.en}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pickup bar */}
      <div className="border-t border-gray-100 px-3 py-1.5 flex items-center justify-between">
        <div>
          <p className="text-[7px] text-gray-400">{ar ? "الاستلام من" : "Pickup at"}</p>
          <p className="text-[9px] font-semibold text-gray-900">{ar ? "فرع المدينة ∨" : "The Metropolis ∨"}</p>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex border-t border-gray-100 bg-white">
        {[
          { icon: "🏠", label: ar ? "الرئيسية" : "Home" },
          { icon: "💳", label: ar ? "الدفع" : "Pay" },
          { icon: "☕", label: ar ? "الطلبات" : "Order", active: true },
          { icon: "🎁", label: ar ? "الهدايا" : "Gift" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "text-[#00704A]" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-[#00704A] font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Cleaning app with hero photo */
function CleaningAppScreen() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hero image */}
      <div className="relative flex-shrink-0" style={{ height: 90 }}>
        <img loading="lazy" decoding="async"
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80"
          className="w-full h-full object-cover"
          alt="clean home"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2 left-3">
          <p className="text-white text-[12px] font-bold leading-tight">Book a Clean</p>
          <p className="text-white/70 text-[8px]">Instant pricing · Same-day available</p>
        </div>
      </div>

      {/* Services */}
      <div className="px-3 pt-2.5 space-y-2 flex-1 overflow-hidden">
        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-wider">Choose a service</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Regular Clean", price: "$60",  sub: "2–3 hrs", active: true },
            { label: "Deep Clean",    price: "$120", sub: "4–5 hrs", active: false },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-2.5 border-2 ${s.active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-100 bg-white"}`}>
              <p className={`text-[9px] font-bold ${s.active ? "text-white" : "text-gray-900"}`}>{s.label}</p>
              <p className={`text-[13px] font-black leading-tight ${s.active ? "text-white" : "text-gray-900"}`}>{s.price}</p>
              <p className={`text-[7.5px] ${s.active ? "text-gray-300" : "text-gray-400"}`}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="space-y-1.5">
          {[
            { icon: "📍", label: "Address", val: "123 Main St, Brooklyn" },
            { icon: "📅", label: "Date", val: "Tomorrow · 10:00 AM" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2 bg-gray-50 rounded-xl px-2.5 py-2">
              <span className="text-sm leading-none">{row.icon}</span>
              <div>
                <p className="text-[7px] text-gray-400">{row.label}</p>
                <p className="text-[9px] font-semibold text-gray-900">{row.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gray-900 rounded-2xl px-3 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-[7.5px] text-gray-400">Your instant quote</p>
            <p className="text-[18px] font-black text-white leading-tight">$60.00</p>
          </div>
          <button className="bg-white text-gray-900 text-[9px] font-black px-3 py-1.5 rounded-xl">Book Now</button>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex border-t border-gray-100 bg-white">
        {[
          { icon: "🏠", label: "Home" },
          { icon: "📋", label: "Book", active: true },
          { icon: "🕐", label: "History" },
          { icon: "👤", label: "Account" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "opacity-100" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-gray-900 font-semibold" : "text-gray-400"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Gym class booking with real photo thumbnails */
function GymAppScreen() {
  return (
    <div className="flex flex-col h-full bg-[#0f0f13] text-white">
      {/* Header */}
      <div className="px-3 pt-2.5 pb-2">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-[9px] text-violet-300 mb-0.5">Wednesday · Mar 26</p>
            <p className="text-[13px] font-bold">Today's Classes</p>
          </div>
          <div className="bg-violet-500/20 border border-violet-400/30 rounded-full px-2 py-0.5 mt-0.5">
            <p className="text-[7.5px] text-violet-300 font-bold">PRO</p>
          </div>
        </div>
        {/* Date strip */}
        <div className="flex gap-1">
          {[{ d: "M", n: "23" }, { d: "T", n: "24" }, { d: "W", n: "25", a: true }, { d: "T", n: "26" }, { d: "F", n: "27" }].map((day) => (
            <div key={day.n} className={`flex-1 rounded-xl py-1.5 flex flex-col items-center ${day.a ? "bg-violet-500" : "bg-white/5"}`}>
              <p className={`text-[7px] ${day.a ? "text-violet-100" : "text-white/30"}`}>{day.d}</p>
              <p className={`text-[9px] font-bold ${day.a ? "text-white" : "text-white/40"}`}>{day.n}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Class cards with real photos */}
      <div className="flex-1 px-3 space-y-2 overflow-hidden">
        {[
          { name: "HIIT Cardio",     time: "9:00 AM",  coach: "Mike R.",  spots: 3,  booked: true,  img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&q=80" },
          { name: "Yoga Flow",       time: "11:30 AM", coach: "Sarah K.", spots: 8,  booked: false, img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=120&q=80" },
          { name: "Strength & Lift", time: "6:00 PM",  coach: "James T.", spots: 12, booked: false, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=120&q=80" },
        ].map((cls) => (
          <div key={cls.name} className={`rounded-2xl border flex items-center gap-0 overflow-hidden ${cls.booked ? "border-violet-500/40" : "border-white/10"}`}>
            {/* Photo thumbnail */}
            <div className="w-14 h-14 flex-shrink-0 relative">
              <img loading="lazy" decoding="async" src={cls.img} className="w-full h-full object-cover" alt={cls.name} />
              <div className={`absolute inset-0 ${cls.booked ? "bg-violet-500/20" : "bg-black/20"}`} />
            </div>
            {/* Info */}
            <div className={`flex-1 min-w-0 px-2.5 py-2 ${cls.booked ? "bg-violet-500/10" : "bg-white/4"}`}>
              <p className="text-[10px] font-bold truncate">{cls.name}</p>
              <p className="text-[7.5px] text-white/40">{cls.time} · {cls.coach}</p>
              <p className={`text-[7.5px] font-semibold mt-0.5 ${cls.spots <= 3 ? "text-rose-400" : "text-white/25"}`}>{cls.spots} spots left</p>
            </div>
            {/* Book btn */}
            <div className={`px-2.5 flex-shrink-0 ${cls.booked ? "bg-violet-500/10" : "bg-white/4"}`}>
              <button className={`text-[8px] font-bold px-2 py-1 rounded-lg ${cls.booked ? "bg-violet-500 text-white" : "bg-white/10 text-white/50"}`}>
                {cls.booked ? "✓ Booked" : "Book"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div className="flex border-t border-white/10 bg-[#111]">
        {[
          { icon: "🏠", label: "Home" },
          { icon: "📅", label: "Classes", active: true },
          { icon: "💪", label: "My Plan" },
          { icon: "👤", label: "Profile" },
        ].map((t) => (
          <div key={t.label} className="flex-1 flex flex-col items-center py-1 gap-0.5">
            <span className={`text-[12px] leading-none ${t.active ? "opacity-100" : "opacity-25"}`}>{t.icon}</span>
            <span className={`text-[6.5px] ${t.active ? "text-violet-400 font-semibold" : "text-white/30"}`}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── phone frame ─────────────────────────────────────────── */
function PhoneFrame({ children }: { children: ReactNode }) {
  const locale = useContext(LocaleCtx);
  return (
    <div className="relative mx-auto bg-white rounded-[22px] border-[2.5px] border-gray-300 shadow-xl overflow-hidden" style={{ width: 180, height: 350 }}>
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-2.5 pb-0.5">
        <span className="text-[8px] font-semibold text-gray-900">{locale === "ar" ? toEAr("9:41") : "9:41"}</span>
        {/* Notch pill */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-[4px] rounded-full bg-gray-200" />
        <div className="flex items-center gap-1">
          {/* Signal bars */}
          <div className="flex items-end gap-[2px]">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-[2.5px] rounded-sm bg-gray-900" style={{ height: h }} />
            ))}
          </div>
          {/* Wifi */}
          <svg width="10" height="9" viewBox="0 0 12 10" fill="none">
            <path d="M6 8.5a1 1 0 100-2 1 1 0 000 2z" fill="#111"/>
            <path d="M2.5 5.5a5 5 0 017 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M0.5 3.5a8 8 0 0111 0" stroke="#111" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {/* Battery */}
          <div className="flex items-center">
            <div className="w-4 h-2 rounded-sm border border-gray-900 relative">
              <div className="absolute inset-[1px] right-[1px] bg-gray-900 rounded-sm" />
            </div>
            <div className="w-[2px] h-1 bg-gray-900 rounded-r-sm -ml-[0.5px]" />
          </div>
        </div>
      </div>
      {/* App content */}
      <div className="absolute inset-0 top-[26px] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/* ─── building overlay ────────────────────────────────────── */
function BuildingView({ prompt, cycleKey }: { prompt: typeof PROMPTS[0]; cycleKey: number }) {
  const locale = useContext(LocaleCtx);
  const [progress, setProgress] = useState(0);
  const steps = locale === "ar"
    ? ["تصميم الشاشات...", "ربط قاعدة البيانات...", "إضافة الإشعارات...", "الاختبار على الجهاز...", "تجميع التطبيق..."]
    : ["Designing screens...", "Wiring up database...", "Adding push alerts...", "Testing on device...", "Packaging app..."];
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    setProgress(0); setStepIdx(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 2.2, 100);
        setStepIdx(Math.min(Math.floor((next / 100) * steps.length), steps.length - 1));
        return next;
      });
    }, 70);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cycleKey]);

  const AppScreen = PROMPT_SCREENS[prompt.app];

  return (
    <div className="flex flex-col items-center gap-2.5 animate-in fade-in duration-300">
      <div className="relative">
        <PhoneFrame>
          <div className={`absolute inset-0 bg-gradient-to-br ${prompt.gradient} opacity-20 transition-opacity duration-500`} />
          <div style={{ opacity: Math.min((progress - 20) / 30, 1), transition: "opacity 0.5s" }} className="h-full">
            <AppScreen />
          </div>
          {/* Build scan line */}
          {progress < 95 && (
            <div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-60"
              style={{ top: `${progress}%`, transition: "top 0.07s linear" }}
            />
          )}
        </PhoneFrame>
        {/* Glow */}
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${prompt.gradient} opacity-20 blur-2xl -z-10 scale-110`} />
      </div>
      {/* Progress */}
      <div className="w-full max-w-[180px] space-y-1.5">
        <div className="flex justify-between items-center">
          <p className="text-xs font-semibold text-foreground">{prompt.app}</p>
          <p className="text-xs font-bold text-muted-foreground">{locale === "ar" ? toEAr(Math.round(progress)) + "٪" : `${Math.round(progress)}%`}</p>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className={`h-full rounded-full bg-gradient-to-r ${prompt.gradient} transition-all duration-[70ms]`}
            style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[10px] text-muted-foreground">{steps[stepIdx]}</p>
      </div>
    </div>
  );
}

/* ─── ready view — just the phone ────────────────────────── */
function ReadyView({ prompt }: { prompt: typeof PROMPTS[0] }) {
  const locale = useContext(LocaleCtx);
  const AppScreen = PROMPT_SCREENS[prompt.app];
  return (
    <div className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-400">
      <div className="relative">
        <PhoneFrame>
          <AppScreen />
        </PhoneFrame>
        <div className={`absolute inset-0 rounded-[22px] bg-gradient-to-br ${prompt.gradient} opacity-25 blur-2xl -z-10 scale-110`} />
        {/* Ready badge */}
        <div className="absolute -top-2 -right-2 bg-emerald-500 rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-semibold text-foreground">{prompt.app} · {prompt.tagline}</p>
        <p className="text-[10px] text-muted-foreground mt-0.5">{locale === "ar" ? "جاهز خلال 90 دقيقة" : "Built in ~90 minutes"}</p>
      </div>
    </div>
  );
}

/* ─── launched view — full panel store screen ─────────────── */
function LaunchedView({ prompt }: { prompt: typeof PROMPTS[0] }) {
  const locale = useContext(LocaleCtx);
  const ar = locale === "ar";
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 gap-5 animate-in fade-in zoom-in-95 duration-500" dir={ar ? "rtl" : "ltr"}>
      {/* Confetti / sparkle burst */}
      <div className="relative flex items-center justify-center">
        <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${prompt.gradient} opacity-15 blur-xl absolute`} />
        <div className="text-5xl leading-none animate-bounce">🎉</div>
      </div>

      {/* Headline */}
      <div className="text-center space-y-1">
        <p className="text-xl font-black text-foreground leading-tight">{ar ? "تطبيقك أصبح مباشراً!" : "Your app is live!"}</p>
        <p className="text-sm font-semibold text-muted-foreground">{prompt.app}</p>
        <p className="text-xs text-muted-foreground">{ar ? "متاح الآن على كلا المتجرين" : "Now available on both stores"}</p>
      </div>

      {/* Store badges — official images */}
      <div className="flex gap-2.5">
        <img loading="lazy" decoding="async" src={ar ? appStoreBadgeAr : appStoreBadge} alt="Download on the App Store" className="h-10 w-auto rounded-lg" />
        <img loading="lazy" decoding="async" src={ar ? googlePlayBadgeAr : googlePlayBadge} alt="Get it on Google Play" className="h-10 w-auto rounded-lg" />
      </div>

      <p className="text-[10px] text-muted-foreground/60">{ar ? "Grunt أرسله بنقرة واحدة" : "Grunt submitted both in one click"}</p>
    </div>
  );
}

/* ─── cursor ──────────────────────────────────────────────── */
function CursorSVG() {
  return (
    <svg width="18" height="22" viewBox="0 0 16 20" fill="none">
      <path d="M1 1L1 15L4.5 11L7.5 17.5L9.5 16.5L6.5 10H11L1 1Z"
        fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── prompt screen map (defined after components) ───────── */
const PROMPT_SCREENS: Record<string, () => JSX.Element> = {
  "MelloRoast":  CoffeeAppScreen,
  "Sweet & Co.": BakeryAppScreen,
  "CleanPro":    CleaningAppScreen,
  "FitZone":     GymAppScreen,
  "BrewPass":    CoffeeAppScreen,
  "CafeBoost":   CoffeeAppScreen,
};

/* ─── typing hook ─────────────────────────────────────────── */
function useOneShotTyping(text: string, speed = 42, key = 0) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let cancelled = false;
    let i = 0;
    const tick = () => {
      if (cancelled) return;
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) setTimeout(tick, speed + Math.random() * 25);
    };
    const t = setTimeout(tick, 350);
    return () => { cancelled = true; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return displayed;
}

/* ─── phases ──────────────────────────────────────────────── */
type Phase = "typing" | "clicking" | "building" | "ready" | "launched";
const PHASE_ORDER: Phase[] = ["typing", "clicking", "building", "ready", "launched"];
const PHASE_DURATIONS: Record<Phase, number> = {
  typing:   3200,
  clicking: 1300,
  building: 4000,
  ready:    2800,
  launched: 3000,
};

/* ─── main component ──────────────────────────────────────── */
type PromptItem = { text: string; app: string; tagline: string; gradient: string };

export default function BuildAppDemo({ prompts: customPrompts, locale = "en" }: { prompts?: PromptItem[]; locale?: "en" | "ar" } = {}) {
  const activePrompts = customPrompts ?? PROMPTS;
  const [phase, setPhase]       = useState<Phase>("typing");
  const [promptIdx, setPromptIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const prompt = activePrompts[promptIdx % activePrompts.length];
  const typingText = useOneShotTyping(prompt.text, 42, cycleKey);

  const [cursorX, setCursorX] = useState(50);
  const [cursorY, setCursorY] = useState(40);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    if (phase === "clicking") {
      setCursorVisible(true);
      setCursorX(50); setCursorY(20);
      const t1 = setTimeout(() => { setCursorX(50); setCursorY(75); }, 150);
      const t2 = setTimeout(() => setClicking(true), 850);
      const t3 = setTimeout(() => { setClicking(false); setCursorVisible(false); }, 1100);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else {
      setCursorVisible(false); setClicking(false);
    }
  }, [phase, cycleKey]);

  useEffect(() => {
    const t = setTimeout(() => {
      const idx = PHASE_ORDER.indexOf(phase);
      if (idx < PHASE_ORDER.length - 1) {
        setPhase(PHASE_ORDER[idx + 1]);
      } else {
        setPromptIdx((p) => (p + 1) % activePrompts.length);
        setCycleKey((k) => k + 1);
        setPhase("typing");
      }
    }, PHASE_DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, cycleKey]);

  const showPhone    = phase === "building" || phase === "ready";
  const showLaunched = phase === "launched";

  const ar = locale === "ar";
  return (
    <LocaleCtx.Provider value={locale}>
    <div className="bg-background h-full overflow-hidden relative" dir={ar ? "rtl" : "ltr"}>

      {/* ── INPUT VIEW ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-6 gap-6 transition-all duration-500 ${showPhone || showLaunched ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"}`}>
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-medium">
            <Zap className="w-3 h-3" />
            {ar ? "جاهز خلال 90 دقيقة" : "Built in ~90 minutes"}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{ar ? "ابنِ تطبيقك" : "Build Your App"}</h1>
          <p className="text-muted-foreground text-sm">{ar ? "صف ما يحتاجه مشروعك. Grunt سيبنيه." : "Describe what your business needs. Grunt will build it."}</p>
        </div>

        <div className="w-full max-w-xs space-y-3 relative">
          <div className="text-center">
            <p className="text-sm font-medium text-foreground mb-3">{ar ? "أريد بناء تطبيق يقوم بـ" : "I want to build an app that"}</p>
            <div className="relative pb-3">
              <p className="text-base font-semibold text-center text-muted-foreground min-h-[1.5rem]">
                {typingText}
                {phase === "typing" && (
                  <span className="inline-block w-[2px] h-[1em] bg-muted-foreground/50 ml-0.5 align-text-bottom animate-pulse" />
                )}
              </p>
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r ${prompt.gradient}`} />
            </div>
          </div>

          {/* Floating cursor */}
          {cursorVisible && (
            <div className="absolute pointer-events-none z-10"
              style={{
                left: `${cursorX}%`, top: `${cursorY}%`,
                transition: "left 0.55s cubic-bezier(0.4,0,0.2,1), top 0.55s cubic-bezier(0.4,0,0.2,1)",
                transform: "translate(-50%, -50%)",
              }}>
              <div className={`transition-transform duration-75 ${clicking ? "scale-75" : "scale-100"}`}>
                <CursorSVG />
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <button className={`h-11 px-8 text-sm bg-gradient-to-r ${prompt.gradient} text-white shadow-lg rounded-xl inline-flex items-center gap-2 font-semibold transition-transform duration-75 ${clicking ? "scale-95" : "scale-100"}`}>
              {ar ? "ابنِ تطبيقي" : "Build My App"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── PHONE VIEW (building + ready) ── */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center px-4 py-4 transition-all duration-500 ${showPhone ? "opacity-100" : "opacity-0 pointer-events-none translate-y-4"}`}>
        <div key={`${phase}-${cycleKey}`} className="w-full flex flex-col items-center gap-4">
          {phase === "building" && <BuildingView prompt={prompt} cycleKey={cycleKey} />}
          {phase === "ready"    && <ReadyView prompt={prompt} />}
        </div>
      </div>

      {/* ── LAUNCHED VIEW (its own full panel) ── */}
      <div className={`absolute inset-0 transition-all duration-500 ${showLaunched ? "opacity-100" : "opacity-0 pointer-events-none scale-95"}`}>
        {showLaunched && <LaunchedView key={`launched-${cycleKey}`} prompt={prompt} />}
      </div>

    </div>
    </LocaleCtx.Provider>
  );
}
