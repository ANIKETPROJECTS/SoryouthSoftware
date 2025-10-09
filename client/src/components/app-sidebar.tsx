import {
  LayoutDashboard,
  Users,
  FileText,
  Kanban,
  MapPin,
  MessageSquare,
  CheckSquare,
  FolderOpen,
  Wrench,
  UserCog,
  TrendingUp,
  IndianRupee,
  Star,
  Settings,
  Sun,
  Package,
  Receipt,
  Landmark,
  Zap,
  Building2
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Leads", url: "/leads", icon: Users },
  { title: "Proposals", url: "/proposals", icon: FileText },
  { title: "Projects", url: "/projects", icon: Kanban },
  { title: "Site Surveys", url: "/surveys", icon: MapPin },
  { title: "Communications", url: "/communications", icon: MessageSquare },
  { title: "Tasks", url: "/tasks", icon: CheckSquare },
  { title: "Documents", url: "/documents", icon: FolderOpen },
  { title: "AMC & Tickets", url: "/tickets", icon: Wrench },
  { title: "Inventory", url: "/inventory", icon: Package },
  { title: "Invoicing", url: "/invoicing", icon: Receipt },
  { title: "Subsidies", url: "/subsidies", icon: Landmark },
  { title: "Performance", url: "/performance", icon: Zap },
  { title: "Vendors", url: "/vendors", icon: Building2 },
  { title: "Users", url: "/users", icon: UserCog },
  { title: "Analytics", url: "/analytics", icon: TrendingUp },
  { title: "Expenses", url: "/expenses", icon: IndianRupee },
  { title: "Feedback", url: "/feedback", icon: Star },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-sidebar-accent rounded-lg">
            <Sun className="h-6 w-6 text-sidebar-accent-foreground" />
          </div>
          <div className="bg-primary px-3 py-1.5 rounded-md">
            <h2 className="text-base font-bold text-primary-foreground">Soryouth</h2>
            <p className="text-xs text-primary-foreground/90">Solar EPC CRM</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} data-testid={`nav-${item.title.toLowerCase().replace(/\s/g, '-')}`}>
                      <Link href={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
