import { Switch, Route, Router as WouterRouter } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { Services } from "@/pages/services";
import { Contact } from "@/pages/contact";
import { usePageTracking } from "@/hooks/use-page-tracking";
import { CookieConsent } from "@/components/cookie-consent";
import { MessengerButton } from "@/components/messenger-button";
import { Privacy } from "@/pages/privacy";
import { Resources } from "@/pages/resources";
import { ResourcesArticle } from "@/pages/resources-article";

const queryClient = new QueryClient();

function Router() {
  usePageTracking();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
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
          <Toaster />
          <CookieConsent />
          <MessengerButton />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
