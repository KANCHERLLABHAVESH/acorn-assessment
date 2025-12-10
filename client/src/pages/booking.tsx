import Layout from "@/components/layout";
import { useRoute, Link } from "wouter";
import { useData } from "@/lib/data-provider";
import { useState, useMemo, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { format, isWeekend } from "date-fns";
import { User, DollarSign, Clock, Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
];

export default function Booking() {
  const [, params] = useRoute("/book/:id");
  const { courts, coaches, equipment, pricingRules } = useData();
  const courtId = params?.id;
  const court = courts.find(c => c.id === courtId);
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [courtId]);

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [selectedCoach, setSelectedCoach] = useState<string>("none");
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Filter available coaches
  const availableCoaches = coaches.filter(c => c.isAvailable && c.specialty === court?.type);

  // Handle slot selection with continuity logic
  const handleSlotClick = (slot: string) => {
    const hour = parseInt(slot.split(":")[0]);
    
    if (selectedSlots.length === 0) {
      setSelectedSlots([slot]);
      return;
    }

    const hours = selectedSlots.map(s => parseInt(s.split(":")[0])).sort((a, b) => a - b);
    const min = hours[0];
    const max = hours[hours.length - 1];

    if (selectedSlots.includes(slot)) {
      // If clicking an already selected slot
      if (hour === min) {
        // Unselect first slot
        setSelectedSlots(selectedSlots.filter(s => s !== slot));
      } else if (hour === max) {
        // Unselect last slot
        setSelectedSlots(selectedSlots.filter(s => s !== slot));
      } else {
        // Clicking middle slot -> Reset to just this slot (or clear, but reset is safer UX)
        setSelectedSlots([slot]);
      }
      return;
    }

    // Adding a new slot
    if (hour === min - 1 || hour === max + 1) {
      // Continuous - Add it
      const newSlots = [...selectedSlots, slot].sort();
      setSelectedSlots(newSlots);
    } else {
      // Gap detected or non-continuous -> Reset to just the new slot
      setSelectedSlots([slot]);
    }
  };

  // Pricing Engine Logic
  const priceBreakdown = useMemo(() => {
    if (!court || !date || selectedSlots.length === 0) return null;

    let totalBase = 0;
    let totalMultipliers = 0; // Just for display sum or tracking
    let fees = [];

    // Calculate per-slot costs
    let slotsTotal = 0;

    selectedSlots.forEach(slot => {
      let slotRate = court.basePrice;
      const hour = parseInt(slot.split(":")[0]);

      // 1. Weekend Rule
      if (isWeekend(date)) {
        const rule = pricingRules.find(r => r.condition === "weekend");
        if (rule) {
          slotRate *= rule.value;
        }
      }

      // 2. Peak Hours Rule
      if (hour >= 18 && hour <= 21) {
        const rule = pricingRules.find(r => r.condition === "peak_hours");
        if (rule) {
          slotRate *= rule.value;
        }
      }
      
      slotsTotal += slotRate;
    });

    const avgHourlyRate = slotsTotal / selectedSlots.length;

    // 3. Coach Fee (Hourly * Number of Slots)
    const coach = coaches.find(c => c.id === selectedCoach);
    if (coach) {
      fees.push({ 
        name: `Coach: ${coach.name}`, 
        amount: coach.hourlyRate * selectedSlots.length 
      });
    }

    // 4. Equipment Fee (Flat per session or per hour? Let's do per session/booking for simplicity as they are "rentals")
    // If we want to match previous logic which added to "hourly rate", it implies per hour.
    // Let's assume Equipment is PER BOOKING (Fixed Fee) for this implementation to distinguish it.
    // OR keep it per hour if that's standard. Let's do Per Booking for equipment to be user friendly.
    // Actually, normally you rent shoes for the session.
    selectedEquipment.forEach(eqId => {
      const item = equipment.find(e => e.id === eqId);
      if (item) {
        fees.push({ name: `Rent: ${item.name}`, amount: item.price });
      }
    });

    const totalFees = fees.reduce((acc, curr) => acc + curr.amount, 0);
    const total = slotsTotal + totalFees;

    return {
      base: court.basePrice,
      slotsCount: selectedSlots.length,
      avgHourlyRate, // Display average if mixed
      fees,
      total
    };
  }, [court, date, selectedSlots, selectedCoach, selectedEquipment]);

  const handleBooking = () => {
    if (!date || selectedSlots.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please select a date and at least one time slot.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Booking Confirmed! 🏸",
        description: `You have successfully booked ${court?.name} for ${selectedSlots.length} hour(s) on ${format(date, "MMM dd")}.`,
      });
      // Reset form
      setSelectedSlots([]);
      setSelectedCoach("none");
      setSelectedEquipment([]);
    }, 1500);
  };

  if (!court) return <Layout><div>Court not found</div></Layout>;

  return (
    <Layout>
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Court Info & Calendar */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Link href="/courts" className="hover:text-primary transition-colors">Courts</Link>
                <span>/</span>
                <span>Booking</span>
              </div>
              <h1 className="text-4xl font-bold mb-4">{court.name}</h1>
              <div className="flex gap-4">
                 <Badge variant="secondary" className="text-sm px-3 py-1">{court.type}</Badge>
                 <Badge variant="outline" className="text-sm px-3 py-1">{court.isIndoor ? "Indoor" : "Outdoor"}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5 text-primary" /> Select Date
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" /> Select Time
                  </CardTitle>
                  <CardDescription>Available slots for {date ? format(date, "MMM dd") : "selected date"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map(slot => (
                      <Button
                        key={slot}
                        variant={selectedSlots.includes(slot) ? "default" : "outline"}
                        className={selectedSlots.includes(slot) ? "bg-primary hover:bg-primary/90" : ""}
                        onClick={() => handleSlotClick(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Extras & Add-ons</CardTitle>
                <CardDescription>Enhance your session with professional coaching and equipment.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div className="space-y-3">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <User className="h-4 w-4" /> Professional Coach
                  </label>
                  <Select value={selectedCoach} onValueChange={setSelectedCoach}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a coach" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Coach</SelectItem>
                      {availableCoaches.length > 0 ? (
                        availableCoaches.map(coach => (
                          <SelectItem key={coach.id} value={coach.id}>
                            {coach.name} (+${coach.hourlyRate}/hr)
                          </SelectItem>
                        ))
                      ) : (
                         <SelectItem value="unavailable" disabled>No coaches available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {selectedCoach !== "none" && (
                    <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-md">
                      <img 
                        src={coaches.find(c => c.id === selectedCoach)?.image} 
                        alt="Coach" 
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold">{coaches.find(c => c.id === selectedCoach)?.name}</p>
                        <p className="text-xs text-muted-foreground">Specialty: {coaches.find(c => c.id === selectedCoach)?.specialty}</p>
                      </div>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-3">
                  <label className="text-sm font-medium">Equipment Rental</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {equipment.map(item => (
                      <div key={item.id} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 transition-colors">
                        <Checkbox 
                          id={item.id} 
                          checked={selectedEquipment.includes(item.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedEquipment([...selectedEquipment, item.id]);
                            } else {
                              setSelectedEquipment(selectedEquipment.filter(id => id !== item.id));
                            }
                          }}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <label
                            htmlFor={item.id}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {item.name}
                          </label>
                          <p className="text-xs text-muted-foreground">
                            +${item.price}/session
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="border-primary/20 shadow-lg">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  
                  {priceBreakdown ? (
                    <>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Base Rate</span>
                          <span>${priceBreakdown.base.toFixed(2)}/hr</span>
                        </div>
                        
                        <div className="flex justify-between font-medium text-primary">
                          <span>Selected Hours</span>
                          <span>{priceBreakdown.slotsCount} hrs</span>
                        </div>

                        <Separator className="my-2"/>

                        <div className="flex justify-between font-medium">
                          <span>Avg. Hourly Rate</span>
                          <span>${priceBreakdown.avgHourlyRate.toFixed(2)}</span>
                        </div>
                        
                        <div className="py-2 space-y-2">
                          {priceBreakdown.fees.map((fee, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span className="text-muted-foreground">{fee.name}</span>
                              <span>+${fee.amount.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator className="my-2"/>
                      
                      <div className="flex justify-between items-end">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-bold text-3xl text-primary">${priceBreakdown.total.toFixed(2)}</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      Select a date and time to view pricing.
                    </div>
                  )}

                  <Button 
                    className="w-full h-12 text-lg mt-4" 
                    size="lg"
                    disabled={selectedSlots.length === 0 || isProcessing}
                    onClick={handleBooking}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing
                      </>
                    ) : (
                      "Confirm Booking"
                    )}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    No payment required for mock booking.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
