import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationsDropdown } from "@/components/notifications-dropdown";
import { SectionInfoDialog } from "@/components/section-info-dialog";
import { Button } from "@/components/ui/button";
import { Search, HelpCircle, User } from "lucide-react";
import Dashboard from "@/pages/dashboard";
import LeadsPage from "@/pages/leads";
import ProposalsPage from "@/pages/proposals";
import ProjectsPage from "@/pages/projects";
import SurveysPage from "@/pages/surveys";
import CommunicationsPage from "@/pages/communications";
import TasksPage from "@/pages/tasks";
import DocumentsPage from "@/pages/documents";
import TicketsPage from "@/pages/tickets";
import InventoryPage from "@/pages/inventory";
import InvoicingPage from "@/pages/invoicing";
import SubsidiesPage from "@/pages/subsidies";
import PerformancePage from "@/pages/performance";
import VendorsPage from "@/pages/vendors";
import UsersPage from "@/pages/users";
import AnalyticsPage from "@/pages/analytics";
import ExpensesPage from "@/pages/expenses";
import FeedbackPage from "@/pages/feedback";
import SettingsPage from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/leads" component={LeadsPage} />
      <Route path="/proposals" component={ProposalsPage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/surveys" component={SurveysPage} />
      <Route path="/communications" component={CommunicationsPage} />
      <Route path="/tasks" component={TasksPage} />
      <Route path="/documents" component={DocumentsPage} />
      <Route path="/tickets" component={TicketsPage} />
      <Route path="/inventory" component={InventoryPage} />
      <Route path="/invoicing" component={InvoicingPage} />
      <Route path="/subsidies" component={SubsidiesPage} />
      <Route path="/performance" component={PerformancePage} />
      <Route path="/vendors" component={VendorsPage} />
      <Route path="/users" component={UsersPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/expenses" component={ExpensesPage} />
      <Route path="/feedback" component={FeedbackPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [location] = useLocation();

  return (
    <div className="flex h-screen w-full">
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <header className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-background z-10">
          <SidebarTrigger data-testid="button-sidebar-toggle" />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" data-testid="button-search">
              <Search className="h-4 w-4" />
            </Button>
            <SectionInfoDialog currentPath={location} />
            <Button variant="ghost" size="sm" data-testid="button-help">
              <HelpCircle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" data-testid="button-profile">
              <User className="h-4 w-4" />
            </Button>
            <NotificationsDropdown />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            <Router />
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <AppContent />
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
