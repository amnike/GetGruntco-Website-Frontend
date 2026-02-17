import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";

type Language = "en" | "ar";

interface LanguageRegionContextType {
  region: Language;
  setRegion: (lang: Language) => void;
  isRTL: boolean;
  regionName: string;
}

const RegionContext = createContext<LanguageRegionContextType | undefined>(undefined);

export function RegionProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();

  const getLangFromPath = (): Language => {
    if (location.startsWith("/ar")) return "ar";
    return "en";
  };

  const [region, setRegionState] = useState<Language>(getLangFromPath);

  useEffect(() => {
    setRegionState(getLangFromPath());
  }, [location]);

  useEffect(() => {
    document.documentElement.dir = region === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = region === "ar" ? "ar" : "en";
  }, [region]);

  const setRegion = (newLang: Language) => {
    let currentPath = location;

    if (currentPath.startsWith("/ar")) {
      currentPath = currentPath.replace(/^\/ar/, "") || "/";
    }

    if (newLang === "ar") {
      const newPath = "/ar" + (currentPath === "/" ? "" : currentPath);
      setLocation(newPath);
    } else {
      setLocation(currentPath);
    }
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        setRegion,
        isRTL: region === "ar",
        regionName: region === "ar" ? "العربية" : "English",
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error("useRegion must be used within a RegionProvider");
  }
  return context;
}
