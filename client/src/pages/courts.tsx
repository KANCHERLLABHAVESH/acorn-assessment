import Layout from "@/components/layout";
import { useData } from "@/lib/data-provider";
import CourtCard from "@/components/court-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal, Sun, Cloud } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Courts() {
  const { courts } = useData();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredCourts = courts.filter(court => {
    const matchesSearch = court.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || 
                         (filter === "indoor" && court.isIndoor) || 
                         (filter === "outdoor" && !court.isIndoor);
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="bg-primary/5 py-12 mb-8 border-b">
        <div className="container">
          <h1 className="text-4xl font-display font-bold mb-4 uppercase tracking-tight">Select Your Arena</h1>
          <p className="text-muted-foreground max-w-2xl">
            Premium badminton flooring, perfect lighting, and professional nets. Book your court now.
          </p>
        </div>
      </div>

      <div className="container mb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by court name..." 
              className="pl-10 bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Tabs defaultValue="all" value={filter} onValueChange={setFilter} className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all">All Courts</TabsTrigger>
              <TabsTrigger value="indoor" className="gap-2"><Cloud className="h-4 w-4"/> Indoor</TabsTrigger>
              <TabsTrigger value="outdoor" className="gap-2"><Sun className="h-4 w-4"/> Outdoor</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourts.map((court) => (
            <CourtCard key={court.id} court={court} />
          ))}
        </div>

        {filteredCourts.length === 0 && (
          <div className="text-center py-24 bg-muted/20 rounded-lg border-dashed border-2">
            <p className="text-muted-foreground text-lg">No courts available matching your criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
