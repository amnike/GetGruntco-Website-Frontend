import { MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { ConsultationModal } from "@/components/consultation-modal";
import { RegionSwitcher } from "@/components/region-switcher";

interface FooterArProps {
  region: "eg" | "sa";
  onScrollToIntegrations?: () => void;
  onScrollToPricing?: () => void;
  onScrollToDemo?: () => void;
  onScrollToTestimonials?: () => void;
  onScrollToFAQ?: () => void;
}

const translations = {
  eg: {
    tagline: "أدوات ذكاء اصطناعي عشان تساعد شركتك تنمو.",
    solutions: "الحلول",
    realEstate: "العقارات",
    healthcare: "الرعاية الصحية",
    internalAssistant: "المساعد الداخلي",
    resources: "المصادر",
    foundersStory: "قصة المؤسسين",
    caseStudies: "قصص النجاح",
    integrations: "التكاملات",
    scheduleDemo: "احجز عرض تجريبي",
    support: "الدعم",
    speakWithUs: "اتكلم معانا",
    helpCenter: "مركز المساعدة",
    systemsStatus: "حالة الأنظمة",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    allRightsReserved: "جميع الحقوق محفوظة.",
  },
  sa: {
    tagline: "أدوات ذكاء اصطناعي عشان تساعد شركتك تنمو.",
    solutions: "الحلول",
    realEstate: "العقارات",
    healthcare: "الرعاية الصحية",
    internalAssistant: "المساعد الداخلي",
    resources: "المصادر",
    foundersStory: "قصة المؤسسين",
    caseStudies: "قصص النجاح",
    integrations: "التكاملات",
    scheduleDemo: "احجز عرض تجريبي",
    support: "الدعم",
    speakWithUs: "تكلم معنا",
    helpCenter: "مركز المساعدة",
    systemsStatus: "حالة الأنظمة",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    allRightsReserved: "جميع الحقوق محفوظة.",
  }
};

export function FooterAr({ 
  region,
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToDemo, 
  onScrollToTestimonials, 
  onScrollToFAQ 
}: FooterArProps) {
  const t = translations[region];
  const prefix = `/${region}`;

  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1" dir="ltr">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-lg sm:text-xl font-bold">Grunt AI</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">by Move Technologies</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed text-right" dir="rtl">
              {t.tagline}
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">{t.solutions}</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href={`${prefix}/real-estate`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.realEstate}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/health-care`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.healthcare}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/assistant`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.internalAssistant}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">{t.resources}</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href={`${prefix}/founder`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.foundersStory}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/case-studies`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.caseStudies}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/integrations`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.integrations}
                </Link>
              </li>
              <li>
                <ConsultationModal>
                  <button className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200 text-right">
                    {t.scheduleDemo}
                  </button>
                </ConsultationModal>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">{t.support}</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a 
                  href="mailto:nick@getgrunt.co"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  {t.speakWithUs}
                </a>
              </li>
              <li>
                <Link href={`${prefix}/help-center`} className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  {t.helpCenter}
                </Link>
              </li>
              <li>
                <a 
                  href="https://statuspage.incident.io/grunt-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  {t.systemsStatus}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Region Switcher */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <RegionSwitcher />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-6 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap justify-center sm:justify-start items-center space-x-4 sm:space-x-6 space-x-reverse text-xs sm:text-sm text-gray-500">
              <Link href={`${prefix}/privacy`} className="hover:text-gray-300 transition-colors duration-200">
                {t.privacyPolicy}
              </Link>
              <Link href={`${prefix}/terms`} className="hover:text-gray-300 transition-colors duration-200">
                {t.termsOfService}
              </Link>
            </div>
            <div className="text-xs sm:text-sm text-gray-500" dir="ltr">
              © {new Date().getFullYear()} Move Technologies Inc. {t.allRightsReserved}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
