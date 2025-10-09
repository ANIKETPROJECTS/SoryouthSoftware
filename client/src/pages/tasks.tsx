import { useState } from "react";
import { Plus, Calendar } from "lucide-react";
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
const tasks = [
  { id: "T-001", title: "Complete site survey report", assignedTo: "Rohit Patil", priority: "High", dueDate: "2024-12-25", status: "In Progress" },
  { id: "T-002", title: "Prepare quotation for Mumbai project", assignedTo: "Sneha Iyer", priority: "High", dueDate: "2024-12-26", status: "Pending" },
  { id: "T-003", title: "Schedule installation team", assignedTo: "Amit Kumar", priority: "Medium", dueDate: "2024-12-28", status: "In Progress" },
  { id: "T-004", title: "Client follow-up call", assignedTo: "Priya Malhotra", priority: "Low", dueDate: "2024-12-30", status: "Pending" },
  { id: "T-005", title: "Equipment procurement order", assignedTo: "Vikram Deshmukh", priority: "High", dueDate: "2024-12-27", status: "Completed" },
];

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

const statusColors: Record<string, string> = {
  Pending: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  "In Progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function TasksPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Task Assignment & Workflow</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-task">
              <Plus className="h-4 w-4 mr-2" />
              Create Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="task-title">Task Title</Label>
                <Input id="task-title" placeholder="Enter task title" data-testid="input-task-title" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="assigned">Assign To</Label>
                <Select>
                  <SelectTrigger id="assigned" data-testid="select-assign-to">
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rohit">Rohit Patil</SelectItem>
                    <SelectItem value="sneha">Sneha Iyer</SelectItem>
                    <SelectItem value="amit">Amit Kumar</SelectItem>
                    <SelectItem value="priya">Priya Malhotra</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select>
                    <SelectTrigger id="priority" data-testid="select-priority">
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
                  <Label htmlFor="due-date">Due Date</Label>
                  <Input id="due-date" type="date" data-testid="input-due-date" />
                </div>
              </div>
              <Button className="w-full" data-testid="button-save-task">Create Task</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id} className="cursor-pointer hover-elevate" data-testid={`row-task-${task.id}`}>
                <TableCell className="font-mono text-sm">{task.id}</TableCell>
                <TableCell className="font-medium">{task.title}</TableCell>
                <TableCell>{task.assignedTo}</TableCell>
                <TableCell>
                  <Badge className={priorityColors[task.priority]} variant="secondary">
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  {new Date(task.dueDate).toLocaleDateString("en-IN")}
                </TableCell>
                <TableCell>
                  <Badge className={statusColors[task.status]} variant="secondary">
                    {task.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
