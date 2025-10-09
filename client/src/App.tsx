import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import ProjectsPage from "@/pages/ProjectsPage";
import SkillsPage from "@/pages/SkillsPage";
import CareerPage from "@/pages/CareerPage";
import AboutPage from "@/pages/AboutPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/skills" component={SkillsPage} />
      <Route path="/career" component={CareerPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/achievements" component={() => (
        <div className="min-h-screen bg-[#1a1f2e] text-white p-12">
          <h1 className="text-4xl font-light">Achievements - Coming Soon</h1>
        </div>
      )} />
      <Route path="/blogs" component={() => (
        <div className="min-h-screen bg-[#1a1f2e] text-white p-12">
          <h1 className="text-4xl font-light">Blogs - Coming Soon</h1>
        </div>
      )} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
