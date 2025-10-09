import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//todo: remove mock functionality
const leads = [
  { id: "L-2024-001", name: "Ananya Joshi", company: "Tech Park Pune", contact: "+91 98765 43210", assignedTo: "Rohit Patil", stage: "New", expectedValue: "₹25,00,000" },
  { id: "L-2024-002", name: "Vikram Mehta", company: "Industrial Estate Mumbai", contact: "+91 98234 56789", assignedTo: "Sneha Iyer", stage: "Proposal", expectedValue: "₹45,00,000" },
  { id: "L-2024-003", name: "Priya Sharma", company: "Residential Complex Nashik", contact: "+91 97456 12345", assignedTo: "Amit Kumar", stage: "Negotiation", expectedValue: "₹18,50,000" },
  { id: "L-2024-004", name: "Rajesh Yadav", company: "Warehouse Nagpur", contact: "+91 96543 78901", assignedTo: "Rohit Patil", stage: "Won", expectedValue: "₹32,00,000" },
  { id: "L-2024-005", name: "Kavita Desai", company: "School Campus Thane", contact: "+91 95321 45678", assignedTo: "Sneha Iyer", stage: "New", expectedValue: "₹22,00,000" },
];

const stageColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Proposal: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Negotiation: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  Won: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Lost: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("all");

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === "all" || lead.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Lead Management</h1>
        <Button data-testid="button-add-lead">
          <Plus className="h-4 w-4 mr-2" />
          Add New Lead
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-leads"
          />
        </div>
        <Select value={stageFilter} onValueChange={setStageFilter}>
          <SelectTrigger className="w-[200px]" data-testid="select-stage-filter">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stages</SelectItem>
            <SelectItem value="New">New</SelectItem>
            <SelectItem value="Proposal">Proposal Sent</SelectItem>
            <SelectItem value="Negotiation">Negotiation</SelectItem>
            <SelectItem value="Won">Won</SelectItem>
            <SelectItem value="Lost">Lost</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead className="text-right">Expected Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id} className="cursor-pointer hover-elevate" data-testid={`row-lead-${lead.id}`}>
                <TableCell className="font-mono text-sm">{lead.id}</TableCell>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell className="font-mono text-sm">{lead.contact}</TableCell>
                <TableCell>{lead.assignedTo}</TableCell>
                <TableCell>
                  <Badge className={stageColors[lead.stage]} variant="secondary">
                    {lead.stage}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-semibold text-chart-1">{lead.expectedValue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
