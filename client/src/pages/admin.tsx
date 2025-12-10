import Layout from "@/components/layout";
import { courts, coaches, equipment, pricingRules } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit2, Trash2, TrendingUp, Users, Package, Settings, Circle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Redirect } from "wouter";

export default function Admin() {
  const { isAdmin } = useAuth();
  // Local state for coaches to simulate availability toggling
  const [localCoaches, setLocalCoaches] = useState(coaches);

  if (!isAdmin) {
    return <Redirect to="/login" />;
  }

  const toggleCoachAvailability = (id: string) => {
    setLocalCoaches(prev => prev.map(coach => 
      coach.id === id ? { ...coach, isAvailable: !coach.isAvailable } : coach
    ));
    // In a real app, this would be an API call
    // Updating the mock data reference for other components (hack for prototype)
    const coachIndex = coaches.findIndex(c => c.id === id);
    if (coachIndex !== -1) {
      coaches[coachIndex].isAvailable = !coaches[coachIndex].isAvailable;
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
          <Button>
            <Plus className="h-4 w-4 mr-2" /> Add New Item
          </Button>
        </div>

        <Tabs defaultValue="coaches" className="space-y-6">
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
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Edit2 className="h-4 w-4"/></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4"/></Button>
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
              {localCoaches.map(coach => (
                <Card key={coach.id} className={coach.isAvailable ? "" : "opacity-75 bg-muted/20"}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      {coach.name}
                      <span className={`flex h-2 w-2 rounded-full ${coach.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                    </CardTitle>
                    <div className="flex items-center gap-2">
                       <Switch 
                          checked={coach.isAvailable} 
                          onCheckedChange={() => toggleCoachAvailability(coach.id)}
                       />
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
                          <Button variant="outline" size="sm">Edit</Button>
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
                          <Button variant="outline" size="sm">Edit</Button>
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
