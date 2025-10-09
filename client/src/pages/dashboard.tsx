import { Users, Briefcase, Wrench, IndianRupee, Clock, CheckCircle, AlertTriangle, Calendar, Package, Zap, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const revenueData = [
  { month: "Jul", revenue: 850000, target: 1000000 },
  { month: "Aug", revenue: 920000, target: 1000000 },
  { month: "Sep", revenue: 1050000, target: 1100000 },
  { month: "Oct", revenue: 1180000, target: 1200000 },
  { month: "Nov", revenue: 1250000, target: 1300000 },
  { month: "Dec", revenue: 1350000, target: 1400000 },
];

const installationData = [
  { week: "Week 1", residential: 12, commercial: 8, industrial: 3 },
  { week: "Week 2", residential: 15, commercial: 6, industrial: 5 },
  { week: "Week 3", residential: 18, commercial: 10, industrial: 4 },
  { week: "Week 4", residential: 14, commercial: 12, industrial: 6 },
];

const performanceData = [
  { category: "Leads", count: 245 },
  { category: "Site Surveys", count: 168 },
  { category: "Proposals", count: 132 },
  { category: "Active Projects", count: 89 },
  { category: "Completed", count: 156 },
];

const activeInstallations = [
  { id: "INS-2024-012", customer: "Tech Park Pune", handler: "Rohit Patil", status: "In Progress", progress: 65, time: "Started 3 days ago" },
  { id: "INS-2024-013", customer: "Industrial Estate Mumbai", handler: "Sneha Iyer", status: "Quality Check", progress: 85, time: "Started 1 week ago" },
  { id: "INS-2024-014", customer: "Residential Complex Nashik", handler: "Amit Kumar", status: "Installation", progress: 45, time: "Started 2 days ago" },
];

const inventoryAlerts = [
  { item: "Polycrystalline Solar Panels 540W", reorderLevel: 50, inStock: 12, status: "critical" },
  { item: "String Inverters 50kW", reorderLevel: 10, inStock: 18, status: "warning" },
  { item: "Mounting Structures - Rooftop", reorderLevel: 30, inStock: 28, status: "warning" },
  { item: "DC Cable 6mm² - 100m Roll", reorderLevel: 20, inStock: 45, status: "ok" },
];

const upcomingSurveys = [
  { location: "Warehouse Complex, Nagpur", date: "2024-12-26", engineer: "Vikram Deshmukh", time: "10:00 AM" },
  { location: "School Campus, Thane", date: "2024-12-27", engineer: "Priya Malhotra", time: "2:00 PM" },
  { location: "Hotel Building, Pune", date: "2024-12-28", engineer: "Rohit Patil", time: "11:30 AM" },
];

const amcRenewals = [
  { customer: "Tech Solutions Pvt Ltd", value: "₹2,50,000", renewalDate: "2025-01-15", daysLeft: 23 },
  { customer: "Green Energy Industries", value: "₹5,00,000", renewalDate: "2025-01-08", daysLeft: 16 },
  { customer: "Sunrise Apartments", value: "₹1,80,000", renewalDate: "2025-02-01", daysLeft: 40 },
];

const pendingApprovals = [
  { type: "Quotation", id: "Q-2024-089", customer: "Mega Mall Pune", amount: "₹75,00,000", submittedBy: "Sneha Iyer" },
  { type: "Design Change", id: "DC-2024-015", customer: "Industrial Park", amount: "₹12,00,000", submittedBy: "Amit Kumar" },
];

export default function Dashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-greeting">
            {greeting}, Admin User
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Welcome back, here's what's happening today
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Monthly revenue vs target (Last 6 months)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                  formatter={(value: number) => [`₹${(value / 100000).toFixed(1)}L`, '']}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="url(#colorRevenue)" strokeWidth={2} name="Revenue" />
                <Area type="monotone" dataKey="target" stroke="hsl(var(--muted-foreground))" fill="none" strokeWidth={1} strokeDasharray="5 5" name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Installation Performance
            </CardTitle>
            <CardDescription>Projects by type (Last 4 weeks)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={installationData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar dataKey="residential" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Residential" />
                <Bar dataKey="commercial" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="Commercial" />
                <Bar dataKey="industrial" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} name="Industrial" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Revenue"
          value="₹12,50,000"
          change="+12.5% from yesterday"
          changeType="positive"
          icon={IndianRupee}
          iconColor="text-primary"
          iconBgColor="bg-primary/10"
        />
        <StatCard
          title="Active Installations"
          value={8}
          change="+2 new this week"
          changeType="positive"
          icon={Wrench}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-50"
        />
        <StatCard
          title="Low Stock Items"
          value={3}
          changeType="neutral"
          icon={Package}
          iconColor="text-amber-600"
          iconBgColor="bg-amber-50"
        />
        <StatCard
          title="Total Customers"
          value={156}
          change="+8 this month"
          changeType="positive"
          icon={Users}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-50"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Active Installations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeInstallations.map((installation) => (
              <div key={installation.id} className="p-4 rounded-lg border border-card-border hover-elevate cursor-pointer" data-testid={`installation-${installation.id}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-sm">{installation.customer}</h3>
                      <Badge variant="secondary" className="text-xs font-medium bg-blue-50 text-blue-700 border-blue-200">
                        {installation.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono">{installation.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-xs bg-primary/10 text-primary">
                      {installation.handler.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xs font-medium">{installation.handler}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {installation.time}
                    </p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{installation.progress}%</span>
                  </div>
                  <Progress value={installation.progress} className="h-1.5" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {inventoryAlerts.slice(0, 3).map((item, index) => {
              const statusColors: Record<string, string> = {
                critical: "bg-red-50 text-red-700 border-red-200",
                warning: "bg-amber-50 text-amber-700 border-amber-200",
                ok: "bg-green-50 text-green-700 border-green-200"
              };
              
              return (
                <div key={index} className="p-4 rounded-lg border border-card-border hover-elevate cursor-pointer" data-testid={`alert-${index}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm mb-1 truncate">{item.item}</h3>
                      <p className="text-xs text-muted-foreground">Reorder level: {item.reorderLevel}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className={`text-xs font-semibold ${statusColors[item.status]}`}>
                        {item.inStock}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">In stock</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Upcoming Site Surveys
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingSurveys.map((survey, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-card-border hover-elevate cursor-pointer" data-testid={`survey-${index}`}>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">{survey.location}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{new Date(survey.date).toLocaleDateString("en-IN", { month: 'short', day: 'numeric' })}</span>
                    <span>•</span>
                    <span>{survey.time}</span>
                    <span>•</span>
                    <span>{survey.engineer}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-card-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              AMC Renewals Due
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {amcRenewals.map((renewal, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-card-border hover-elevate cursor-pointer" data-testid={`renewal-${index}`}>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">{renewal.customer}</h3>
                  <p className="text-xs text-muted-foreground">
                    Renews on {new Date(renewal.renewalDate).toLocaleDateString("en-IN", { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-chart-1">{renewal.value}</p>
                  <p className="text-xs text-muted-foreground">{renewal.daysLeft} days left</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border border-card-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Pending Approvals
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pendingApprovals.map((approval, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-card-border hover-elevate cursor-pointer" data-testid={`approval-${index}`}>
              <div className="flex items-center gap-4 flex-1">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm">{approval.type}</h3>
                    <span className="text-xs text-muted-foreground font-mono">{approval.id}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{approval.customer} • Submitted by {approval.submittedBy}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{approval.amount}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
