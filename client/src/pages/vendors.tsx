import { useState } from "react";
import { Plus, Building2, ShoppingCart, Star } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

//todo: remove mock functionality
const vendors = [
  { id: "VEN-001", name: "Tata Solar", category: "Solar Panels", contact: "Rajesh Kumar", phone: "+91 98765 12345", email: "sales@tatasolar.com", rating: 4.8, totalOrders: 45, status: "Active" },
  { id: "VEN-002", name: "Sungrow India", category: "Inverters", contact: "Priya Sharma", phone: "+91 98234 56789", email: "info@sungrow.in", rating: 4.6, totalOrders: 32, status: "Active" },
  { id: "VEN-003", name: "Exide Energy", category: "Batteries", contact: "Amit Patel", phone: "+91 97456 78901", email: "sales@exideenergy.com", rating: 4.5, totalOrders: 18, status: "Active" },
  { id: "VEN-004", name: "Polycab Wires", category: "Cables", contact: "Sneha Desai", phone: "+91 96543 21098", email: "orders@polycab.com", rating: 4.7, totalOrders: 67, status: "Active" },
  { id: "VEN-005", name: "Mounting India", category: "Mounting Structures", contact: "Vikram Singh", phone: "+91 95321 45678", email: "sales@mountingindia.com", rating: 4.3, totalOrders: 28, status: "Active" },
];

const purchaseOrders = [
  { id: "PO-2024-145", vendor: "Tata Solar", item: "Polycrystalline Panels 540W", quantity: 100, amount: "₹16,00,000", orderDate: "2024-12-20", deliveryDate: "2024-12-28", status: "In Transit" },
  { id: "PO-2024-146", vendor: "Sungrow India", item: "String Inverter 50kW", quantity: 5, amount: "₹21,25,000", orderDate: "2024-12-22", deliveryDate: "2024-12-30", status: "Processing" },
  { id: "PO-2024-147", vendor: "Polycab Wires", item: "DC Cable 6mm² - 50 Rolls", quantity: 50, amount: "₹4,25,000", orderDate: "2024-12-18", deliveryDate: "2024-12-26", status: "Delivered" },
];

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Inactive: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  "In Transit": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Processing: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function VendorsPage() {
  const [openVendor, setOpenVendor] = useState(false);
  const [openPO, setOpenPO] = useState(false);
  const avgRating = vendors.reduce((sum, v) => sum + v.rating, 0) / vendors.length;
  const totalOrders = purchaseOrders.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Vendor Management</h1>
        <div className="flex gap-2">
          <Dialog open={openPO} onOpenChange={setOpenPO}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-create-po">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Create PO
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create Purchase Order</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="po-vendor">Vendor</Label>
                  <Input id="po-vendor" placeholder="Select or enter vendor" data-testid="input-po-vendor" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="po-item">Item Description</Label>
                  <Input id="po-item" placeholder="Item name and specifications" data-testid="input-po-item" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="po-quantity">Quantity</Label>
                    <Input id="po-quantity" type="number" placeholder="100" data-testid="input-po-quantity" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="po-amount">Amount (₹)</Label>
                    <Input id="po-amount" type="number" placeholder="1600000" data-testid="input-po-amount" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="po-delivery">Expected Delivery</Label>
                  <Input id="po-delivery" type="date" data-testid="input-po-delivery" />
                </div>
                <Button className="w-full" data-testid="button-save-po">Create Purchase Order</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={openVendor} onOpenChange={setOpenVendor}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-vendor">
                <Plus className="h-4 w-4 mr-2" />
                Add Vendor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Vendor</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="vendor-name">Company Name</Label>
                  <Input id="vendor-name" placeholder="Enter company name" data-testid="input-vendor-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendor-category">Category</Label>
                  <Input id="vendor-category" placeholder="e.g., Solar Panels, Inverters" data-testid="input-vendor-category" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendor-contact">Contact Person</Label>
                  <Input id="vendor-contact" placeholder="Contact person name" data-testid="input-vendor-contact" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vendor-phone">Phone</Label>
                    <Input id="vendor-phone" placeholder="+91 98765 43210" data-testid="input-vendor-phone" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendor-email">Email</Label>
                    <Input id="vendor-email" type="email" placeholder="sales@vendor.com" data-testid="input-vendor-email" />
                  </div>
                </div>
                <Button className="w-full" data-testid="button-save-vendor">Add Vendor</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Total Vendors</h3>
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-total-vendors">{vendors.length}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Avg Rating</h3>
              <Star className="h-5 w-5 text-chart-2 fill-chart-2" />
            </div>
            <p className="text-3xl font-bold text-chart-2" data-testid="stat-avg-rating">{avgRating.toFixed(1)}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-chart-3">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Purchase Orders</h3>
              <ShoppingCart className="h-5 w-5 text-chart-3" />
            </div>
            <p className="text-3xl font-bold text-chart-3" data-testid="stat-purchase-orders">{totalOrders}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase">Active Vendors</h3>
              <Building2 className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-amber-500" data-testid="stat-active-vendors">
              {vendors.filter(v => v.status === "Active").length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="vendors" className="space-y-4">
        <TabsList>
          <TabsTrigger value="vendors" data-testid="tab-vendors">All Vendors</TabsTrigger>
          <TabsTrigger value="orders" data-testid="tab-orders">Purchase Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="vendors">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor ID</TableHead>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Total Orders</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendors.map((vendor) => (
                  <TableRow key={vendor.id} className="cursor-pointer hover-elevate" data-testid={`row-vendor-${vendor.id}`}>
                    <TableCell className="font-mono text-sm">{vendor.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {vendor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{vendor.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{vendor.category}</TableCell>
                    <TableCell>{vendor.contact}</TableCell>
                    <TableCell className="font-mono text-sm">{vendor.phone}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-chart-2 fill-chart-2" />
                        <span className="font-semibold">{vendor.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{vendor.totalOrders}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[vendor.status]} variant="secondary">
                        {vendor.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PO Number</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Order Date</TableHead>
                  <TableHead>Delivery Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchaseOrders.map((po) => (
                  <TableRow key={po.id} className="cursor-pointer hover-elevate" data-testid={`row-po-${po.id}`}>
                    <TableCell className="font-mono text-sm">{po.id}</TableCell>
                    <TableCell className="font-medium">{po.vendor}</TableCell>
                    <TableCell>{po.item}</TableCell>
                    <TableCell className="font-semibold">{po.quantity}</TableCell>
                    <TableCell className="font-bold text-chart-1">{po.amount}</TableCell>
                    <TableCell>{new Date(po.orderDate).toLocaleDateString("en-IN")}</TableCell>
                    <TableCell>{new Date(po.deliveryDate).toLocaleDateString("en-IN")}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[po.status]} variant="secondary">
                        {po.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
