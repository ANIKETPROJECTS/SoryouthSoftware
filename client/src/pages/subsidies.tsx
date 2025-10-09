import { useState } from "react";
import { Plus, Landmark, IndianRupee, FileCheck, Clock } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";

//todo: remove mock functionality
const subsidyApplications = [
  { id: "SUB-2024-045", customer: "Tech Park Pune", scheme: "PM-KUSUM Component C", capacity: "100 kW", subsidy: "₹18,00,000", appliedDate: "2024-11-15", status: "Approved", disbursedDate: "2024-12-20" },
  { id: "SUB-2024-046", customer: "Residential Complex Nashik", scheme: "Rooftop Solar Scheme", capacity: "75 kW", subsidy: "₹11,25,000", appliedDate: "2024-12-01", status: "Under Review", disbursedDate: null },
  { id: "SUB-2024-047", customer: "Industrial Estate Mumbai", scheme: "State Solar Policy", capacity: "250 kW", subsidy: "₹37,50,000", appliedDate: "2024-11-28", status: "Pending Documents", disbursedDate: null },
  { id: "SUB-2024-048", customer: "School Campus Thane", scheme: "Rooftop Solar Scheme", capacity: "50 kW", subsidy: "₹7,50,000", appliedDate: "2024-12-10", status: "Submitted", disbursedDate: null },
];

const loanApplications = [
  { id: "LOAN-2024-089", customer: "Warehouse Nagpur", bank: "SBI Solar Loan", amount: "₹50,00,000", interest: "7.5%", tenure: "10 years", appliedDate: "2024-12-05", status: "Approved" },
  { id: "LOAN-2024-090", customer: "Hotel Building Pune", bank: "HDFC Green Energy Loan", amount: "₹75,00,000", interest: "8.0%", tenure: "12 years", appliedDate: "2024-12-12", status: "Processing" },
  { id: "LOAN-2024-091", customer: "Apartment Complex", bank: "ICICI Solar Financing", amount: "₹35,00,000", interest: "7.75%", tenure: "8 years", appliedDate: "2024-12-18", status: "Pending" },
];

const subsidySchemes = [
  { name: "PM-KUSUM Component C", type: "Central", subsidy: "40% of project cost", eligibility: "Residential/Institutional", maxCapacity: "500 kW" },
  { name: "Rooftop Solar Scheme", type: "Central", subsidy: "Up to ₹15,000/kW", eligibility: "Residential", maxCapacity: "10 kW" },
  { name: "State Solar Policy - Maharashtra", type: "State", subsidy: "25% of project cost", eligibility: "Commercial/Industrial", maxCapacity: "1 MW" },
  { name: "MNRE Solar Subsidy", type: "Central", subsidy: "30% benchmark cost", eligibility: "All Categories", maxCapacity: "No Limit" },
];

const statusColors: Record<string, string> = {
  Approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Under Review": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "Pending Documents": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Submitted: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Processing: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Pending: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  Rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function SubsidiesPage() {
  const [openSubsidy, setOpenSubsidy] = useState(false);
  const [openLoan, setOpenLoan] = useState(false);
  const totalSubsidy = subsidyApplications.reduce((sum, app) => sum + parseInt(app.subsidy.replace(/[₹,]/g, "")), 0);
  const approvedSubsidy = subsidyApplications.filter(app => app.status === "Approved").reduce((sum, app) => sum + parseInt(app.subsidy.replace(/[₹,]/g, "")), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Subsidy & Financing</h1>
        <div className="flex gap-2">
          <Dialog open={openSubsidy} onOpenChange={setOpenSubsidy}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-apply-subsidy">
                <FileCheck className="h-4 w-4 mr-2" />
                Apply Subsidy
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Apply for Subsidy</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="customer">Customer/Project</Label>
                  <Input id="customer" placeholder="Enter customer name" data-testid="input-customer" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scheme">Subsidy Scheme</Label>
                  <Select>
                    <SelectTrigger id="scheme" data-testid="select-scheme">
                      <SelectValue placeholder="Select scheme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kusum">PM-KUSUM Component C</SelectItem>
                      <SelectItem value="rooftop">Rooftop Solar Scheme</SelectItem>
                      <SelectItem value="state">State Solar Policy</SelectItem>
                      <SelectItem value="mnre">MNRE Solar Subsidy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">System Capacity (kW)</Label>
                  <Input id="capacity" type="number" placeholder="100" data-testid="input-capacity" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="documents">Required Documents</Label>
                  <Textarea id="documents" placeholder="List of documents attached" rows={3} data-testid="input-documents" />
                </div>
                <Button className="w-full" data-testid="button-submit-subsidy">Submit Application</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={openLoan} onOpenChange={setOpenLoan}>
            <DialogTrigger asChild>
              <Button data-testid="button-apply-loan">
                <Plus className="h-4 w-4 mr-2" />
                Apply Loan
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Apply for Solar Loan</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="loan-customer">Customer Name</Label>
                  <Input id="loan-customer" placeholder="Enter customer name" data-testid="input-loan-customer" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bank">Bank/Financial Institution</Label>
                  <Select>
                    <SelectTrigger id="bank" data-testid="select-bank">
                      <SelectValue placeholder="Select bank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sbi">SBI Solar Loan</SelectItem>
                      <SelectItem value="hdfc">HDFC Green Energy Loan</SelectItem>
                      <SelectItem value="icici">ICICI Solar Financing</SelectItem>
                      <SelectItem value="pnb">PNB Renewable Energy Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
                    <Input id="loan-amount" type="number" placeholder="5000000" data-testid="input-loan-amount" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tenure">Tenure (years)</Label>
                    <Input id="tenure" type="number" placeholder="10" data-testid="input-tenure" />
                  </div>
                </div>
                <Button className="w-full" data-testid="button-submit-loan">Submit Loan Application</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Subsidy Applied</h3>
              <Landmark className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-total-subsidy">₹{totalSubsidy.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Approved Subsidy</h3>
              <FileCheck className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-approved-subsidy">₹{approvedSubsidy.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Pending Applications</h3>
              <Clock className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-amber-500" data-testid="stat-pending-apps">
              {subsidyApplications.filter(app => app.status !== "Approved").length}
            </p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-3">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Loan Applications</h3>
              <IndianRupee className="h-5 w-5 text-chart-3" />
            </div>
            <p className="text-3xl font-bold text-chart-3" data-testid="stat-loan-apps">{loanApplications.length}</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="subsidy" className="space-y-4">
        <TabsList>
          <TabsTrigger value="subsidy" data-testid="tab-subsidy">Subsidy Applications</TabsTrigger>
          <TabsTrigger value="loans" data-testid="tab-loans">Loan Applications</TabsTrigger>
          <TabsTrigger value="schemes" data-testid="tab-schemes">Available Schemes</TabsTrigger>
        </TabsList>

        <TabsContent value="subsidy">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Scheme</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Subsidy Amount</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subsidyApplications.map((app) => (
                  <TableRow key={app.id} className="cursor-pointer hover-elevate" data-testid={`row-subsidy-${app.id}`}>
                    <TableCell className="font-mono text-sm">{app.id}</TableCell>
                    <TableCell className="font-medium">{app.customer}</TableCell>
                    <TableCell>{app.scheme}</TableCell>
                    <TableCell>{app.capacity}</TableCell>
                    <TableCell className="font-bold text-chart-1">{app.subsidy}</TableCell>
                    <TableCell>{new Date(app.appliedDate).toLocaleDateString("en-IN")}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[app.status]} variant="secondary">
                        {app.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="loans">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loan ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Bank</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Interest Rate</TableHead>
                  <TableHead>Tenure</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loanApplications.map((loan) => (
                  <TableRow key={loan.id} className="cursor-pointer hover-elevate" data-testid={`row-loan-${loan.id}`}>
                    <TableCell className="font-mono text-sm">{loan.id}</TableCell>
                    <TableCell className="font-medium">{loan.customer}</TableCell>
                    <TableCell>{loan.bank}</TableCell>
                    <TableCell className="font-bold text-chart-1">{loan.amount}</TableCell>
                    <TableCell>{loan.interest}</TableCell>
                    <TableCell>{loan.tenure}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[loan.status]} variant="secondary">
                        {loan.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="schemes">
          <div className="grid gap-4 md:grid-cols-2">
            {subsidySchemes.map((scheme, index) => (
              <Card key={index} className="hover-elevate" data-testid={`scheme-${index}`}>
                <CardHeader>
                  <CardTitle className="text-base">{scheme.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type:</span>
                    <Badge variant="outline">{scheme.type}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subsidy:</span>
                    <span className="font-semibold">{scheme.subsidy}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Eligibility:</span>
                    <span>{scheme.eligibility}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Max Capacity:</span>
                    <span>{scheme.maxCapacity}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
