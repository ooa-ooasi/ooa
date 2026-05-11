import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONSENT_KEY = "oo-cookie-consent";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    fbAsyncInit: () => void;
    FB: unknown;
  }
}

function loadFacebookChat() {
  if (document.getElementById("facebook-jssdk")) return;
  window.fbAsyncInit = function () {
    (window.FB as { init: (opts: object) => void }).init({
      xfbml: true,
      version: "v18.0",
    });
  };
  const js = document.createElement("script");
  js.id = "facebook-jssdk";
  js.src = "https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js";
  document.body.appendChild(js);

  const chat = document.createElement("div");
  chat.className = "fb-customerchat";
  chat.setAttribute("attribution", "biz_inbox");
  chat.setAttribute("page_id", "100063756536479");
  chat.setAttribute("theme_color", "#FFC30B");
  chat.setAttribute("logged_in_greeting", "Hi! How can OO & Associates help you today?");
  chat.setAttribute("logged_out_greeting", "Hi! How can OO & Associates help you today?");
  document.body.appendChild(chat);
}

function grantConsent() {
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
    });
    window.gtag("event", "page_view");
  }
  loadFacebookChat();
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
    if (stored === "accepted") {
      grantConsent();
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    grantConsent();
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="bg-white dark:bg-[#1a1f2e] border border-border rounded-2xl shadow-2xl p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-foreground text-base">
                    We value your privacy
                  </h3>
                  <button
                    onClick={decline}
                    className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    aria-label="Close"
                    data-testid="btn-cookie-close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  We use cookies and similar technologies to improve your experience, analyse site traffic, and enable our Facebook chat. Your data is handled with strict confidentiality.
                </p>

                <AnimatePresence>
                  {showDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-3 overflow-hidden"
                    >
                      <div className="bg-muted/50 dark:bg-white/5 rounded-xl p-4 space-y-3 text-sm">
                        <div className="flex items-start gap-3">
                          <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <div>
                            <p className="font-medium text-foreground mb-0.5">Essential cookies</p>
                            <p className="text-muted-foreground text-xs">Always active. Required for the site to function properly.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <div>
                            <p className="font-medium text-foreground mb-0.5">Analytics (Google Analytics)</p>
                            <p className="text-muted-foreground text-xs">Helps us understand how visitors interact with the site so we can improve it. No personal data is sold.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <div>
                            <p className="font-medium text-foreground mb-0.5">Functional (Facebook Chat)</p>
                            <p className="text-muted-foreground text-xs">Enables our Messenger chat widget so you can contact us directly from this page.</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    onClick={accept}
                    size="sm"
                    className="rounded-full px-5 font-semibold"
                    data-testid="btn-cookie-accept"
                  >
                    Accept All
                  </Button>
                  <Button
                    onClick={decline}
                    variant="outline"
                    size="sm"
                    className="rounded-full px-5"
                    data-testid="btn-cookie-decline"
                  >
                    Decline
                  </Button>
                  <button
                    onClick={() => setShowDetails((v) => !v)}
                    className="text-xs text-muted-foreground hover:text-primary underline underline-offset-2 transition-colors"
                    data-testid="btn-cookie-details"
                  >
                    {showDetails ? "Hide details" : "Cookie details"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
