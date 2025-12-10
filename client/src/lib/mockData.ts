import heroImage from "@assets/generated_images/dynamic_sports_facility_hero_image_with_tennis_players.png";
import tennisCourt from "@assets/generated_images/professional_tennis_court_surface.png";
import badmintonCourt from "@assets/generated_images/indoor_badminton_court.png";
import basketballCourt from "@assets/generated_images/indoor_basketball_court.png";

export type CourtType = "Tennis" | "Badminton" | "Basketball";

export interface Court {
  id: string;
  name: string;
  type: CourtType;
  image: string;
  basePrice: number; // Price per hour
  isIndoor: boolean;
}

export interface Coach {
  id: string;
  name: string;
  specialty: CourtType;
  hourlyRate: number;
  image: string;
}

export interface Equipment {
  id: string;
  name: string;
  price: number;
  type: "Racket" | "Shoes" | "Ball";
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
    name: "Centre Court",
    type: "Tennis",
    image: tennisCourt,
    basePrice: 50,
    isIndoor: false,
  },
  {
    id: "c2",
    name: "Court 2",
    type: "Tennis",
    image: tennisCourt,
    basePrice: 40,
    isIndoor: false,
  },
  {
    id: "c3",
    name: "Indoor Arena 1",
    type: "Badminton",
    image: badmintonCourt,
    basePrice: 30,
    isIndoor: true,
  },
  {
    id: "c4",
    name: "Indoor Arena 2",
    type: "Badminton",
    image: badmintonCourt,
    basePrice: 30,
    isIndoor: true,
  },
  {
    id: "c5",
    name: "Main Hall",
    type: "Basketball",
    image: basketballCourt,
    basePrice: 80,
    isIndoor: true,
  },
];

export const coaches: Coach[] = [
  {
    id: "coach1",
    name: "Sarah Jenkins",
    specialty: "Tennis",
    hourlyRate: 60,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    id: "coach2",
    name: "Mike Ross",
    specialty: "Basketball",
    hourlyRate: 50,
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    id: "coach3",
    name: "David Chen",
    specialty: "Badminton",
    hourlyRate: 45,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
  },
];

export const equipment: Equipment[] = [
  { id: "eq1", name: "Pro Tennis Racket", price: 15, type: "Racket" },
  { id: "eq2", name: "Badminton Racket", price: 10, type: "Racket" },
  { id: "eq3", name: "Basketball", price: 5, type: "Ball" },
  { id: "eq4", name: "Court Shoes", price: 12, type: "Shoes" },
];

export const pricingRules: PricingRule[] = [
  { id: "pr1", name: "Weekend Surge", type: "multiplier", value: 1.2, condition: "weekend" },
  { id: "pr2", name: "Peak Hours (6PM-9PM)", type: "multiplier", value: 1.5, condition: "peak_hours" },
];

export const heroAsset = heroImage;
