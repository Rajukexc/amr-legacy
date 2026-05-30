const GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID ||
  import.meta.env.VITE_FIREBASE_MEASUREMENT_ID;

const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID;
const GOOGLE_ADS_CONVERSION_LABEL =
  import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL;

let initialized = false;

function loadGtagScript() {
  if (document.querySelector('script[data-google-ads="true"]')) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID || GOOGLE_ADS_ID}`;
  script.dataset.googleAds = "true";
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
  window.gtag("js", new Date());
}

export function initGoogleAds() {
  if (typeof window === "undefined" || initialized) return;
  if (!GA_MEASUREMENT_ID && !GOOGLE_ADS_ID) return;

  initialized = true;
  loadGtagScript();

  if (GA_MEASUREMENT_ID) {
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false,
    });
  }

  if (GOOGLE_ADS_ID) {
    window.gtag("config", GOOGLE_ADS_ID);
  }
}

export function trackPageView(path) {
  if (!initialized || typeof window.gtag !== "function") return;

  if (GA_MEASUREMENT_ID) {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: document.title,
    });
  }
}

export function trackLeadConversion(formName = "contact") {
  if (!initialized || typeof window.gtag !== "function") return;

  if (GA_MEASUREMENT_ID) {
    window.gtag("event", "generate_lead", {
      event_category: "engagement",
      event_label: formName,
    });
  }

  if (GOOGLE_ADS_ID && GOOGLE_ADS_CONVERSION_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    });
  }
}
