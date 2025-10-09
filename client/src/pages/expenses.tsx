import { useState } from "react";
import { Plus, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

//todo: remove mock functionality
const expenses = [
  { id: 1, category: "Solar Panels", item: "Polycrystalline 540W - 200 units", amount: "₹32,00,000", date: "2024-12-15", project: "Pune Tech Park" },
  { id: 2, category: "Inverters", item: "50kW String Inverter - 2 units", amount: "₹8,50,000", date: "2024-12-18", project: "Mumbai Industrial" },
  { id: 3, category: "Installation", item: "Labor & mounting structures", amount: "₹12,00,000", date: "2024-12-20", project: "Nashik Residential" },
  { id: 4, category: "Transportation", item: "Equipment delivery", amount: "₹2,50,000", date: "2024-12-22", project: "Nagpur Warehouse" },
];

const revenueVsExpenses = [
  { month: "Jul", revenue: 2800000, expenses: 1900000 },
  { month: "Aug", revenue: 3200000, expenses: 2100000 },
  { month: "Sep", revenue: 3000000, expenses: 2000000 },
  { month: "Oct", revenue: 3800000, expenses: 2400000 },
  { month: "Nov", revenue: 4200000, expenses: 2800000 },
  { month: "Dec", revenue: 4500000, expenses: 3000000 },
];

const categoryColors: Record<string, string> = {
  "Solar Panels": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "Inverters": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Installation": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  "Transportation": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

export default function ExpensesPage() {
  const [open, setOpen] = useState(false);
  const totalExpenses = expenses.reduce((sum, exp) => sum + parseInt(exp.amount.replace(/[₹,]/g, "")), 0);
  const totalRevenue = 4500000;
  const profitMargin = ((totalRevenue - totalExpenses) / totalRevenue * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Expense & Payment Tracking</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-expense">
              <Plus className="h-4 w-4 mr-2" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Expense</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category" data-testid="select-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="panels">Solar Panels</SelectItem>
                    <SelectItem value="inverters">Inverters</SelectItem>
                    <SelectItem value="installation">Installation</SelectItem>
                    <SelectItem value="transport">Transportation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="item">Item Description</Label>
                <Input id="item" placeholder="Enter item details" data-testid="input-item" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input id="amount" type="number" placeholder="3200000" data-testid="input-amount" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project">Project</Label>
                <Input id="project" placeholder="Associated project" data-testid="input-project" />
              </div>
              <Button className="w-full" data-testid="button-save-expense">Add Expense</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-t-4 border-t-destructive">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Expenses</h3>
              <IndianRupee className="h-5 w-5 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-destructive" data-testid="stat-total-expenses">₹{totalExpenses.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Revenue</h3>
              <IndianRupee className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-total-revenue">₹{totalRevenue.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Profit Margin</h3>
              <IndianRupee className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary" data-testid="stat-profit-margin">{profitMargin}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue vs Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={revenueVsExpenses}>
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
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={3} name="Revenue" />
              <Line type="monotone" dataKey="expenses" stroke="hsl(var(--destructive))" strokeWidth={3} name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id} className="cursor-pointer hover-elevate" data-testid={`row-expense-${expense.id}`}>
                  <TableCell>
                    <Badge className={categoryColors[expense.category]} variant="secondary">
                      {expense.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{expense.item}</TableCell>
                  <TableCell className="font-semibold text-destructive">{expense.amount}</TableCell>
                  <TableCell>{new Date(expense.date).toLocaleDateString("en-IN")}</TableCell>
                  <TableCell>{expense.project}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
