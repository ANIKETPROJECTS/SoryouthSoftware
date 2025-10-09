import { Users, Briefcase, Wrench, IndianRupee, TrendingUp, Target } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

//todo: remove mock functionality
const salesData = [
  { month: "Jan", value: 2500000 },
  { month: "Feb", value: 3200000 },
  { month: "Mar", value: 2800000 },
  { month: "Apr", value: 4100000 },
  { month: "May", value: 3800000 },
  { month: "Jun", value: 4500000 },
];

const conversionData = [
  { stage: "Leads", count: 150 },
  { stage: "Proposal", count: 85 },
  { stage: "Negotiation", count: 42 },
  { stage: "Won", count: 28 },
];

const regionalData = [
  { region: "Maharashtra", value: 45, color: "hsl(var(--chart-1))" },
  { region: "Karnataka", value: 30, color: "hsl(var(--chart-2))" },
  { region: "Gujarat", value: 15, color: "hsl(var(--chart-3))" },
  { region: "Others", value: 10, color: "hsl(var(--chart-4))" },
];

const topEngineers = [
  { name: "Rohit Patil", projects: 12, revenue: "₹45,00,000" },
  { name: "Sneha Iyer", projects: 10, revenue: "₹38,50,000" },
  { name: "Vikram Deshmukh", projects: 8, revenue: "₹32,00,000" },
];

export default function Dashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight" data-testid="text-greeting">
          {greeting}, Sairaj! 👋
        </h1>
        <p className="text-muted-foreground">
          {now.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Leads"
          value={150}
          change="+12% from last month"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Active Projects"
          value={28}
          change="+5 new this week"
          changeType="positive"
          icon={Briefcase}
        />
        <StatCard
          title="AMC Contracts"
          value={64}
          change="8 renewals pending"
          changeType="neutral"
          icon={Wrench}
        />
        <StatCard
          title="Monthly Revenue"
          value="₹45,00,000"
          change="+18% from last month"
          changeType="positive"
          icon={IndianRupee}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Monthly Sales Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-1))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Lead Conversion Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="stage" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Regional Installation Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={regionalData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ region, value }) => `${region} (${value}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {regionalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Engineers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topEngineers.map((engineer, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium" data-testid={`text-engineer-${index}`}>{engineer.name}</p>
                      <p className="text-sm text-muted-foreground">{engineer.projects} projects</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-chart-1">{engineer.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
