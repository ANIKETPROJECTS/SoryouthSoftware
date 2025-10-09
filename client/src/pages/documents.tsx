import { FileText, Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const documents = {
  agreements: [
    { id: 1, name: "PPA Agreement - Pune Project.pdf", size: "2.5 MB", date: "2024-12-15" },
    { id: 2, name: "AMC Contract - Mumbai Site.pdf", size: "1.8 MB", date: "2024-12-10" },
  ],
  technical: [
    { id: 3, name: "Solar Panel Layout - Nashik.dwg", size: "5.2 MB", date: "2024-12-18" },
    { id: 4, name: "Electrical Single Line Diagram.pdf", size: "3.1 MB", date: "2024-12-12" },
  ],
  financial: [
    { id: 5, name: "Quotation Q-2024-045.pdf", size: "850 KB", date: "2024-12-20" },
    { id: 6, name: "Invoice INV-2024-128.pdf", size: "650 KB", date: "2024-12-19" },
  ],
  legal: [
    { id: 7, name: "Land Lease Agreement.pdf", size: "1.2 MB", date: "2024-12-08" },
    { id: 8, name: "NOC Certificate.pdf", size: "450 KB", date: "2024-12-05" },
  ],
  templates: [
    { id: 9, name: "Solar Installation Proposal Template.docx", size: "450 KB", date: "2024-01-01", type: "Proposal" },
    { id: 10, name: "Site Survey Report Template.pdf", size: "320 KB", date: "2024-01-01", type: "Survey" },
    { id: 11, name: "Quotation Format - Residential.xlsx", size: "180 KB", date: "2024-01-01", type: "Quotation" },
    { id: 12, name: "Quotation Format - Commercial.xlsx", size: "195 KB", date: "2024-01-01", type: "Quotation" },
    { id: 13, name: "AMC Agreement Template.docx", size: "280 KB", date: "2024-01-01", type: "Agreement" },
    { id: 14, name: "Service Ticket Template.pdf", size: "150 KB", date: "2024-01-01", type: "Service" },
    { id: 15, name: "Invoice Template with GST.xlsx", size: "220 KB", date: "2024-01-01", type: "Invoice" },
    { id: 16, name: "Project Completion Certificate.docx", size: "200 KB", date: "2024-01-01", type: "Certificate" },
    { id: 17, name: "Subsidy Application Form.pdf", size: "380 KB", date: "2024-01-01", type: "Subsidy" },
    { id: 18, name: "NOC Application Template.docx", size: "160 KB", date: "2024-01-01", type: "Legal" },
    { id: 19, name: "Installation Checklist.pdf", size: "240 KB", date: "2024-01-01", type: "Checklist" },
    { id: 20, name: "Customer Feedback Form.pdf", size: "130 KB", date: "2024-01-01", type: "Feedback" },
  ],
};

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Document Repository</h1>
        <Button data-testid="button-upload-document">
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      <Tabs defaultValue="agreements" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="agreements" data-testid="tab-agreements">Agreements</TabsTrigger>
          <TabsTrigger value="technical" data-testid="tab-technical">Technical</TabsTrigger>
          <TabsTrigger value="financial" data-testid="tab-financial">Financial</TabsTrigger>
          <TabsTrigger value="legal" data-testid="tab-legal">Legal</TabsTrigger>
          <TabsTrigger value="templates" data-testid="tab-templates">Templates</TabsTrigger>
        </TabsList>

        {Object.entries(documents).map(([category, docs]) => (
          <TabsContent key={category} value={category}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc) => (
                <Card key={doc.id} className="cursor-pointer hover-elevate" data-testid={`doc-${doc.id}`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{doc.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{doc.size}</span>
                      <span>{new Date(doc.date).toLocaleDateString("en-IN")}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Card>
        <CardContent className="p-12">
          <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover-elevate cursor-pointer" data-testid="dropzone-upload-docs">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground">
              Drag and drop documents here or click to browse
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Supported formats: PDF, DWG, DOC, XLS
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
