import heroImage from "@assets/generated_images/action_shot_of_badminton_game.png";
import indoorCourt from "@assets/generated_images/indoor_badminton_court.png";
import outdoorCourt from "@assets/generated_images/outdoor_badminton_court.png";

export type CourtType = "Badminton";

export interface Court {
  id: string;
  name: string;
  type: CourtType;
  image: string;
  basePrice: number;
  isIndoor: boolean;
}

export interface Coach {
  id: string;
  name: string;
  specialty: CourtType;
  hourlyRate: number;
  image: string;
  isAvailable: boolean; // Added field
}

export interface Equipment {
  id: string;
  name: string;
  price: number;
  type: "Racket" | "Shoes" | "Shuttlecock";
}

export interface PricingRule {
  id: string;
  name: string;
  type: "multiplier" | "fixed";
  value: number;
  condition: "weekend" | "peak_hours" | "holiday";
}

export const courts: Court[] = [
  {
    id: "c1",
    name: "Premier Indoor Court 1",
    type: "Badminton",
    image: indoorCourt,
    basePrice: 40,
    isIndoor: true,
  },
  {
    id: "c2",
    name: "Premier Indoor Court 2",
    type: "Badminton",
    image: indoorCourt,
    basePrice: 40,
    isIndoor: true,
  },
  {
    id: "c3",
    name: "Garden Court (Outdoor)",
    type: "Badminton",
    image: outdoorCourt,
    basePrice: 25,
    isIndoor: false,
  },
  {
    id: "c4",
    name: "Pro Arena Center",
    type: "Badminton",
    image: indoorCourt,
    basePrice: 55,
    isIndoor: true,
  },
];

// Made mutable for admin updates in mock environment
export let coaches: Coach[] = [
  {
    id: "coach1",
    name: "David Chen",
    specialty: "Badminton",
    hourlyRate: 45,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    isAvailable: true,
  },
  {
    id: "coach2",
    name: "Sarah Lee",
    specialty: "Badminton",
    hourlyRate: 50,
    image: "https://images.unsplash.com/photo-1619895862022-09114b41f16f?auto=format&fit=crop&q=80&w=200&h=200",
    isAvailable: true,
  },
];

export const equipment: Equipment[] = [
  { id: "eq1", name: "Yonex Pro Racket", price: 10, type: "Racket" },
  { id: "eq2", name: "Standard Racket", price: 5, type: "Racket" },
  { id: "eq3", name: "Nylon Shuttlecock (Tube)", price: 8, type: "Shuttlecock" },
  { id: "eq4", name: "Pro Court Shoes", price: 12, type: "Shoes" },
];

export const pricingRules: PricingRule[] = [
  { id: "pr1", name: "Weekend Surge", type: "multiplier", value: 1.15, condition: "weekend" },
  { id: "pr2", name: "Prime Time (6PM-10PM)", type: "multiplier", value: 1.25, condition: "peak_hours" },
];

export const heroAsset = heroImage;
