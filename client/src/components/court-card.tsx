import { Court } from "@/lib/mockData";
import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, DollarSign, MapPin } from "lucide-react";

interface CourtCardProps {
  court: Court;
}

export default function CourtCard({ court }: CourtCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={court.image}
          alt={court.name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <Badge variant={court.isIndoor ? "secondary" : "default"} className="font-bold">
            {court.isIndoor ? "INDOOR" : "OUTDOOR"}
          </Badge>
        </div>
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <Badge variant="outline" className="mb-2">{court.type}</Badge>
            <CardTitle className="text-xl">{court.name}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span className="font-semibold text-foreground">${court.basePrice}</span>/hr
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>Up to 4 players</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/book/${court.id}`} className="w-full">
          <a className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
            Book Slot
          </a>
        </Link>
      </CardFooter>
    </Card>
  );
}
