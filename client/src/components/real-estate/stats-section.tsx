import { useLanguage } from "@/hooks/use-language";
import pearlDentalLogo from "@assets/image_1755402244316.png";
import brightonSmilesLogo from "@assets/image_1755402266143.png";
import koppelDentistryLogo from "@assets/image_1755402274658.png";
import dentistreeDentalLogo from "@assets/image_1755402295301.png";

export function RealEstateStatsSection() {
  const { t } = useLanguage();

  // Real estate company logos (using same logos for now, will change later)
  const logos = [
    {
      name: "Premier Realty Group",
      image: pearlDentalLogo
    },
    {
      name: "Coastal Properties", 
      image: brightonSmilesLogo
    },
    {
      name: "Metropolitan Real Estate",
      image: koppelDentistryLogo
    },
    {
      name: "Elite Properties LLC",
      image: dentistreeDentalLogo
    },
    // Duplicate logos for seamless scrolling
    {
      name: "Premier Realty Group",
      image: pearlDentalLogo
    },
    {
      name: "Coastal Properties", 
      image: brightonSmilesLogo
    },
    {
      name: "Metropolitan Real Estate",
      image: koppelDentistryLogo
    },
    {
      name: "Elite Properties LLC",
      image: dentistreeDentalLogo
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