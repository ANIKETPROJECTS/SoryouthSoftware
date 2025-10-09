import { Download, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

//todo: remove mock functionality
const salesGrowth = [
  { month: "Jul", value: 2800000 },
  { month: "Aug", value: 3200000 },
  { month: "Sep", value: 3000000 },
  { month: "Oct", value: 3800000 },
  { month: "Nov", value: 4200000 },
  { month: "Dec", value: 4500000 },
];

const conversionRatio = [
  { month: "Jul", ratio: 16 },
  { month: "Aug", ratio: 18 },
  { month: "Sep", ratio: 15 },
  { month: "Oct", ratio: 19 },
  { month: "Nov", ratio: 22 },
  { month: "Dec", ratio: 24 },
];

const satisfactionData = [
  { month: "Jul", score: 4.2 },
  { month: "Aug", score: 4.3 },
  { month: "Sep", score: 4.5 },
  { month: "Oct", score: 4.4 },
  { month: "Nov", score: 4.6 },
  { month: "Dec", score: 4.7 },
];

const engineerPerformance = [
  { name: "Rohit Patil", completion: 92 },
  { name: "Sneha Iyer", completion: 88 },
  { name: "Amit Kumar", completion: 85 },
  { name: "Priya Malhotra", completion: 90 },
  { name: "Vikram Deshmukh", completion: 87 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-export-csv">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" data-testid="button-export-pdf">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Conversion Rate</h3>
              <TrendingUp className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-conversion-rate">24%</p>
            <p className="text-sm text-chart-1">+6% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Avg. Deal Size</h3>
              <TrendingUp className="h-5 w-5 text-chart-2" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-avg-deal">₹38,50,000</p>
            <p className="text-sm text-chart-2">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-3">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Customer Satisfaction</h3>
              <TrendingUp className="h-5 w-5 text-chart-3" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-satisfaction">4.7/5</p>
            <p className="text-sm text-chart-3">+0.3 from last month</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-4">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Task Completion</h3>
              <TrendingUp className="h-5 w-5 text-chart-4" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-task-completion">88%</p>
            <p className="text-sm text-chart-4">+4% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sales Growth Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesGrowth}>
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
            <CardTitle>Lead-to-Sale Conversion Ratio</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversionRatio}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  formatter={(value: number) => `${value}%`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="ratio" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Satisfaction Score</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis domain={[0, 5]} className="text-xs" />
                <Tooltip
                  formatter={(value: number) => value.toFixed(1)}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--chart-3))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engineer Task Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={engineerPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis type="number" domain={[0, 100]} className="text-xs" />
                <YAxis dataKey="name" type="category" width={100} className="text-xs" />
                <Tooltip
                  formatter={(value: number) => `${value}%`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="completion" fill="hsl(var(--chart-4))" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
