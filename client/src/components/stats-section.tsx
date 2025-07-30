import { useLanguage } from "@/hooks/use-language";

export function StatsSection() {
  const { t } = useLanguage();

  // Dental clinic and healthcare company names
  const companies = [
    "SmileDirect",
    "Aspen Dental",
    "Pacific Dental",
    "Bright Dental",
    "Delta Dental",
    "ClearChoice",
    "Gentle Dental",
    "Western Dental",
    "Heartland Dental",
    "Great Expressions",
    "Comfort Dental",
    "Coast Dental",
    "Affordable Dentures",
    "Sage Dental",
    "Liberty Dental"
  ];

  return (
    <section className="py-16 bg-gray-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-lg font-semibold text-gray-600 mb-6">
            {t("trusted-by-title")}
          </h3>
        </div>
        
        {/* Scrolling logos container */}
        <div className="relative">
          <div className="flex space-x-12 items-center" style={{
            animation: 'scroll 30s linear infinite'
          }}>
            {/* First set of logos */}
            {companies.map((company, index) => (
              <div 
                key={`first-${index}`}
                className="flex-shrink-0 text-gray-400 font-semibold text-lg whitespace-nowrap"
              >
                {company}
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {companies.map((company, index) => (
              <div 
                key={`second-${index}`}
                className="flex-shrink-0 text-gray-400 font-semibold text-lg whitespace-nowrap"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `
      }} />
    </section>
  );
}
