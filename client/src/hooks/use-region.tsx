import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";

type Region = "en" | "eg" | "sa";

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
  isRTL: boolean;
  regionName: string;
  regionFlag: string;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

const regionInfo: Record<Region, { name: string; flag: string; rtl: boolean }> = {
  en: { name: "North America", flag: "🇺🇸", rtl: false },
  eg: { name: "مصر", flag: "🇪🇬", rtl: true },
  sa: { name: "السعودية", flag: "🇸🇦", rtl: true },
};

export function RegionProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  
  const getRegionFromPath = (): Region => {
    if (location.startsWith("/eg")) return "eg";
    if (location.startsWith("/sa")) return "sa";
    return "en";
  };

  const [region, setRegionState] = useState<Region>(getRegionFromPath);

  useEffect(() => {
    setRegionState(getRegionFromPath());
  }, [location]);

  useEffect(() => {
    document.documentElement.dir = regionInfo[region].rtl ? "rtl" : "ltr";
    document.documentElement.lang = region === "en" ? "en" : "ar";
  }, [region]);

  const setRegion = (newRegion: Region) => {
    const currentPath = location;
    let newPath = currentPath;
    
    if (currentPath.startsWith("/eg")) {
      newPath = currentPath.replace(/^\/eg/, "");
    } else if (currentPath.startsWith("/sa")) {
      newPath = currentPath.replace(/^\/sa/, "");
    }
    
    if (newPath === "" || newPath === "/") {
      newPath = "/";
    }
    
    if (newRegion === "eg") {
      newPath = "/eg" + (newPath === "/" ? "" : newPath);
    } else if (newRegion === "sa") {
      newPath = "/sa" + (newPath === "/" ? "" : newPath);
    }
    
    setLocation(newPath);
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        setRegion,
        isRTL: regionInfo[region].rtl,
        regionName: regionInfo[region].name,
        regionFlag: regionInfo[region].flag,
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
