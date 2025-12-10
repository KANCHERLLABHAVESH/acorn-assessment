import Layout from "@/components/layout";
import { courts } from "@/lib/mockData";
import CourtCard from "@/components/court-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function Courts() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredCourts = courts.filter(court => {
    const matchesSearch = court.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || court.type.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="bg-muted/30 py-12 mb-8">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">OUR COURTS</h1>
          <p className="text-muted-foreground max-w-2xl">
            Choose from our wide range of professional-grade courts. Whether you prefer indoor comfort or outdoor action, we have the perfect spot for your game.
          </p>
        </div>
      </div>

      <div className="container mb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search courts..." 
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="w-full md:w-48">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <SelectValue placeholder="Filter by type" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="tennis">Tennis</SelectItem>
                <SelectItem value="badminton">Badminton</SelectItem>
                <SelectItem value="basketball">Basketball</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourts.map((court) => (
            <CourtCard key={court.id} court={court} />
          ))}
        </div>

        {filteredCourts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg">No courts found matching your criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
