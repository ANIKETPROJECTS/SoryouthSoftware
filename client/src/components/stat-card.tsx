import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
}

export function StatCard({ 
  title, 
  value, 
  change, 
  changeType = "neutral", 
  icon: Icon,
  iconColor = "text-primary",
  iconBgColor = "bg-primary/10"
}: StatCardProps) {
  const changeColors = {
    positive: "text-chart-1",
    negative: "text-destructive",
    neutral: "text-muted-foreground"
  };

  return (
    <Card className="border border-card-border shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <div className={`p-2.5 rounded-lg ${iconBgColor}`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-3xl font-semibold tabular-nums" data-testid={`stat-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {value}
          </p>
          {change && (
            <p className={`text-sm font-medium ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
