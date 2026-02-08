import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronDown, ChevronLeft, Menu, X, Users, Megaphone, Eye, Cog, Lightbulb, Scale, ShoppingCart } from "lucide-react";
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
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSolutionsExpanded, setMobileSolutionsExpanded] = useState(false);
  const [mobileSalesExpanded, setMobileSalesExpanded] = useState(false);
  const [mobileMarketingExpanded, setMobileMarketingExpanded] = useState(false);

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
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo - Right side for RTL (appears first in source, renders on right due to dir=rtl) */}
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
            {/* Solutions Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsSolutionsDropdownOpen(true)}
              onMouseLeave={() => setIsSolutionsDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 space-x-reverse text-gray-700 hover:text-gray-900 font-medium">
                <span>{t.solutions}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSolutionsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isSolutionsDropdownOpen && (
                <div className="absolute top-full right-0 bg-white rounded-xl shadow-lg border border-gray-200 py-6 px-6 z-50" style={{ width: '720px' }}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* For Sales Teams Column */}
                    <div>
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
                        <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Users className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                        <span className="font-semibold text-sm text-gray-900">{t.forSalesTeams}</span>
                      </div>
                      <div className="space-y-1">
                        <Link href={`${prefix}/sales`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.overview}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.salesOverviewDesc}</div>
                        </Link>
                        <Link href={`${prefix}/sales/how-it-works`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.howItWorks}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.salesHowDesc}</div>
                        </Link>
                        <Link href={`${prefix}/sales/use-cases`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.useCases}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.salesUseCasesDesc}</div>
                        </Link>
                        <Link href={`${prefix}/the-difference`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.theDifference}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.theDifferenceDesc}</div>
                        </Link>
                      </div>
                    </div>

                    {/* For Marketing Teams Column */}
                    <div>
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
                        <div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Megaphone className="w-3.5 h-3.5 text-purple-600" />
                        </div>
                        <span className="font-semibold text-sm text-gray-900">{t.forMarketingTeams}</span>
                      </div>
                      <div className="space-y-1">
                        <Link href={`${prefix}/marketing`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.overview}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.marketingOverviewDesc}</div>
                        </Link>
                        <Link href={`${prefix}/marketing/how-it-works`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.howItWorks}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.marketingHowDesc}</div>
                        </Link>
                        <Link href={`${prefix}/marketing/use-cases`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.useCases}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.marketingUseCasesDesc}</div>
                        </Link>
                        <Link href={`${prefix}/the-difference`} className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.theDifference}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">{t.theDifferenceDesc}</div>
                        </Link>
                      </div>
                    </div>

                    {/* For E-Commerce Column */}
                    <div>
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
                        <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <ShoppingCart className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <span className="font-semibold text-sm text-gray-900">{t.forEcommerce}</span>
                      </div>
                      <div className="space-y-1">
                        <Link href="/ecommerce" className="block px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-sm text-gray-900">{t.overview}</div>
                          <div className="text-xs text-gray-500 leading-relaxed">تحليل سلوكي ذكي للمتاجر الإلكترونية</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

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
            {/* Solutions */}
            <div className="border-b border-gray-100">
              <button 
                onClick={() => setMobileSolutionsExpanded(!mobileSolutionsExpanded)}
                className="flex items-center justify-between w-full py-4"
              >
                <span className="text-2xl font-semibold text-gray-900">{t.solutions}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${mobileSolutionsExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileSolutionsExpanded && (
                <div className="pb-4 pr-2">
                  {/* For Sales Teams */}
                  <div className="border-b border-gray-50">
                    <button 
                      onClick={() => setMobileSalesExpanded(!mobileSalesExpanded)}
                      className="flex items-center justify-between w-full py-3"
                    >
                      <span className="text-lg font-semibold text-gray-900">{t.forSalesTeams}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${mobileSalesExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileSalesExpanded && (
                      <div className="pb-3 pr-2 space-y-1">
                        <Link href={`${prefix}/sales`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.overview}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.salesOverviewDesc}</div>
                        </Link>
                        <Link href={`${prefix}/sales/how-it-works`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.howItWorks}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.salesHowDesc}</div>
                        </Link>
                        <Link href={`${prefix}/sales/use-cases`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.useCases}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.salesUseCasesDesc}</div>
                        </Link>
                        <Link href={`${prefix}/the-difference`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.theDifference}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.theDifferenceDesc}</div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* For Marketing Teams */}
                  <div className="border-b border-gray-50">
                    <button 
                      onClick={() => setMobileMarketingExpanded(!mobileMarketingExpanded)}
                      className="flex items-center justify-between w-full py-3"
                    >
                      <span className="text-lg font-semibold text-gray-900">{t.forMarketingTeams}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${mobileMarketingExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileMarketingExpanded && (
                      <div className="pb-3 pr-2 space-y-1">
                        <Link href={`${prefix}/marketing`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.overview}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.marketingOverviewDesc}</div>
                        </Link>
                        <Link href={`${prefix}/marketing/how-it-works`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.howItWorks}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.marketingHowDesc}</div>
                        </Link>
                        <Link href={`${prefix}/marketing/use-cases`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.useCases}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.marketingUseCasesDesc}</div>
                        </Link>
                        <Link href={`${prefix}/the-difference`} className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">{t.theDifference}</div>
                          <div className="text-sm text-gray-500 mt-0.5">{t.theDifferenceDesc}</div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* For E-Commerce */}
                  <Link 
                    href="/ecommerce" 
                    className="flex items-center justify-between py-3"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="text-lg font-semibold text-gray-900">{t.forEcommerce}</span>
                    <ChevronLeft className="w-4 h-4 text-gray-400" />
                  </Link>
                </div>
              )}
            </div>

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
