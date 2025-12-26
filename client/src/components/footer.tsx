import { useLanguage } from "@/hooks/use-language";
import { MessageSquare } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";
import { StatusModal } from "@/components/status-modal";

interface FooterProps {
  onScrollToIntegrations: () => void;
  onScrollToPricing: () => void;
  onScrollToDemo: () => void;
  onScrollToTestimonials: () => void;
  onScrollToFAQ: () => void;
}

interface FooterLink {
  textKey?: keyof typeof import("@/lib/translations").translations.en;
  text?: string;
  href: string;
}

export function Footer({ 
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToDemo, 
  onScrollToTestimonials,
  onScrollToFAQ
}: FooterProps) {
  const { t } = useLanguage();

  const footerSections = [
    {
      titleKey: "footer-product" as const,
      links: [
        { textKey: "footer-features" as const, href: "#" },
        { textKey: "footer-pricing" as const, href: "#" },
        { textKey: "footer-demo" as const, href: "#" },
        { textKey: "footer-integrations" as const, href: "#" },
        { text: "Become Reseller", href: "/resellers" },
      ] as FooterLink[],
    },
    {
      titleKey: "footer-support" as const,
      links: [
        { textKey: "footer-help" as const, href: "#" },
        { textKey: "footer-contact" as const, href: "#" },
        { textKey: "footer-status" as const, href: "https://statuspage.incident.io/grunt-ai" },
      ] as FooterLink[],
    },
  ];

  return (
    <footer className="bg-gray-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4" dir="ltr">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-lg sm:text-xl font-bold">Grunt AI</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">by Move Technologies</span>
              </div>
            </div>
            <p className="text-gray-400">
              {t("footer-description")}
            </p>
          </div>
          
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{t(section.titleKey)}</h4>
              <ul className="space-y-2 text-gray-400">
                {section.links.map((link, linkIndex) => {
                  const handleLinkClick = () => {
                    switch (link.textKey) {
                      case 'footer-features':
                        onScrollToIntegrations();
                        break;
                      case 'footer-pricing':
                        onScrollToPricing();
                        break;
                      case 'footer-demo':
                        onScrollToDemo();
                        break;
                      case 'footer-integrations':
                        onScrollToTestimonials();
                        break;
                      case 'footer-help':
                        onScrollToFAQ();
                        break;
                    }
                  };

                  return (
                    <li key={linkIndex}>
                      {link.textKey === 'footer-contact' ? (
                        <ConsultationModal>
                          <button className="hover:text-white transition-colors duration-200 text-left">
                            {t(link.textKey)}
                          </button>
                        </ConsultationModal>
                      ) : link.textKey === 'footer-status' ? (
                        <a 
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-white transition-colors duration-200"
                        >
                          {t(link.textKey)}
                        </a>
                      ) : link.text && link.href ? (
                        <a 
                          href={link.href} 
                          className="hover:text-white transition-colors duration-200"
                        >
                          {link.text}
                        </a>
                      ) : ['footer-features', 'footer-pricing', 'footer-demo', 'footer-integrations', 'footer-help'].includes(link.textKey || '') ? (
                        <button 
                          onClick={handleLinkClick}
                          className="hover:text-white transition-colors duration-200 text-left"
                        >
                          {link.textKey && t(link.textKey)}
                        </button>
                      ) : (
                        <a 
                          href={link.href} 
                          className="hover:text-white transition-colors duration-200"
                        >
                          {link.textKey ? t(link.textKey) : link.text}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          
          <div>
            <h4 className="font-semibold mb-4">{t("footer-contact-title")}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{t("footer-email")}</li>
              <li>{t("footer-phone")}</li>
              <li>{t("footer-address")}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-12 pt-8 text-center text-gray-400">
          <p dir="ltr">© {new Date().getFullYear()} Move Technologies Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
