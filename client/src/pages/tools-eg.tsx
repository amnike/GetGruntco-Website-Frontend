import { useState, useMemo, useRef, useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Link } from "wouter";
import { ArrowLeft, Mail, MessageSquare, TrendingUp, Calculator, Target, FileText, Sparkles, Store, Building2, Palette, Lightbulb, Users, Search, Filter, ChevronDown, Check } from "lucide-react";

const categories = [
  { id: "all", label: "كل الأدوات" },
  { id: "ai", label: "بالذكاء الاصطناعي" },
  { id: "templates", label: "قوالب" },
  { id: "calculators", label: "حاسبات" },
  { id: "business", label: "أعمال" },
  { id: "sales", label: "مبيعات وتسويق" },
];

const tools = [
  {
    id: "shopify-fix",
    icon: Store,
    title: "صلّح متجر شوبيفاي بتاعك",
    description: "خد توصيات بالذكاء الاصطناعي عشان تحسّن معدلات التحويل وتجربة المستخدم في متجرك.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-orange-100",
    iconColor: "text-orange-600",
    category: ["ai", "business"],
  },
  {
    id: "business-name",
    icon: Building2,
    title: "مولّد اسم الشركة",
    description: "اعمل أسماء شركات مبتكرة وسهلة الحفظ مناسبة لصناعتك ورؤية البراند بتاعك.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-indigo-100",
    iconColor: "text-indigo-600",
    category: ["ai", "business"],
  },
  {
    id: "logo-generator",
    icon: Palette,
    title: "مولّد أفكار اللوجو",
    description: "خد أفكار لوجو فورية وتصميمات للبراند بتاعك مع ألوان وخطوط مقترحة.",
    badge: "أداة مجانية",
    color: "bg-pink-100",
    iconColor: "text-pink-600",
    category: ["business"],
  },
  {
    id: "business-plan",
    icon: FileText,
    title: "مولّد خطة العمل",
    description: "اعمل خطة عمل شاملة مع تحليل السوق والاستراتيجية والتوقعات المالية.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-cyan-100",
    iconColor: "text-cyan-600",
    category: ["ai", "business"],
  },
  {
    id: "business-idea",
    icon: Lightbulb,
    title: "مولّد أفكار المشاريع",
    description: "خد أفكار مشاريع مخصصة بناءً على مهاراتك واهتماماتك والموارد المتاحة ليك.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-yellow-100",
    iconColor: "text-yellow-600",
    category: ["ai", "business"],
  },
  {
    id: "consultation",
    icon: Users,
    title: "استشارة مجانية للأعمال",
    description: "احجز جلسة استراتيجية مجانية لمدة ٣٠ دقيقة مع خبراء نمو الأعمال بتوعنا.",
    badge: "جلسة مجانية",
    color: "bg-teal-100",
    iconColor: "text-teal-600",
    category: ["business"],
  },
  {
    id: "cold-email",
    icon: Mail,
    title: "مولّد الإيميلات الباردة",
    description: "اعمل إيميلات باردة شخصية بتجيب ردود. حط تفاصيل العميل المحتمل وعرض القيمة بتاعك.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    category: ["ai", "sales"],
  },
  {
    id: "whatsapp-templates",
    icon: MessageSquare,
    title: "قوالب رسائل واتساب",
    description: "قوالب رسائل واتساب جاهزة للمبيعات والمتابعات والتفاعل مع العملاء.",
    badge: "قوالب مجانية",
    color: "bg-green-100",
    iconColor: "text-green-600",
    category: ["templates", "sales"],
  },
  {
    id: "sales-pitch",
    icon: TrendingUp,
    title: "مولّد عروض المبيعات",
    description: "اعمل عروض مبيعات مقنعة مخصصة لمنتجك وجمهورك المستهدف في ثواني.",
    badge: "بالذكاء الاصطناعي",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
    category: ["ai", "sales"],
  },
  {
    id: "follow-up",
    icon: FileText,
    title: "مُنشئ تسلسلات المتابعة",
    description: "ابني تسلسلات متابعة فعالة بترعى العملاء المحتملين وتقفل صفقات أكتر.",
    badge: "قوالب مجانية",
    color: "bg-amber-100",
    iconColor: "text-amber-600",
    category: ["templates", "sales"],
  },
  {
    id: "roi-calculator",
    icon: Calculator,
    title: "حاسبة عائد الاستثمار للمبيعات",
    description: "احسب العائد المحتمل على الاستثمار من حملات المبيعات والتسويق بتاعتك.",
    badge: "حاسبة",
    color: "bg-emerald-100",
    iconColor: "text-emerald-600",
    category: ["calculators", "sales"],
  },
  {
    id: "lead-scoring",
    icon: Target,
    title: "حاسبة تقييم العملاء المحتملين",
    description: "قيّم ورتّب العملاء المحتملين بتوعك حسب السلوك والديموغرافيا والتفاعل.",
    badge: "حاسبة",
    color: "bg-rose-100",
    iconColor: "text-rose-600",
    category: ["calculators", "sales"],
  },
];

export default function ToolsPageEg() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleCategory = (categoryId: string) => {
    if (categoryId === "all") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories(prev => 
        prev.includes(categoryId) 
          ? prev.filter(c => c !== categoryId)
          : [...prev, categoryId]
      );
    }
  };

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch = 
        tool.title.includes(searchQuery) ||
        tool.description.includes(searchQuery);
      
      const matchesCategory = 
        selectedCategories.length === 0 || 
        selectedCategories.some(cat => tool.category.includes(cat));
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategories]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      {/* Hero */}
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-gray-600">أدوات مجانية ١٠٠٪</span>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            أدوات مجانية تساعد
            <span className="block text-gray-400 italic">بزنسك ينمو</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            وفّر وقتك مع الأدوات المجانية دي اللي هترفع أداءك اليومي. مش محتاج تسجيل.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="pb-8 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="ابحث في الأدوات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-right"
              />
            </div>
            
            {/* Category Filter Dropdown */}
            <div className="relative" ref={filterRef}>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span className="font-medium">فلتر حسب</span>
                {selectedCategories.length > 0 && (
                  <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">
                    {selectedCategories.length}
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? "rotate-180" : ""}`} />
              </button>
              
              {isFilterOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  {categories.filter(c => c.id !== "all").map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className="flex items-center justify-between w-full px-4 py-2.5 text-right text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm">{cat.label}</span>
                      {selectedCategories.includes(cat.id) && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </button>
                  ))}
                  {selectedCategories.length > 0 && (
                    <>
                      <div className="border-t border-gray-100 my-1" />
                      <button
                        onClick={() => setSelectedCategories([])}
                        className="w-full px-4 py-2 text-right text-sm text-primary hover:bg-gray-50 transition-colors"
                      >
                        امسح كل الفلاتر
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Results count */}
          <div className="mt-4 text-sm text-gray-500">
            بيظهر {filteredTools.length} من {tools.length} أداة
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          {filteredTools.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link key={tool.id} href={`/eg/tools/${tool.id}`}>
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-300 hover:shadow-lg transition-all cursor-pointer group h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 ${tool.color} rounded-xl flex items-center justify-center`}>
                          <Icon className={`w-6 h-6 ${tool.iconColor}`} />
                        </div>
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                          {tool.badge}
                        </span>
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {tool.description}
                      </p>
                      <div className="flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                        <span>جرّبها مجاناً</span>
                        <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">مفيش أدوات</h3>
              <p className="text-gray-600">جرّب تعدّل البحث أو الفلتر</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategories([]); }}
                className="mt-4 text-primary font-medium hover:underline"
              >
                امسح كل الفلاتر
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-white mb-6">
            محتاج قوة أكتر؟
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            جرَنت بيأتمت كل عمليات المبيعات والتسويق بتاعتك على نطاق واسع. اكتشف المشترين الجاهزين المختبئين في قائمة العملاء بتاعتك.
          </p>
          <Link href="/eg/sales">
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              اعرف أكتر عن جرَنت
            </button>
          </Link>
        </div>
      </section>

      <FooterAr region="eg" />
    </div>
  );
}
