import { useLanguage } from "@/hooks/use-language";
import knightFrankLogo from "@assets/Knight_Frank_Logo.svg_1755771931789.png";
import remaxLogo from "@assets/REMAX_logo.svg_1755771931789.png";
import royalLePageLogo from "@assets/Royal_LePage_logo.svg_1755771931790.png";
import kellerWilliamsLogo from "@assets/font-Keller-Williams-Logo_1755771943753.jpg";

export function RealEstateStatsSection() {
  const { t } = useLanguage();

  // Leading Real Estate Company Logos
  const logos = [
    {
      name: "Knight Frank",
      image: knightFrankLogo
    },
    {
      name: "RE/MAX", 
      image: remaxLogo
    },
    {
      name: "Royal LePage",
      image: royalLePageLogo
    },
    {
      name: "Keller Williams Realty",
      image: kellerWilliamsLogo
    },
    // Duplicate logos for seamless scrolling
    {
      name: "Knight Frank",
      image: knightFrankLogo
    },
    {
      name: "RE/MAX", 
      image: remaxLogo
    },
    {
      name: "Royal LePage",
      image: royalLePageLogo
    },
    {
      name: "Keller Williams Realty",
      image: kellerWilliamsLogo
    }
  ];

  return (
    <section className="py-16 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-sm font-medium text-gray-500 mb-8">
            Trusted by Leading Real Estate Agencies
          </h3>
        </div>
        
        {/* Scrollable Logos */}
        <div className="relative overflow-hidden">
          <div className="flex animate-continuous-scroll">
            {/* First set of logos */}
            {logos.slice(0, 4).map((logo, index) => (
              <div 
                key={index}
                className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {logos.slice(0, 4).map((logo, index) => (
              <div 
                key={`duplicate-${index}`}
                className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}