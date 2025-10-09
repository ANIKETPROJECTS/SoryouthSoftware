import { useState } from "react";
import { Plus, Wrench } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//todo: remove mock functionality
const tickets = [
  { id: "TKT-001", customer: "Ananya Joshi", issue: "Panel cleaning required", priority: "Low", status: "Assigned", technician: "Ramesh Kale", resolution: "" },
  { id: "TKT-002", customer: "Vikram Mehta", issue: "Inverter malfunction", priority: "High", status: "In Progress", technician: "Suresh Patil", resolution: "" },
  { id: "TKT-003", customer: "Priya Sharma", issue: "Performance monitoring", priority: "Medium", status: "Resolved", technician: "Amit Bhosale", resolution: "2024-12-20" },
  { id: "TKT-004", customer: "Rajesh Yadav", issue: "Battery replacement", priority: "High", status: "Assigned", technician: "Ramesh Kale", resolution: "" },
];

const amcContracts = [
  { id: "AMC-001", customer: "Tech Park Pune", value: "₹2,50,000", renewal: "2025-03-15", status: "Active" },
  { id: "AMC-002", customer: "Industrial Estate Mumbai", value: "₹5,00,000", renewal: "2025-01-20", status: "Renewal Due" },
  { id: "AMC-003", customer: "School Campus Nashik", value: "₹1,80,000", renewal: "2025-06-10", status: "Active" },
];

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

const statusColors: Record<string, string> = {
  Assigned: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "In Progress": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Resolved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

const amcStatusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Renewal Due": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
};

export default function TicketsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">AMC & Service Tickets</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-ticket">
              <Plus className="h-4 w-4 mr-2" />
              Create Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create Service Ticket</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="customer">Customer Name</Label>
                <Input id="customer" placeholder="Enter customer name" data-testid="input-customer-name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="issue">Issue Type</Label>
                <Select>
                  <SelectTrigger id="issue" data-testid="select-issue-type">
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cleaning">Panel Cleaning</SelectItem>
                    <SelectItem value="inverter">Inverter Issue</SelectItem>
                    <SelectItem value="battery">Battery Issue</SelectItem>
                    <SelectItem value="monitoring">Performance Monitoring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select>
                  <SelectTrigger id="priority" data-testid="select-ticket-priority">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the issue..." data-testid="input-description" />
              </div>
              <Button className="w-full" data-testid="button-save-ticket">Create Ticket</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Active AMC Contracts</h3>
              <Wrench className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-active-amc">64</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Pending Renewals</h3>
              <Wrench className="h-5 w-5 text-chart-2" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-pending-renewals">8</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">AMC Revenue</h3>
              <Wrench className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-amc-revenue">₹28,50,000</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Issue Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Resolution Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id} className="cursor-pointer hover-elevate" data-testid={`row-ticket-${ticket.id}`}>
                  <TableCell className="font-mono text-sm">{ticket.id}</TableCell>
                  <TableCell className="font-medium">{ticket.customer}</TableCell>
                  <TableCell>{ticket.issue}</TableCell>
                  <TableCell>
                    <Badge className={priorityColors[ticket.priority]} variant="secondary">
                      {ticket.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[ticket.status]} variant="secondary">
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{ticket.technician}</TableCell>
                  <TableCell>{ticket.resolution || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AMC Contracts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AMC ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Contract Value</TableHead>
                <TableHead>Renewal Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {amcContracts.map((amc) => (
                <TableRow key={amc.id} className="cursor-pointer hover-elevate" data-testid={`row-amc-${amc.id}`}>
                  <TableCell className="font-mono text-sm">{amc.id}</TableCell>
                  <TableCell className="font-medium">{amc.customer}</TableCell>
                  <TableCell className="font-semibold text-chart-1">{amc.value}</TableCell>
                  <TableCell>{new Date(amc.renewal).toLocaleDateString("en-IN")}</TableCell>
                  <TableCell>
                    <Badge className={amcStatusColors[amc.status]} variant="secondary">
                      {amc.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
