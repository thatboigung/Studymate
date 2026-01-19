import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { GraduationCap } from "lucide-react";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Documents from "@/pages/Documents";
import QuizGenerator from "@/pages/QuizGenerator";
import Flashcards from "@/pages/Flashcards";
import Podcast from "@/pages/Podcast";
import Landing from "@/pages/Landing";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen w-full">
        {/* Mobile Header */}
        <div className="md:hidden p-6 border-b border-border bg-[#0f172a] text-white flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-display font-bold text-lg tracking-tight">StudyMate</h1>
          </div>
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/5">
            <span className="text-xs font-bold text-white/80">SM</span>
          </div>
        </div>
        
        <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 lg:p-12 mb-20 md:mb-0">
          {children}
        </main>
        
        <MobileNav />
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/dashboard">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/documents">
        <DashboardLayout>
          <Documents />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/quiz">
        <DashboardLayout>
          <QuizGenerator />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/flashcards">
        <DashboardLayout>
          <Flashcards />
        </DashboardLayout>
      </Route>
      <Route path="/dashboard/podcast">
        <DashboardLayout>
          <Podcast />
        </DashboardLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
