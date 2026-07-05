// Google Analytics 4 Configuration
export const GA_MEASUREMENT_ID = "G-G8NNCE2E4V";

// Check if user has accepted analytics cookies
export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  const consent = localStorage.getItem("cookieConsent");
  return consent === "accepted";
}

// Initialize Google Analytics
export function initGA() {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;

  // Load gtag script if not already loaded
  if (!window.gtag) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: window.location.pathname,
      anonymize_ip: true, // GDPR compliance
    });
  }
}

// Track page views
export function trackPageView(url: string) {
  if (!hasAnalyticsConsent() || !window.gtag) return;

  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
}

// Track custom events
export function trackEvent(
  action: string,
  category: string,
  label?: string,
  value?: number,
) {
  if (!hasAnalyticsConsent() || !window.gtag) return;

  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
}

// Disable analytics (for declined consent)
export function disableGA() {
  if (typeof window === "undefined") return;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
}

// Type augmentation for gtag
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    [key: string]: any;
  }
}
