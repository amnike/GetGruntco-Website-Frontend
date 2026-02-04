import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronDown, Menu, X, Users, Megaphone, Eye, Cog, Lightbulb, Wrench, BookOpen } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

interface NavbarArProps {
  region: "eg" | "sa";
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

const translations = {
  eg: {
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
  },
  sa: {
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
  }
};

export function NavbarAr({ region, onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarArProps) {
  const [location] = useLocation();
  const [isSalesDropdownOpen, setIsSalesDropdownOpen] = useState(false);
  const [isMarketingDropdownOpen, setIsMarketingDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSalesExpanded, setMobileSalesExpanded] = useState(false);
  const [mobileMarketingExpanded, setMobileMarketingExpanded] = useState(false);
  const [mobileResourcesExpanded, setMobileResourcesExpanded] = useState(false);

  const t = translations[region];
  const prefix = `/${region}`;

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
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className="text-lg sm:text-xl font-bold text-gray-900">جرَنت AI</span>
                <span className="text-[9px] sm:text-[10px] text-gray-400 font-medium -mt-1">Grunt</span>
              </div>
            </Link>
          </div>
          
          {/* Navigation - Center */}
          <div className="hidden md:flex items-center gap-6">
            {/* For Sales Teams Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsSalesDropdownOpen(true)}
              onMouseLeave={() => setIsSalesDropdownOpen(false)}
            >
              <Link href={`${prefix}/sales`} className="flex items-center space-x-1 space-x-reverse text-gray-700 hover:text-gray-900 font-medium">
                <span>{t.forSalesTeams}</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              
              {isSalesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href={`${prefix}/sales`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Eye className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.overview}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.salesOverviewDesc}</div>
                    </div>
                  </Link>
                  
                  <Link href={`${prefix}/sales/how-it-works`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Cog className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.howItWorks}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.salesHowDesc}</div>
                    </div>
                  </Link>
                  
                  <Link href={`${prefix}/sales/use-cases`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Lightbulb className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.useCases}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.salesUseCasesDesc}</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* For Marketing Teams Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsMarketingDropdownOpen(true)}
              onMouseLeave={() => setIsMarketingDropdownOpen(false)}
            >
              <Link href={`${prefix}/marketing`} className="flex items-center space-x-1 space-x-reverse text-gray-700 hover:text-gray-900 font-medium">
                <span>{t.forMarketingTeams}</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              
              {isMarketingDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href={`${prefix}/marketing`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Eye className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.overview}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.marketingOverviewDesc}</div>
                    </div>
                  </Link>
                  
                  <Link href={`${prefix}/marketing/how-it-works`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Cog className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.howItWorks}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.marketingHowDesc}</div>
                    </div>
                  </Link>
                  
                  <Link href={`${prefix}/marketing/use-cases`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Lightbulb className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.useCases}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.marketingUseCasesDesc}</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Case Studies */}
            <Link href={`${prefix}/case-studies`} className="text-gray-700 hover:text-gray-900 font-medium">
              {t.caseStudies}
            </Link>

            {/* Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsResourcesDropdownOpen(true)}
              onMouseLeave={() => setIsResourcesDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 space-x-reverse text-gray-700 hover:text-gray-900 font-medium">
                <span>{t.resources}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isResourcesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href={`${prefix}/tools`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <Wrench className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.freeTools}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.freeToolsDesc}</div>
                    </div>
                  </Link>
                  
                  <Link href={`${prefix}/case-studies`} className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center ml-3 mt-0.5">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">{t.caseStudies}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{t.caseStudiesDesc}</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>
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
              onClick={() => window.location.href = 'https://app.trygrunt.co/'}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              {t.login}
            </button>
            <Button 
              onClick={handleDemoClick}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              {t.getStarted}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg" dir="rtl">
          <div className="px-4 py-3 space-y-3">
            {/* For Sales Teams Mobile */}
            <div>
              <button 
                onClick={() => setMobileSalesExpanded(!mobileSalesExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <Users className="w-4 h-4 text-blue-600" />
                  {t.forSalesTeams}
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileSalesExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileSalesExpanded && (
                <div className="pr-6 space-y-2 pb-2">
                  <Link href={`${prefix}/sales`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Eye className="w-4 h-4 text-blue-600" />
                    {t.overview}
                  </Link>
                  <Link href={`${prefix}/sales/how-it-works`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Cog className="w-4 h-4 text-blue-600" />
                    {t.howItWorks}
                  </Link>
                  <Link href={`${prefix}/sales/use-cases`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    {t.useCases}
                  </Link>
                </div>
              )}
            </div>

            {/* For Marketing Teams Mobile */}
            <div>
              <button 
                onClick={() => setMobileMarketingExpanded(!mobileMarketingExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <Megaphone className="w-4 h-4 text-purple-600" />
                  {t.forMarketingTeams}
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileMarketingExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileMarketingExpanded && (
                <div className="pr-6 space-y-2 pb-2">
                  <Link href={`${prefix}/marketing`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Eye className="w-4 h-4 text-purple-600" />
                    {t.overview}
                  </Link>
                  <Link href={`${prefix}/marketing/how-it-works`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Cog className="w-4 h-4 text-purple-600" />
                    {t.howItWorks}
                  </Link>
                  <Link href={`${prefix}/marketing/use-cases`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Lightbulb className="w-4 h-4 text-purple-600" />
                    {t.useCases}
                  </Link>
                </div>
              )}
            </div>
            
            <Link 
              href={`${prefix}/case-studies`} 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.caseStudies}
            </Link>

            {/* Resources Mobile */}
            <div>
              <button 
                onClick={() => setMobileResourcesExpanded(!mobileResourcesExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  {t.resources}
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileResourcesExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileResourcesExpanded && (
                <div className="pr-6 space-y-2 pb-2">
                  <Link href={`${prefix}/tools`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Wrench className="w-4 h-4 text-amber-600" />
                    {t.freeTools}
                  </Link>
                  <Link href={`${prefix}/case-studies`} className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    {t.caseStudies}
                  </Link>
                </div>
              )}
            </div>
            
            <Link 
              href={`${prefix}/integrations`} 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.integrations}
            </Link>
            
            <button
              onClick={() => { window.location.href = 'https://app.trygrunt.co/'; setIsMobileMenuOpen(false); }}
              className="block w-full text-right py-2 text-gray-700 font-medium"
            >
              {t.login}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
