import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SectionInfo {
  title: string;
  description: string;
  features: string[];
}

const sectionInfoMap: Record<string, SectionInfo> = {
  "/": {
    title: "Dashboard",
    description: "Your central hub for monitoring business performance and key metrics in real-time.",
    features: [
      "Revenue tracking with trend analysis",
      "Active installation monitoring",
      "Low stock alerts and inventory warnings",
      "Upcoming site surveys schedule",
      "AMC renewal tracking",
      "Pending approval notifications",
      "Performance charts and analytics"
    ]
  },
  "/leads": {
    title: "Lead Management",
    description: "Capture, track, and convert potential customers into successful solar projects.",
    features: [
      "Lead capture and contact information",
      "Status tracking (New, Proposal, Negotiation, Won, Lost)",
      "Lead source tracking",
      "Search and filter capabilities",
      "Conversion analytics",
      "Follow-up reminders"
    ]
  },
  "/proposals": {
    title: "Proposals & Quotations",
    description: "Create professional proposals and quotations for your solar projects.",
    features: [
      "Quotation generation",
      "System design specifications",
      "ROI calculations",
      "Pricing and cost breakdown",
      "Proposal templates",
      "Version control and approval workflow"
    ]
  },
  "/projects": {
    title: "Project Pipeline",
    description: "Visual project management to track all your solar installations from start to finish.",
    features: [
      "Kanban board visualization",
      "Project status tracking",
      "Client information display",
      "System capacity tracking",
      "Progress monitoring",
      "Team assignment and collaboration"
    ]
  },
  "/surveys": {
    title: "Site Surveys",
    description: "Manage technical site assessments and documentation for accurate project planning.",
    features: [
      "Survey scheduling",
      "Engineer assignment",
      "Photo documentation",
      "Technical measurements",
      "Roof and shadow analysis",
      "Feasibility reports"
    ]
  },
  "/communications": {
    title: "Communications",
    description: "Multi-channel communication platform for customer engagement.",
    features: [
      "WhatsApp integration",
      "Email campaigns",
      "SMS notifications",
      "Message templates",
      "Communication history",
      "Bulk messaging capabilities"
    ]
  },
  "/tasks": {
    title: "Task Management",
    description: "Assign, track, and manage team tasks efficiently across all projects.",
    features: [
      "Task creation and assignment",
      "Priority levels",
      "Due date tracking",
      "Status updates",
      "Team workload view",
      "Automated reminders"
    ]
  },
  "/documents": {
    title: "Document Repository",
    description: "Centralized storage for all project-related documents and templates.",
    features: [
      "Document upload and categorization",
      "Template library",
      "Version control",
      "Search functionality",
      "Project-wise organization",
      "Access control"
    ]
  },
  "/tickets": {
    title: "AMC & Service Tickets",
    description: "Manage annual maintenance contracts and service requests efficiently.",
    features: [
      "AMC contract tracking",
      "Service ticket management",
      "Priority assignment",
      "Engineer allocation",
      "Resolution tracking",
      "Customer feedback collection"
    ]
  },
  "/inventory": {
    title: "Inventory Management",
    description: "Track and manage solar components inventory with automated alerts.",
    features: [
      "Stock level monitoring",
      "Component tracking (Panels, Inverters, etc.)",
      "Reorder alerts",
      "Stock movement history",
      "Supplier information",
      "Inventory valuation"
    ]
  },
  "/invoicing": {
    title: "Invoicing & Payments",
    description: "Generate invoices and track payments for your solar projects.",
    features: [
      "Invoice generation",
      "Payment tracking",
      "GST calculations",
      "Payment reminders",
      "Receipt generation",
      "Outstanding balance tracking"
    ]
  },
  "/subsidies": {
    title: "Subsidies & Financing",
    description: "Manage government subsidy applications and loan processing.",
    features: [
      "Subsidy scheme information",
      "Application tracking",
      "Document submission",
      "Approval monitoring",
      "Loan application assistance",
      "Disbursement tracking"
    ]
  },
  "/performance": {
    title: "Performance Monitoring",
    description: "Track real-time performance of installed solar systems.",
    features: [
      "Energy generation tracking",
      "Performance ratio calculations",
      "Downtime monitoring",
      "Efficiency analysis",
      "Alert system",
      "Historical data comparison"
    ]
  },
  "/vendors": {
    title: "Vendor Management",
    description: "Manage supplier relationships and track vendor performance.",
    features: [
      "Vendor database",
      "Rating system",
      "Purchase order management",
      "Performance tracking",
      "Payment terms",
      "Order history"
    ]
  },
  "/users": {
    title: "User Management",
    description: "Manage system users and control access with role-based permissions.",
    features: [
      "User account creation",
      "Role assignment (Admin, Sales, Engineer, Support)",
      "Permission management",
      "Activity logging",
      "Profile management",
      "User status control"
    ]
  },
  "/analytics": {
    title: "Analytics",
    description: "Business intelligence and comprehensive reporting dashboard.",
    features: [
      "Conversion rate analysis",
      "Sales growth metrics",
      "Customer satisfaction scores",
      "Engineer performance",
      "Revenue analytics",
      "Custom report generation"
    ]
  },
  "/expenses": {
    title: "Expense Tracking",
    description: "Track project costs and manage expense budgets effectively.",
    features: [
      "Project expense recording",
      "Expense categories",
      "Revenue vs Expense analysis",
      "Budget tracking",
      "Vendor payments",
      "Profit margin calculations"
    ]
  },
  "/feedback": {
    title: "Customer Feedback",
    description: "Collect and analyze customer satisfaction and feedback.",
    features: [
      "Feedback collection forms",
      "Rating system (1-5 stars)",
      "Customer testimonials",
      "Service quality tracking",
      "Issue identification",
      "Satisfaction trends"
    ]
  },
  "/settings": {
    title: "Settings",
    description: "Configure system preferences and customize your CRM experience.",
    features: [
      "User profile settings",
      "Company branding",
      "Theme customization",
      "Notification preferences",
      "Data backup options",
      "Email configuration"
    ]
  }
};

interface SectionInfoDialogProps {
  currentPath: string;
}

export function SectionInfoDialog({ currentPath }: SectionInfoDialogProps) {
  const info = sectionInfoMap[currentPath] || sectionInfoMap["/"];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-know-more">
          <Info className="h-4 w-4 mr-2" />
          Know More
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{info.title}</DialogTitle>
          <DialogDescription className="text-base pt-2">
            {info.description}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <h4 className="font-semibold mb-3 text-foreground">Key Features:</h4>
          <ul className="space-y-2">
            {info.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
