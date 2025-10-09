import { Zap, TrendingUp, Battery, Sun, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Progress } from "@/components/ui/progress";

//todo: remove mock functionality
const systems = [
  { id: "SYS-001", customer: "Tech Park Pune", capacity: "100 kW", status: "Operational", efficiency: 92, lastReading: "2024-12-24 14:30", energyToday: "456 kWh", energyMonth: "28,450 kWh" },
  { id: "SYS-002", customer: "Industrial Estate Mumbai", capacity: "250 kW", status: "Operational", efficiency: 89, lastReading: "2024-12-24 14:28", energyToday: "1,125 kWh", energyMonth: "69,800 kWh" },
  { id: "SYS-003", customer: "School Campus Thane", capacity: "50 kW", status: "Warning", efficiency: 78, lastReading: "2024-12-24 14:25", energyToday: "198 kWh", energyMonth: "11,200 kWh" },
  { id: "SYS-004", customer: "Warehouse Nagpur", capacity: "150 kW", status: "Operational", efficiency: 94, lastReading: "2024-12-24 14:32", energyToday: "678 kWh", energyMonth: "42,150 kWh" },
];

const energyData = [
  { time: "06:00", generation: 15 },
  { time: "08:00", generation: 85 },
  { time: "10:00", generation: 145 },
  { time: "12:00", generation: 190 },
  { time: "14:00", generation: 175 },
  { time: "16:00", generation: 120 },
  { time: "18:00", generation: 45 },
];

const monthlyPerformance = [
  { month: "Jul", energy: 125000, co2Saved: 102 },
  { month: "Aug", energy: 138000, co2Saved: 113 },
  { month: "Sep", energy: 142000, co2Saved: 116 },
  { month: "Oct", energy: 155000, co2Saved: 127 },
  { month: "Nov", energy: 148000, co2Saved: 121 },
  { month: "Dec", energy: 151575, co2Saved: 124 },
];

const alerts = [
  { system: "SYS-003", issue: "Below expected output", severity: "Warning", time: "2 hours ago" },
  { system: "SYS-002", issue: "Inverter temperature high", severity: "Caution", time: "4 hours ago" },
];

const statusColors: Record<string, string> = {
  Operational: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Warning: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const severityColors: Record<string, string> = {
  Warning: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Caution: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function PerformancePage() {
  const totalCapacity = systems.reduce((sum, sys) => sum + parseInt(sys.capacity), 0);
  const todayGeneration = systems.reduce((sum, sys) => sum + parseFloat(sys.energyToday.replace(/[,kWh\s]/g, "")), 0);
  const avgEfficiency = systems.reduce((sum, sys) => sum + sys.efficiency, 0) / systems.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Performance Monitoring</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Active Systems</h3>
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-active-systems">{systems.length}</p>
            <p className="text-sm text-muted-foreground mt-1">{totalCapacity} kW Total</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Today's Generation</h3>
              <Sun className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-today-generation">{todayGeneration.toFixed(0)} kWh</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Avg Efficiency</h3>
              <TrendingUp className="h-5 w-5 text-chart-2" />
            </div>
            <p className="text-3xl font-bold text-chart-2" data-testid="stat-avg-efficiency">{avgEfficiency.toFixed(1)}%</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-3">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">CO₂ Offset (Month)</h3>
              <Battery className="h-5 w-5 text-chart-3" />
            </div>
            <p className="text-3xl font-bold text-chart-3" data-testid="stat-co2-offset">124 Tons</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-primary" />
              Today's Energy Generation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="time" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  formatter={(value: number) => `${value} kW`}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area type="monotone" dataKey="generation" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Monthly Performance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="energy" stroke="hsl(var(--chart-1))" strokeWidth={3} name="Energy (kWh)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="systems" className="space-y-4">
        <TabsList>
          <TabsTrigger value="systems" data-testid="tab-systems">All Systems</TabsTrigger>
          <TabsTrigger value="alerts" data-testid="tab-alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="systems">
          <div className="grid gap-4 md:grid-cols-2">
            {systems.map((system) => (
              <Card key={system.id} className="hover-elevate cursor-pointer" data-testid={`system-${system.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{system.customer}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{system.id} • {system.capacity}</p>
                    </div>
                    <Badge className={statusColors[system.status]} variant="secondary">
                      {system.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Today's Energy</p>
                      <p className="text-lg font-bold text-chart-1">{system.energyToday}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">This Month</p>
                      <p className="text-lg font-bold">{system.energyMonth}</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">System Efficiency</span>
                      <span className="font-semibold">{system.efficiency}%</span>
                    </div>
                    <Progress value={system.efficiency} className="h-2" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Last reading: {system.lastReading}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                System Alerts & Warnings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`alert-${index}`}>
                  <div className="flex items-center gap-4">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">{alert.system}</span>
                        <Badge className={severityColors[alert.severity]} variant="secondary">
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.issue}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
