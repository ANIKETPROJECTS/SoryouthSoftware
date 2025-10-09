import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";

//todo: remove mock functionality
const notifications = [
  { id: 1, type: "AMC Renewal", message: "AMC renewal due for Rooftop Solar - Pune", time: "2 hours ago" },
  { id: 2, type: "Approval", message: "Quotation #Q-2024-045 pending approval", time: "5 hours ago" },
  { id: 3, type: "Reminder", message: "Site survey scheduled for tomorrow at Nashik", time: "1 day ago" },
];

export function NotificationsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
          <Bell className="h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
            {notifications.length}
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.map((notif) => (
          <DropdownMenuItem key={notif.id} className="flex flex-col items-start py-3 cursor-pointer">
            <div className="font-medium text-sm">{notif.type}</div>
            <div className="text-sm text-muted-foreground">{notif.message}</div>
            <div className="text-xs text-muted-foreground mt-1">{notif.time}</div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
