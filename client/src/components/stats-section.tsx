import { useLanguage } from "@/hooks/use-language";

export function StatsSection() {
  const { t } = useLanguage();

  // Dental practice and DSO logos with dental-themed icons
  const logos = [
    {
      name: "Heartland Dental",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      )
    },
    {
      name: "Pacific Dental",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      )
    },
    {
      name: "Aspen Dental",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
        </svg>
      )
    },
    {
      name: "Bright Now! Dental",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z"/>
        </svg>
      )
    },
    {
      name: "Western Dental",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    },
    {
      name: "Great Expressions",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.69 0 3.29-.42 4.69-1.16L21 25l-4.31-4.31C18.58 19.29 20 15.69 20 12c0-4.42-3.58-8-8-8zm-5 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm3 4c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5zm5-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
        </svg>
      )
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
        
        {/* Logos grid */}
        <div className="flex justify-center items-center space-x-12 opacity-60 grayscale">
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="flex items-center space-x-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              {logo.icon}
              <span className="font-medium text-lg">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
