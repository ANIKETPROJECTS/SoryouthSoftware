import { useState } from "react";
import { Plus, MapPin, Upload } from "lucide-react";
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

//todo: remove mock functionality
const surveys = [
  { id: "SV-2024-001", location: "Tech Park, Pune", date: "2024-12-28", engineer: "Rohit Patil", status: "Scheduled", gps: "18.5204° N, 73.8567° E" },
  { id: "SV-2024-002", location: "Industrial Estate, Mumbai", date: "2024-12-25", engineer: "Sneha Iyer", status: "Completed", gps: "19.0760° N, 72.8777° E" },
  { id: "SV-2024-003", location: "Residential Complex, Nashik", date: "2024-12-30", engineer: "Amit Kumar", status: "In Progress", gps: "19.9975° N, 73.7898° E" },
];

const statusColors: Record<string, string> = {
  Scheduled: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "In Progress": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function SurveysPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Site Survey & Documentation</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-schedule-survey">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Survey
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Schedule New Site Survey</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Enter site location" data-testid="input-location" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Survey Date</Label>
                <Input id="date" type="date" data-testid="input-survey-date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="engineer">Assign Engineer</Label>
                <Input id="engineer" placeholder="Engineer name" data-testid="input-engineer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gps">GPS Coordinates</Label>
                <Input id="gps" placeholder="18.5204° N, 73.8567° E" data-testid="input-gps" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Textarea id="remarks" placeholder="Survey checklist and notes" data-testid="input-remarks" />
              </div>
              <Button className="w-full" data-testid="button-save-survey">Save Survey</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Survey ID</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Engineer</TableHead>
              <TableHead>GPS Coordinates</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {surveys.map((survey) => (
              <TableRow key={survey.id} className="cursor-pointer hover-elevate" data-testid={`row-survey-${survey.id}`}>
                <TableCell className="font-mono text-sm">{survey.id}</TableCell>
                <TableCell className="font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {survey.location}
                </TableCell>
                <TableCell>{new Date(survey.date).toLocaleDateString("en-IN")}</TableCell>
                <TableCell>{survey.engineer}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{survey.gps}</TableCell>
                <TableCell>
                  <Badge className={statusColors[survey.status]} variant="secondary">
                    {survey.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upload Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover-elevate cursor-pointer" data-testid="dropzone-upload">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground">
              Drag and drop site photos, drawings, or documents here
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              or click to browse files
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
