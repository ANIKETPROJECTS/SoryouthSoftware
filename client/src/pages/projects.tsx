import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

//todo: remove mock functionality
const stages = ["Survey", "Design", "Procurement", "Installation", "Commissioning", "Handover"];

const projects = [
  { id: 1, name: "Solar Rooftop 100kW - Pune", engineer: "Rohit Patil", stage: "Survey", progress: 25, startDate: "2024-12-10", endDate: "2025-02-15" },
  { id: 2, name: "Residential Solar - Thane", engineer: "Sneha Iyer", stage: "Design", progress: 45, startDate: "2024-12-01", endDate: "2025-01-30" },
  { id: 3, name: "Industrial Ground Mount - Nagpur", engineer: "Vikram Deshmukh", stage: "Procurement", progress: 60, startDate: "2024-11-15", endDate: "2025-01-20" },
  { id: 4, name: "Commercial Rooftop - Mumbai", engineer: "Amit Kumar", stage: "Installation", progress: 75, startDate: "2024-11-01", endDate: "2024-12-28" },
  { id: 5, name: "School Campus Solar - Nashik", engineer: "Priya Malhotra", stage: "Commissioning", progress: 90, startDate: "2024-10-20", endDate: "2024-12-25" },
  { id: 6, name: "Warehouse Solar - Pune", engineer: "Rohit Patil", stage: "Survey", progress: 15, startDate: "2024-12-18", endDate: "2025-02-28" },
];

export default function ProjectsPage() {
  const projectsByStage = stages.reduce((acc, stage) => {
    acc[stage] = projects.filter(p => p.stage === stage);
    return acc;
  }, {} as Record<string, typeof projects>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Project Pipeline Tracking</h1>
        <p className="text-muted-foreground">Kanban view of all ongoing solar installation projects</p>
      </div>

      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4">
          {stages.map((stage) => (
            <div key={stage} className="flex-shrink-0 w-80">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>{stage}</span>
                    <Badge variant="secondary">{projectsByStage[stage].length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {projectsByStage[stage].map((project) => (
                    <Card key={project.id} className="cursor-pointer hover-elevate border-l-4 border-l-primary" data-testid={`card-project-${project.id}`}>
                      <CardContent className="p-4 space-y-3">
                        <h3 className="font-semibold text-sm leading-tight">{project.name}</h3>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs bg-primary/10 text-primary">
                              {project.engineer.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">{project.engineer}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progress</span>
                            <span>{project.progress}%</span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                        </div>
                        <div className="flex gap-2 text-xs text-muted-foreground">
                          <span>{new Date(project.startDate).toLocaleDateString("en-IN", { month: 'short', day: 'numeric' })}</span>
                          <span>→</span>
                          <span>{new Date(project.endDate).toLocaleDateString("en-IN", { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
