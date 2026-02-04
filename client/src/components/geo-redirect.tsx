import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface GeoData {
  country: string;
  ip: string;
}

export function GeoRedirect() {
  const [, setLocation] = useLocation();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const hasRedirected = sessionStorage.getItem("geo_redirected");
    const userDismissed = localStorage.getItem("geo_redirect_dismissed");
    
    if (hasRedirected || userDismissed) {
      setChecked(true);
      return;
    }

    const currentPath = window.location.pathname;
    
    if (currentPath.startsWith("/eg") || currentPath.startsWith("/sa")) {
      sessionStorage.setItem("geo_redirected", "true");
      setChecked(true);
      return;
    }

    async function detectAndRedirect() {
      try {
        const response = await fetch("https://api.country.is/");
        if (!response.ok) {
          throw new Error("Geo API failed");
        }
        
        const data: GeoData = await response.json();
        const country = data.country?.toUpperCase();
        
        sessionStorage.setItem("geo_redirected", "true");
        sessionStorage.setItem("detected_country", country || "");
        
        if (country === "EG") {
          const newPath = "/eg" + (currentPath === "/" ? "" : currentPath);
          setLocation(newPath);
        } else if (country === "SA") {
          const newPath = "/sa" + (currentPath === "/" ? "" : currentPath);
          setLocation(newPath);
        }
        
        setChecked(true);
      } catch (error) {
        console.log("Geo detection skipped:", error);
        sessionStorage.setItem("geo_redirected", "true");
        setChecked(true);
      }
    }

    detectAndRedirect();
  }, [setLocation]);

  return null;
}

export function useDetectedCountry() {
  const [country, setCountry] = useState<string | null>(null);
  
  useEffect(() => {
    const detected = sessionStorage.getItem("detected_country");
    setCountry(detected);
  }, []);
  
  return country;
}

export function dismissGeoRedirect() {
  localStorage.setItem("geo_redirect_dismissed", "true");
}
