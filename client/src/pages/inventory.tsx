import { useState } from "react";
import { Plus, Package, TrendingDown, ArrowDownCircle, History } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";

//todo: remove mock functionality
const inventoryItems = [
  { id: "INV-001", name: "Polycrystalline Solar Panel 540W", category: "Solar Panels", quantity: 245, reorderLevel: 100, location: "Warehouse A", supplier: "Tata Solar", unitPrice: "₹16,000", status: "In Stock" },
  { id: "INV-002", name: "String Inverter 50kW", category: "Inverters", quantity: 28, reorderLevel: 15, location: "Warehouse A", supplier: "Sungrow India", unitPrice: "₹4,25,000", status: "In Stock" },
  { id: "INV-003", name: "Lithium Battery 10kWh", category: "Batteries", quantity: 8, reorderLevel: 20, location: "Warehouse B", supplier: "Exide Energy", unitPrice: "₹5,80,000", status: "Low Stock" },
  { id: "INV-004", name: "DC Cable 6mm² (100m)", category: "Cables", quantity: 156, reorderLevel: 50, location: "Warehouse A", supplier: "Polycab Wires", unitPrice: "₹8,500", status: "In Stock" },
  { id: "INV-005", name: "Mounting Structure - Rooftop", category: "Mounting", quantity: 12, reorderLevel: 25, location: "Warehouse C", supplier: "Mounting India", unitPrice: "₹45,000", status: "Critical" },
  { id: "INV-006", name: "Junction Box IP65", category: "Accessories", quantity: 320, reorderLevel: 100, location: "Warehouse B", supplier: "L&T Switchgear", unitPrice: "₹2,800", status: "In Stock" },
  { id: "INV-007", name: "AC Cable 4mm² (100m)", category: "Cables", quantity: 89, reorderLevel: 40, location: "Warehouse A", supplier: "Havells India", unitPrice: "₹6,200", status: "In Stock" },
  { id: "INV-008", name: "Hybrid Inverter 10kW", category: "Inverters", quantity: 15, reorderLevel: 12, location: "Warehouse B", supplier: "Luminous Power", unitPrice: "₹2,85,000", status: "In Stock" },
];

const stockMovements = [
  { date: "2024-12-23", type: "In", item: "Polycrystalline Solar Panel 540W", quantity: 100, project: "Stock Replenishment", by: "Rohit Patil" },
  { date: "2024-12-22", type: "Out", item: "String Inverter 50kW", quantity: 2, project: "Pune Tech Park", by: "Sneha Iyer" },
  { date: "2024-12-21", type: "Out", item: "DC Cable 6mm²", quantity: 5, project: "Mumbai Industrial", by: "Amit Kumar" },
  { date: "2024-12-20", type: "In", item: "Junction Box IP65", quantity: 50, project: "Stock Replenishment", by: "Vikram Deshmukh" },
];

const lowStockItems = inventoryItems.filter(item => 
  item.status === "Low Stock" || item.status === "Critical"
);

const statusColors: Record<string, string> = {
  "In Stock": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Low Stock": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  "Critical": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  "Out of Stock": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
};

export default function InventoryPage() {
  const [open, setOpen] = useState(false);
  const totalValue = inventoryItems.reduce((sum, item) => 
    sum + (item.quantity * parseInt(item.unitPrice.replace(/[₹,]/g, ""))), 0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-generate-report">
            Generate Report
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-stock">
                <Plus className="h-4 w-4 mr-2" />
                Add Stock
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add Inventory Item</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="item-name">Item Name</Label>
                  <Input id="item-name" placeholder="Enter item name" data-testid="input-item-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger id="category" data-testid="select-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="panels">Solar Panels</SelectItem>
                      <SelectItem value="inverters">Inverters</SelectItem>
                      <SelectItem value="batteries">Batteries</SelectItem>
                      <SelectItem value="cables">Cables</SelectItem>
                      <SelectItem value="mounting">Mounting Structures</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="100" data-testid="input-quantity" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reorder">Reorder Level</Label>
                    <Input id="reorder" type="number" placeholder="50" data-testid="input-reorder" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit-price">Unit Price (₹)</Label>
                  <Input id="unit-price" type="number" placeholder="16000" data-testid="input-unit-price" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Input id="supplier" placeholder="Supplier name" data-testid="input-supplier" />
                </div>
                <Button className="w-full" data-testid="button-save-item">Save Item</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Items</h3>
              <Package className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-total-items">{inventoryItems.length}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Value</h3>
              <Package className="h-5 w-5 text-chart-1" />
            </div>
            <p className="text-3xl font-bold text-chart-1" data-testid="stat-total-value">₹{totalValue.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Low Stock</h3>
              <TrendingDown className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-amber-500" data-testid="stat-low-stock">{lowStockItems.length}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-destructive">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Critical Items</h3>
              <ArrowDownCircle className="h-5 w-5 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-destructive" data-testid="stat-critical">
              {inventoryItems.filter(i => i.status === "Critical").length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">All Items</TabsTrigger>
          <TabsTrigger value="low-stock" data-testid="tab-low-stock">Low Stock</TabsTrigger>
          <TabsTrigger value="movements" data-testid="tab-movements">Stock Movements</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Unit Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventoryItems.map((item) => (
                  <TableRow key={item.id} className="cursor-pointer hover-elevate" data-testid={`row-item-${item.id}`}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{item.quantity}</span>
                          <span className="text-xs text-muted-foreground">/ {item.reorderLevel}</span>
                        </div>
                        <Progress 
                          value={(item.quantity / item.reorderLevel) * 100} 
                          className="h-1"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{item.location}</TableCell>
                    <TableCell className="font-semibold">{item.unitPrice}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[item.status]} variant="secondary">
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="low-stock">
          <Card>
            <CardHeader>
              <CardTitle>Items Requiring Reorder</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`low-stock-${item.id}`}>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">Current: {item.quantity} | Reorder at: {item.reorderLevel}</p>
                    <p className="text-xs text-muted-foreground mt-1">Supplier: {item.supplier}</p>
                  </div>
                  <Button variant="outline" size="sm" data-testid={`button-reorder-${item.id}`}>
                    Create PO
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movements">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Stock Movements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Project/Purpose</TableHead>
                    <TableHead>By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockMovements.map((movement, index) => (
                    <TableRow key={index} data-testid={`movement-${index}`}>
                      <TableCell>{new Date(movement.date).toLocaleDateString("en-IN")}</TableCell>
                      <TableCell>
                        <Badge variant={movement.type === "In" ? "default" : "secondary"}>
                          {movement.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{movement.item}</TableCell>
                      <TableCell className="font-semibold">{movement.quantity}</TableCell>
                      <TableCell>{movement.project}</TableCell>
                      <TableCell>{movement.by}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
