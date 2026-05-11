import { useEffect } from "react";
import { useLocation } from "wouter";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

const PAGE_TITLES: Record<string, string> = {
  "/": "Home",
  "/about": "About Us",
  "/services": "Services",
  "/resources": "Resources",
  "/contact": "Contact",
};

export function usePageTracking() {
  const [location] = useLocation();

  useEffect(() => {
    if (typeof window.gtag !== "function") return;

    const title = PAGE_TITLES[location] ?? document.title;

    window.gtag("event", "page_view", {
      page_path: location,
      page_title: `OO & Associates — ${title}`,
      page_location: window.location.href,
    });
  }, [location]);
}
