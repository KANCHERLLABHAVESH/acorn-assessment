import Layout from "@/components/layout";
import { useData } from "@/lib/data-provider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, TrendingUp, Users, Package, Settings, Circle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Redirect } from "wouter";
import { Court, Coach, Equipment, PricingRule } from "@/lib/mockData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Admin() {
  const { isAdmin } = useAuth();
  const { 
    courts, coaches, equipment, pricingRules,
    updateCourt, addCourt, deleteCourt,
    updateCoach, addCoach, deleteCoach,
    updateEquipment, addEquipment, deleteEquipment,
    updatePricingRule, addPricingRule, deletePricingRule
  } = useData();

  const [activeTab, setActiveTab] = useState("courts");

  // Generic Edit States
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);

  if (!isAdmin) {
    return <Redirect to="/login" />;
  }

  const openEdit = (item: any) => {
    setEditingItem(item);
    setIsAddMode(false);
    setIsDialogOpen(true);
  };

  const openAdd = () => {
    setEditingItem({});
    setIsAddMode(true);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (activeTab === "courts") {
      if (isAddMode) {
        addCourt({ ...editingItem, id: `c${Date.now()}`, image: editingItem.image || "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=800" } as Court);
      } else {
        updateCourt(editingItem);
      }
    } else if (activeTab === "coaches") {
      if (isAddMode) {
        addCoach({ ...editingItem, id: `coach${Date.now()}`, isAvailable: true, image: editingItem.image || "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200&h=200" } as Coach);
      } else {
        updateCoach(editingItem);
      }
    } else if (activeTab === "equipment") {
      if (isAddMode) {
        addEquipment({ ...editingItem, id: `eq${Date.now()}` } as Equipment);
      } else {
        updateEquipment(editingItem);
      }
    } else if (activeTab === "pricing") {
      if (isAddMode) {
        addPricingRule({ ...editingItem, id: `pr${Date.now()}` } as PricingRule);
      } else {
        updatePricingRule(editingItem);
      }
    }
    setIsDialogOpen(false);
  };

  const renderDialogContent = () => {
    switch (activeTab) {
      case "courts":
        return (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Name</Label>
              <Input className="col-span-3" value={editingItem?.name || ""} onChange={e => setEditingItem({...editingItem, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Price/Hr</Label>
              <Input type="number" className="col-span-3" value={editingItem?.basePrice || ""} onChange={e => setEditingItem({...editingItem, basePrice: parseFloat(e.target.value)})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Image URL</Label>
              <Input className="col-span-3" value={editingItem?.image || ""} onChange={e => setEditingItem({...editingItem, image: e.target.value})} placeholder="https://..." />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Type</Label>
              <Select value={editingItem?.type || "Badminton"} onValueChange={v => setEditingItem({...editingItem, type: v})}>
                 <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                 <SelectContent><SelectItem value="Badminton">Badminton</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Setting</Label>
               <div className="flex items-center gap-2 col-span-3">
                  <Switch checked={editingItem?.isIndoor || false} onCheckedChange={c => setEditingItem({...editingItem, isIndoor: c})} />
                  <span>{editingItem?.isIndoor ? "Indoor" : "Outdoor"}</span>
               </div>
            </div>
          </div>
        );
      case "coaches":
        return (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Name</Label>
              <Input className="col-span-3" value={editingItem?.name || ""} onChange={e => setEditingItem({...editingItem, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Rate/Hr</Label>
              <Input type="number" className="col-span-3" value={editingItem?.hourlyRate || ""} onChange={e => setEditingItem({...editingItem, hourlyRate: parseFloat(e.target.value)})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Image URL</Label>
              <Input className="col-span-3" value={editingItem?.image || ""} onChange={e => setEditingItem({...editingItem, image: e.target.value})} placeholder="https://..." />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Specialty</Label>
              <Select value={editingItem?.specialty || "Badminton"} onValueChange={v => setEditingItem({...editingItem, specialty: v})}>
                 <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                 <SelectContent><SelectItem value="Badminton">Badminton</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
        );
      case "equipment":
        return (
           <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Name</Label>
              <Input className="col-span-3" value={editingItem?.name || ""} onChange={e => setEditingItem({...editingItem, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Price</Label>
              <Input type="number" className="col-span-3" value={editingItem?.price || ""} onChange={e => setEditingItem({...editingItem, price: parseFloat(e.target.value)})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Type</Label>
               <Select value={editingItem?.type || "Racket"} onValueChange={v => setEditingItem({...editingItem, type: v})}>
                 <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                 <SelectContent>
                    <SelectItem value="Racket">Racket</SelectItem>
                    <SelectItem value="Shoes">Shoes</SelectItem>
                    <SelectItem value="Shuttlecock">Shuttlecock</SelectItem>
                 </SelectContent>
              </Select>
            </div>
          </div>
        );
      case "pricing":
         return (
           <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Rule Name</Label>
              <Input className="col-span-3" value={editingItem?.name || ""} onChange={e => setEditingItem({...editingItem, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Condition</Label>
               <Select value={editingItem?.condition || "weekend"} onValueChange={v => setEditingItem({...editingItem, condition: v})}>
                 <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                 <SelectContent>
                    <SelectItem value="weekend">Weekend</SelectItem>
                    <SelectItem value="peak_hours">Peak Hours</SelectItem>
                    <SelectItem value="holiday">Holiday</SelectItem>
                 </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Type</Label>
               <Select value={editingItem?.type || "multiplier"} onValueChange={v => setEditingItem({...editingItem, type: v})}>
                 <SelectTrigger className="col-span-3"><SelectValue /></SelectTrigger>
                 <SelectContent>
                    <SelectItem value="multiplier">Multiplier</SelectItem>
                    <SelectItem value="fixed">Fixed Add-on</SelectItem>
                 </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Value</Label>
              <Input type="number" className="col-span-3" value={editingItem?.value || ""} onChange={e => setEditingItem({...editingItem, value: parseFloat(e.target.value)})} />
            </div>
          </div>
         );
      default: return null;
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage courts, resources, and pricing rules.</p>
          </div>
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4 mr-2" /> Add New {activeTab.slice(0, -1)}
          </Button>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{isAddMode ? "Add New" : "Edit"} {activeTab.slice(0, -1)}</DialogTitle>
              <DialogDescription>Make changes to the item here. Click save when you're done.</DialogDescription>
            </DialogHeader>
            {renderDialogContent()}
            <DialogFooter>
              <Button onClick={handleSave}>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
            <TabsTrigger value="courts">Courts</TabsTrigger>
            <TabsTrigger value="coaches">Coaches</TabsTrigger>
            <TabsTrigger value="equipment">Equipment</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>

          <TabsContent value="courts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courts.map(court => (
                <Card key={court.id}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {court.name}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(court)}><Edit2 className="h-4 w-4"/></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteCourt(court.id)}><Trash2 className="h-4 w-4"/></Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${court.basePrice}/hr</div>
                    <p className="text-xs text-muted-foreground">
                      {court.type} • {court.isIndoor ? "Indoor" : "Outdoor"}
                    </p>
                    <div className="mt-4 h-[100px] w-full rounded-md overflow-hidden">
                      <img src={court.image} className="w-full h-full object-cover" alt={court.name} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="coaches">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coaches.map(coach => (
                <Card key={coach.id} className={coach.isAvailable ? "" : "opacity-75 bg-muted/20"}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      {coach.name}
                      <span className={`flex h-2 w-2 rounded-full ${coach.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                    </CardTitle>
                    <div className="flex items-center gap-2">
                       <Switch 
                          checked={coach.isAvailable} 
                          onCheckedChange={() => updateCoach({...coach, isAvailable: !coach.isAvailable})}
                       />
                       <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(coach)}><Edit2 className="h-4 w-4"/></Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteCoach(coach.id)}><Trash2 className="h-4 w-4"/></Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 mb-4">
                      <img src={coach.image} className={`w-12 h-12 rounded-full object-cover ${!coach.isAvailable && 'grayscale'}`} alt={coach.name} />
                      <div>
                        <div className="text-2xl font-bold">${coach.hourlyRate}/hr</div>
                        <p className="text-xs text-muted-foreground">{coach.specialty}</p>
                        <p className="text-xs font-medium mt-1">
                          {coach.isAvailable ? "Available for booking" : "Currently Unavailable"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="equipment">
             <Card>
                <CardHeader>
                  <CardTitle>Equipment Inventory</CardTitle>
                  <CardDescription>Manage rental equipment prices and stock.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {equipment.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            <Package className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.type}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className="font-bold">${item.price}</span>
                          <Button variant="outline" size="sm" onClick={() => openEdit(item)}>Edit</Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteEquipment(item.id)}><Trash2 className="h-4 w-4"/></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
             </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <Card>
                <CardHeader>
                  <CardTitle>Dynamic Pricing Rules</CardTitle>
                  <CardDescription>Configure price multipliers and surcharges.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pricingRules.map(rule => (
                      <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                            <TrendingUp className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-medium">{rule.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Type: {rule.type} • Condition: {rule.condition}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className="font-bold text-lg">
                            {rule.type === 'multiplier' ? `x${rule.value}` : `+$${rule.value}`}
                          </span>
                          <Button variant="outline" size="sm" onClick={() => openEdit(rule)}>Edit</Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deletePricingRule(rule.id)}><Trash2 className="h-4 w-4"/></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
             </Card>
          </TabsContent>

        </Tabs>
      </div>
    </Layout>
  );
}
