import { useState } from "react";
import { Plus, FileText, Download, Clock, CheckCircle, XCircle } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

//todo: remove mock functionality
const invoices = [
  { id: "INV-2024-089", customer: "Tech Park Pune", project: "100kW Rooftop Solar", amount: "₹45,00,000", gst: "₹8,10,000", total: "₹53,10,000", date: "2024-12-15", dueDate: "2025-01-14", status: "Paid", paymentDate: "2024-12-28" },
  { id: "INV-2024-090", customer: "Industrial Estate Mumbai", project: "250kW Ground Mount", amount: "₹1,12,50,000", gst: "₹20,25,000", total: "₹1,32,75,000", date: "2024-12-18", dueDate: "2025-01-17", status: "Pending", paymentDate: null },
  { id: "INV-2024-091", customer: "Residential Complex Nashik", project: "75kW Rooftop Solar", amount: "₹33,75,000", gst: "₹6,07,500", total: "₹39,82,500", date: "2024-12-20", dueDate: "2025-01-19", status: "Partial", paymentDate: null },
  { id: "INV-2024-092", customer: "Warehouse Nagpur", project: "150kW Solar System", amount: "₹67,50,000", gst: "₹12,15,000", total: "₹79,65,000", date: "2024-12-22", dueDate: "2025-01-21", status: "Pending", paymentDate: null },
  { id: "INV-2024-088", customer: "School Campus Thane", project: "50kW Rooftop Solar", amount: "₹22,50,000", gst: "₹4,05,000", total: "₹26,55,000", date: "2024-12-10", dueDate: "2025-01-09", status: "Overdue", paymentDate: null },
];

const payments = [
  { id: "PAY-2024-156", invoice: "INV-2024-089", customer: "Tech Park Pune", amount: "₹53,10,000", date: "2024-12-28", method: "Bank Transfer", status: "Completed" },
  { id: "PAY-2024-157", invoice: "INV-2024-091", customer: "Residential Complex Nashik", amount: "₹20,00,000", date: "2024-12-24", method: "Cheque", status: "Completed" },
];

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Pending: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Partial: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Overdue: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function InvoicingPage() {
  const [open, setOpen] = useState(false);
  const totalInvoiced = invoices.reduce((sum, inv) => sum + parseInt(inv.total.replace(/[₹,]/g, "")), 0);
  const totalPaid = invoices.filter(inv => inv.status === "Paid").reduce((sum, inv) => sum + parseInt(inv.total.replace(/[₹,]/g, "")), 0);
  const totalPending = totalInvoiced - totalPaid;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Invoicing & Payments</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-invoice">
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Generate New Invoice</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="customer">Customer Name</Label>
                <Input id="customer" placeholder="Enter customer name" data-testid="input-customer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project">Project</Label>
                <Input id="project" placeholder="Project name" data-testid="input-project" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Base Amount (₹)</Label>
                  <Input id="amount" type="number" placeholder="4500000" data-testid="input-amount" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gst">GST %</Label>
                  <Select defaultValue="18">
                    <SelectTrigger id="gst" data-testid="select-gst">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18">18%</SelectItem>
                      <SelectItem value="12">12%</SelectItem>
                      <SelectItem value="5">5%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="due-date">Payment Due Date</Label>
                <Input id="due-date" type="date" data-testid="input-due-date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terms">Payment Terms</Label>
                <Select>
                  <SelectTrigger id="terms" data-testid="select-terms">
                    <SelectValue placeholder="Select terms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="net30">Net 30 Days</SelectItem>
                    <SelectItem value="net60">Net 60 Days</SelectItem>
                    <SelectItem value="immediate">Immediate</SelectItem>
                    <SelectItem value="advance">50% Advance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" data-testid="button-generate-invoice">
                <FileText className="h-4 w-4 mr-2" />
                Generate Invoice
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Invoiced</h3>
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-total-invoiced">₹{totalInvoiced.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Paid</h3>
              <CheckCircle className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-paid">₹{totalPaid.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Pending</h3>
              <Clock className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-amber-500" data-testid="stat-pending">₹{totalPending.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-destructive">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Overdue</h3>
              <XCircle className="h-5 w-5 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-destructive" data-testid="stat-overdue">
              {invoices.filter(inv => inv.status === "Overdue").length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices" data-testid="tab-invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payments" data-testid="tab-payments">Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Total (incl. GST)</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id} className="hover-elevate" data-testid={`row-invoice-${invoice.id}`}>
                    <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                    <TableCell className="font-medium">{invoice.customer}</TableCell>
                    <TableCell className="text-sm">{invoice.project}</TableCell>
                    <TableCell className="font-semibold">{invoice.amount}</TableCell>
                    <TableCell className="font-bold text-chart-1">{invoice.total}</TableCell>
                    <TableCell>{new Date(invoice.dueDate).toLocaleDateString("en-IN")}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[invoice.status]} variant="secondary">
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" data-testid={`button-download-${invoice.id}`}>
                        <Download className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id} data-testid={`row-payment-${payment.id}`}>
                      <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                      <TableCell className="font-mono text-sm">{payment.invoice}</TableCell>
                      <TableCell className="font-medium">{payment.customer}</TableCell>
                      <TableCell className="font-bold text-chart-1">{payment.amount}</TableCell>
                      <TableCell>{new Date(payment.date).toLocaleDateString("en-IN")}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[payment.status]} variant="secondary">
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
