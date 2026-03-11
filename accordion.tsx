import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Providers & Layout
import { AnalysisProvider } from "@/context/AnalysisContext";
import { Layout } from "@/components/layout";

// Pages
import Home from "@/pages/home";
import Upload from "@/pages/upload";
import Results from "@/pages/results";
import Interview from "@/pages/interview";
import HrMatching from "@/pages/hr-matching";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/upload" component={Upload} />
        <Route path="/results" component={Results} />
        <Route path="/interview" component={Interview} />
        <Route path="/hr-matching" component={HrMatching} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AnalysisProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AnalysisProvider>
    </QueryClientProvider>
  );
}

export default App;
