import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronLeft, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

interface NavbarArProps {
  region: "eg" | "sa";
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

const translations = {
  eg: {
    solutions: "الحلول",
    forSalesTeams: "لفرق المبيعات",
    forMarketingTeams: "لفرق التسويق",
    caseStudies: "قصص النجاح",
    resources: "المصادر",
    freeTools: "أدوات مجانية",
    freeToolsDesc: "مولّدات إيميل وحاسبات ROI وأكتر",
    caseStudiesDesc: "شوف إزاي الشركات بتستخدم Grunt AI",
    overview: "نظرة عامة",
    howItWorks: "إزاي بيشتغل",
    useCases: "حالات الاستخدام",
    salesOverviewDesc: "افهم إزاي Grunt بيساعد فرق المبيعات تلاقي المشترين الجاهزين",
    salesHowDesc: "شرح خطوة بخطوة لعملية وكيل SDR الذكي",
    salesUseCasesDesc: "سيناريوهات حقيقية بتستخدم فيها فرق المبيعات Grunt",
    marketingOverviewDesc: "افهم إزاي Grunt بيساعد فرق التسويق تاخد رؤى حقيقية",
    marketingHowDesc: "شرح خطوة بخطوة لأتمتة أبحاث العملاء",
    marketingUseCasesDesc: "سيناريوهات حقيقية بتستخدم فيها فرق التسويق Grunt",
    getStarted: "ابدأ الآن",
    login: "تسجيل دخول",
    integrations: "التكاملات",
    theDifference: "الفرق",
    theDifferenceDesc: "ليه Grunt مختلف عن باقي الأدوات",
    forEcommerce: "للتجارة الإلكترونية",
  },
  sa: {
    solutions: "الحلول",
    forSalesTeams: "لفرق المبيعات",
    forMarketingTeams: "لفرق التسويق",
    caseStudies: "قصص النجاح",
    resources: "المصادر",
    freeTools: "أدوات مجانية",
    freeToolsDesc: "مولّدات إيميل وحاسبات ROI وأكثر",
    caseStudiesDesc: "شوف كيف الشركات تستخدم Grunt AI",
    overview: "نظرة عامة",
    howItWorks: "كيف يشتغل",
    useCases: "حالات الاستخدام",
    salesOverviewDesc: "افهم كيف Grunt يساعد فرق المبيعات تلقى المشترين الجاهزين",
    salesHowDesc: "شرح خطوة بخطوة لعملية وكيل SDR الذكي",
    salesUseCasesDesc: "سيناريوهات حقيقية تستخدم فيها فرق المبيعات Grunt",
    marketingOverviewDesc: "افهم كيف Grunt يساعد فرق التسويق تاخذ رؤى حقيقية",
    marketingHowDesc: "شرح خطوة بخطوة لأتمتة أبحاث العملاء",
    marketingUseCasesDesc: "سيناريوهات حقيقية تستخدم فيها فرق التسويق Grunt",
    getStarted: "ابدأ الآن",
    login: "تسجيل دخول",
    integrations: "التكاملات",
    theDifference: "الفرق",
    theDifferenceDesc: "ليش Grunt مختلف عن باقي الأدوات",
    forEcommerce: "للتجارة الإلكترونية",
  }
};

export function NavbarAr({ region, onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarArProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = translations[region];
  const prefix = `/${region}`;

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleDemoClick = () => {
    if (location === prefix || location === `${prefix}/`) {
      onScrollToDemo?.();
    } else {
      window.location.href = `${prefix}/#demo-section`;
    }
  };

  return (
    <header 
      className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50" 
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo - Right side for RTL */}
          <div className="flex items-center gap-2 sm:gap-3" dir="ltr">
            <Link href={prefix} className="flex items-center gap-2 sm:gap-3">
              <div className="flex flex-col items-start leading-tight">
                <span className="text-lg sm:text-xl font-bold text-gray-900">جرَنت</span>
                <span className="text-[9px] sm:text-[10px] text-gray-400 font-medium -mt-1">Grunt</span>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
            </Link>
          </div>
          
          {/* Navigation - Center */}
          <div className="hidden md:flex items-center gap-6">
            {/* Overview */}
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">
              {t.overview}
            </Link>

            {/* Case Studies */}
            <Link href={`${prefix}/case-studies`} className="text-gray-700 hover:text-gray-900 font-medium">
              {t.caseStudies}
            </Link>

            {/* Free Tools */}
            <Link href={`${prefix}/tools`} className="text-gray-700 hover:text-gray-900 font-medium">
              {t.freeTools}
            </Link>
          </div>
          
          {/* CTA Buttons - Left side for RTL */}
          <div className="flex items-center gap-2 sm:gap-4" dir="ltr">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=login'}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              {t.login}
            </button>
            <Button 
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              {t.getStarted}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto" dir="rtl">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2 sm:gap-3" dir="ltr">
              <Link href={prefix} className="flex items-center gap-2 sm:gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-lg sm:text-xl font-bold text-gray-900">جرَنت</span>
                  <span className="text-[9px] sm:text-[10px] text-gray-400 font-medium -mt-1">Grunt</span>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
                </div>
              </Link>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gray-700 hover:text-gray-900"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 pt-6 pb-8">
            {/* Overview */}
            <Link 
              href="/" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">{t.overview}</span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Case Studies */}
            <Link 
              href={`${prefix}/case-studies`} 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">{t.caseStudies}</span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Free Tools */}
            <Link 
              href={`${prefix}/tools`} 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">{t.freeTools}</span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Bottom CTA Buttons */}
            <div className="mt-8 space-y-3">
              <button
                onClick={() => { window.location.href = 'https://app.trygrunt.co/login?tab=login'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center font-semibold text-gray-900 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {t.login}
              </button>
              <Button 
                onClick={() => { window.location.href = 'https://app.trygrunt.co/login?tab=signup'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-primary hover:bg-primary/90 text-white rounded-xl"
              >
                {t.getStarted}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
