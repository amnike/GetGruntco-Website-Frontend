import { useEffect } from 'react';
import { useLocation } from 'wouter';

declare global {
  interface Window {
    fbq: any;
  }
}

interface FacebookPixelProps {
  pixelId: string;
}

const FacebookPixel = ({ pixelId }: FacebookPixelProps) => {
  const [location] = useLocation();

  useEffect(() => {
    // Initialize Facebook Pixel if not already loaded
    if (!window.fbq) {
      // Facebook Pixel base code
      (function(f: any, b: any, e: any, v: any, n: any, t: any, s: any) {
        if (f.fbq) return;
        n = f.fbq = function() {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js', undefined, undefined, undefined);
    }

    // Initialize pixel with the provided ID only once
    if (!window.fbq._initialized) {
      window.fbq('init', pixelId);
      window.fbq._initialized = true;

      // Add noscript fallback image only once
      const existingNoscript = document.querySelector('noscript[data-facebook-pixel]');
      if (!existingNoscript) {
        const noscriptImg = document.createElement('noscript');
        noscriptImg.setAttribute('data-facebook-pixel', 'true');
        noscriptImg.innerHTML = `<img loading="lazy" decoding="async" height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />`;
        document.head.appendChild(noscriptImg);
      }
    }
  }, [pixelId]);

  // Track page view on location change (SPA navigation)
  useEffect(() => {
    if (window.fbq && window.fbq._initialized) {
      window.fbq('track', 'PageView');
    }
  }, [location]);

  return null;
};

export default FacebookPixel;

// Utility functions
export const generateEventId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const getFacebookCookies = () => {
  const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return undefined;
  };

  return {
    fbp: getCookie('_fbp'),
    fbc: getCookie('_fbc')
  };
};

// Helper functions for tracking specific events
export const trackEvent = (eventName: string, parameters?: any) => {
  if (window.fbq) {
    window.fbq('track', eventName, parameters);
  }
};

export const trackCustomEvent = (eventName: string, parameters?: any) => {
  if (window.fbq) {
    window.fbq('trackCustom', eventName, parameters);
  }
};

export const trackPurchase = (value: number, currency: string = 'USD', parameters?: any) => {
  const eventId = generateEventId();
  const { fbp, fbc } = getFacebookCookies();
  
  if (window.fbq) {
    window.fbq('track', 'Purchase', {
      value: value,
      currency: currency,
      ...parameters
    }, { eventID: eventId });
  }
  
  return { eventId, fbp, fbc };
};

export const trackLead = (parameters?: any) => {
  const eventId = generateEventId();
  const { fbp, fbc } = getFacebookCookies();
  
  if (window.fbq) {
    window.fbq('track', 'Lead', parameters, { eventID: eventId });
  }
  
  return { eventId, fbp, fbc };
};

export const trackInitiateCheckout = (parameters?: any) => {
  const eventId = generateEventId();
  const { fbp, fbc } = getFacebookCookies();
  
  if (window.fbq) {
    window.fbq('track', 'InitiateCheckout', parameters, { eventID: eventId });
  }
  
  return { eventId, fbp, fbc };
};