import { useState } from "react";
import { Plus, UserCog } from "lucide-react";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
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
const users = [
  { id: 1, name: "Rohit Patil", role: "Engineer", email: "rohit.patil@soryouth.com", status: true },
  { id: 2, name: "Sneha Iyer", role: "Sales Executive", email: "sneha.iyer@soryouth.com", status: true },
  { id: 3, name: "Amit Kumar", role: "Engineer", email: "amit.kumar@soryouth.com", status: true },
  { id: 4, name: "Priya Malhotra", role: "Customer Support", email: "priya.m@soryouth.com", status: true },
  { id: 5, name: "Sairaj Sharma", role: "Admin", email: "sairaj@soryouth.com", status: true },
];

const roleColors: Record<string, string> = {
  Admin: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "Sales Executive": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Engineer: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Customer Support": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
};

export default function UsersPage() {
  const [open, setOpen] = useState(false);
  const [userStatuses, setUserStatuses] = useState<Record<number, boolean>>(
    users.reduce((acc, user) => ({ ...acc, [user.id]: user.status }), {})
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">User & Role Management</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-user">
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter full name" data-testid="input-user-name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="user@soryouth.com" data-testid="input-user-email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select>
                  <SelectTrigger id="role" data-testid="select-user-role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="sales">Sales Executive</SelectItem>
                    <SelectItem value="engineer">Engineer</SelectItem>
                    <SelectItem value="support">Customer Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" data-testid="button-save-user">Create User</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{user.email}</TableCell>
                <TableCell>
                  <Badge className={roleColors[user.role]} variant="secondary">
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Switch
                    checked={userStatuses[user.id]}
                    onCheckedChange={(checked) => {
                      setUserStatuses({ ...userStatuses, [user.id]: checked });
                      console.log(`User ${user.name} status toggled to: ${checked ? 'Active' : 'Inactive'}`);
                    }}
                    data-testid={`switch-user-status-${user.id}`}
                  />
                  <span className="ml-2 text-sm text-muted-foreground">
                    {userStatuses[user.id] ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" data-testid={`button-edit-user-${user.id}`}>
                    <UserCog className="h-4 w-4" />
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
