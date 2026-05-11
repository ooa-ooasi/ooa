import { Switch, Route, Router as WouterRouter } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { usePageTracking } from "@/hooks/use-page-tracking";

// Home loads immediately
import { Home } from "@/pages/orighome";

// Pages load only when navigated to
const About = lazy(() => import("@/pages/about").then(m => ({ default: m.About })));
const Services = lazy(() => import("@/pages/services").then(m => ({ default: m.Services })));
const Contact = lazy(() => import("@/pages/contact").then(m => ({ default: m.Contact })));
const Privacy = lazy(() => import("@/pages/privacy").then(m => ({ default: m.Privacy })));
const Resources = lazy(() => import("@/pages/resources").then(m => ({ default: m.Resources })));
const ResourcesArticle = lazy(() => import("@/pages/resources-article").then(m => ({ default: m.ResourcesArticle })));
const NotFound = lazy(() => import("@/pages/not-found"));

// These are below-the-fold UI, no need to load upfront
const CookieConsent = lazy(() => import("@/components/cookie-consent").then(m => ({ default: m.CookieConsent })));
const MessengerButton = lazy(() => import("@/components/messenger-button").then(m => ({ default: m.MessengerButton })));

const queryClient = new QueryClient();

function Router() {
  usePageTracking();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={null}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/resources" component={Resources} />
            <Route path="/resources/:slug" component={ResourcesArticle} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="light" storageKey="oo-associates-theme">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
              <Router />
            </WouterRouter>
            <Suspense fallback={null}>
              <Toaster />
              <CookieConsent />
              <MessengerButton />
            </Suspense>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;