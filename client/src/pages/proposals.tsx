import { useState } from "react";
import { Plus, FileText, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  DialogDescription,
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

//todo: remove mock functionality
const proposals = [
  { id: "P-2024-045", customer: "Ananya Joshi", projectSize: "100 kW", value: "₹45,00,000", date: "2024-12-15", status: "Sent" },
  { id: "P-2024-046", customer: "Vikram Mehta", projectSize: "250 kW", value: "₹1,12,50,000", date: "2024-12-18", status: "Approved" },
  { id: "P-2024-047", customer: "Priya Sharma", projectSize: "75 kW", value: "₹33,75,000", date: "2024-12-20", status: "Draft" },
  { id: "P-2024-048", customer: "Rajesh Yadav", projectSize: "150 kW", value: "₹67,50,000", date: "2024-12-22", status: "Sent" },
];

const statusColors: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  Sent: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function ProposalsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Proposal & Quotation Management</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-proposal">
              <Plus className="h-4 w-4 mr-2" />
              Create Proposal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Proposal</DialogTitle>
              <DialogDescription>
                Generate a new quotation for solar installation project
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="customer">Customer Name</Label>
                <Input id="customer" placeholder="Enter customer name" data-testid="input-customer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="template">Template</Label>
                <Select>
                  <SelectTrigger id="template" data-testid="select-template">
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential Solar</SelectItem>
                    <SelectItem value="commercial">Commercial Rooftop</SelectItem>
                    <SelectItem value="industrial">Industrial Ground Mount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="size">Project Size (kW)</Label>
                <Input id="size" type="number" placeholder="100" data-testid="input-project-size" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Quotation Value (₹)</Label>
                <Input id="value" type="number" placeholder="4500000" data-testid="input-quotation-value" />
              </div>
              <Button className="w-full" data-testid="button-generate-proposal">
                <FileText className="h-4 w-4 mr-2" />
                Generate Proposal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Proposal ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Project Size</TableHead>
              <TableHead>Quotation Value</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {proposals.map((proposal) => (
              <TableRow key={proposal.id} data-testid={`row-proposal-${proposal.id}`}>
                <TableCell className="font-mono text-sm">{proposal.id}</TableCell>
                <TableCell className="font-medium">{proposal.customer}</TableCell>
                <TableCell>{proposal.projectSize}</TableCell>
                <TableCell className="font-semibold text-chart-1">{proposal.value}</TableCell>
                <TableCell>{new Date(proposal.date).toLocaleDateString("en-IN")}</TableCell>
                <TableCell>
                  <Badge className={statusColors[proposal.status]} variant="secondary">
                    {proposal.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" data-testid={`button-duplicate-${proposal.id}`}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
