import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "./components/LanguageProvider";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { SkinAnalyzer } from "./components/SkinAnalyzer";
import { SymptomChecker } from "./components/SymptomChecker";
import { HospitalFinder } from "./components/HospitalFinder";
import { Dashboard } from "./components/Dashboard";
import { MedicalReports } from "./components/MedicalReports";
import { EmergencySOS } from "./components/EmergencySOS";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/skin-analyzer" component={SkinAnalyzer} />
      <Route path="/symptom-checker" component={SymptomChecker} />
      <Route path="/hospital-finder" component={HospitalFinder} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/medical-reports" component={MedicalReports} />
      <Route path="/emergency" component={EmergencySOS} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="light" storageKey="healthmate-ui-theme">
          <LanguageProvider>
            <div className="min-h-screen bg-background font-sans antialiased">
              <Navigation />
              <main className="min-h-screen">
                <Router />
              </main>
            </div>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;