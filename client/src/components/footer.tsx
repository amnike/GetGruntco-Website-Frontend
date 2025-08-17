import { useLanguage } from "@/hooks/use-language";
import { MessageSquare } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";
import { StatusModal } from "@/components/status-modal";

interface FooterProps {
  onScrollToIntegrations: () => void;
  onScrollToPricing: () => void;
  onScrollToDemo: () => void;
  onScrollToTestimonials: () => void;
}

export function Footer({ 
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToDemo, 
  onScrollToTestimonials 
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
      ],
    },
    {
      titleKey: "footer-support" as const,
      links: [
        { textKey: "footer-help" as const, href: "#" },
        { textKey: "footer-contact" as const, href: "#" },
        { textKey: "footer-status" as const, href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <MessageSquare className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-bold">{t("brand")}</span>
            </div>
            <p className="text-gray-400">
              {t("footer-description")}
            </p>
          </div>
          
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{t(section.titleKey)}</h4>
              <ul className="space-y-2 text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.textKey === 'footer-contact' ? (
                      <ConsultationModal>
                        <button className="hover:text-white transition-colors duration-200 text-left">
                          {t(link.textKey)}
                        </button>
                      </ConsultationModal>
                    ) : link.textKey === 'footer-status' ? (
                      <StatusModal>
                        <button className="hover:text-white transition-colors duration-200 text-left">
                          {t(link.textKey)}
                        </button>
                      </StatusModal>
                    ) : link.textKey === 'footer-features' ? (
                      <button 
                        onClick={onScrollToIntegrations}
                        className="hover:text-white transition-colors duration-200 text-left"
                      >
                        {t(link.textKey)}
                      </button>
                    ) : link.textKey === 'footer-pricing' ? (
                      <button 
                        onClick={onScrollToPricing}
                        className="hover:text-white transition-colors duration-200 text-left"
                      >
                        {t(link.textKey)}
                      </button>
                    ) : link.textKey === 'footer-demo' ? (
                      <button 
                        onClick={onScrollToDemo}
                        className="hover:text-white transition-colors duration-200 text-left"
                      >
                        {t(link.textKey)}
                      </button>
                    ) : link.textKey === 'footer-integrations' ? (
                      <button 
                        onClick={onScrollToTestimonials}
                        className="hover:text-white transition-colors duration-200 text-left"
                      >
                        {t(link.textKey)}
                      </button>
                    ) : (
                      <a 
                        href={link.href} 
                        className="hover:text-white transition-colors duration-200"
                      >
                        {t(link.textKey)}
                      </a>
                    )}
                  </li>
                ))}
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
          <p>{t("footer-copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
