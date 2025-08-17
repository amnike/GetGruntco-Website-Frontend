import { useLanguage } from "@/hooks/use-language";
import pearlDentalLogo from "@assets/image_1755402244316.png";
import brightonSmilesLogo from "@assets/image_1755402266143.png";
import koppelDentistryLogo from "@assets/image_1755402274658.png";
import dentistreeDentalLogo from "@assets/image_1755402295301.png";

export function StatsSection() {
  const { t } = useLanguage();

  // Dental clinic logos
  const logos = [
    {
      name: "Pearl Dental Clinic",
      image: pearlDentalLogo
    },
    {
      name: "Brighton Smiles Clinic", 
      image: brightonSmilesLogo
    },
    {
      name: "Koppel Dentistry",
      image: koppelDentistryLogo
    },
    {
      name: "Dentistree Dental Clinic",
      image: dentistreeDentalLogo
    },
    // Duplicate logos for seamless scrolling
    {
      name: "Pearl Dental Clinic",
      image: pearlDentalLogo
    },
    {
      name: "Brighton Smiles Clinic", 
      image: brightonSmilesLogo
    },
    {
      name: "Koppel Dentistry",
      image: koppelDentistryLogo
    },
    {
      name: "Dentistree Dental Clinic",
      image: dentistreeDentalLogo
    }
  ];

  return (
    <section className="py-16 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-sm font-medium text-gray-500 mb-8">
            {t("trusted-by-title")}
          </h3>
        </div>
        
        {/* Scrollable Logos */}
        <div className="relative overflow-hidden">
          <div className="flex animate-continuous-scroll">
            {/* First set of logos */}
            <div className="flex space-x-8 lg:space-x-12 flex-shrink-0">
              {logos.slice(0, 4).map((logo, index) => (
                <div 
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 px-4"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex space-x-8 lg:space-x-12 flex-shrink-0">
              {logos.slice(0, 4).map((logo, index) => (
                <div 
                  key={`duplicate-${index}`}
                  className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 px-4"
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
        

      </div>
    </section>
  );
}
