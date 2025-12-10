import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { 
  Court, Coach, Equipment, PricingRule,
  courts as initialCourts, 
  coaches as initialCoaches, 
  equipment as initialEquipment, 
  pricingRules as initialPricingRules 
} from "./mockData";

interface DataContextType {
  courts: Court[];
  coaches: Coach[];
  equipment: Equipment[];
  pricingRules: PricingRule[];
  addCourt: (court: Court) => void;
  updateCourt: (court: Court) => void;
  deleteCourt: (id: string) => void;
  addCoach: (coach: Coach) => void;
  updateCoach: (coach: Coach) => void;
  deleteCoach: (id: string) => void;
  addEquipment: (item: Equipment) => void;
  updateEquipment: (item: Equipment) => void;
  deleteEquipment: (id: string) => void;
  addPricingRule: (rule: PricingRule) => void;
  updatePricingRule: (rule: PricingRule) => void;
  deletePricingRule: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  // Initialize state from localStorage or mockData
  const [courts, setCourts] = useState<Court[]>(() => {
    const saved = localStorage.getItem("courts");
    return saved ? JSON.parse(saved) : initialCourts;
  });

  const [coaches, setCoaches] = useState<Coach[]>(() => {
    const saved = localStorage.getItem("coaches");
    return saved ? JSON.parse(saved) : initialCoaches;
  });

  const [equipment, setEquipment] = useState<Equipment[]>(() => {
    const saved = localStorage.getItem("equipment");
    return saved ? JSON.parse(saved) : initialEquipment;
  });

  const [pricingRules, setPricingRules] = useState<PricingRule[]>(() => {
    const saved = localStorage.getItem("pricingRules");
    return saved ? JSON.parse(saved) : initialPricingRules;
  });

  // Persistence effects
  useEffect(() => localStorage.setItem("courts", JSON.stringify(courts)), [courts]);
  useEffect(() => localStorage.setItem("coaches", JSON.stringify(coaches)), [coaches]);
  useEffect(() => localStorage.setItem("equipment", JSON.stringify(equipment)), [equipment]);
  useEffect(() => localStorage.setItem("pricingRules", JSON.stringify(pricingRules)), [pricingRules]);

  // Actions
  const addCourt = (court: Court) => setCourts([...courts, court]);
  const updateCourt = (updated: Court) => setCourts(courts.map(c => c.id === updated.id ? updated : c));
  const deleteCourt = (id: string) => setCourts(courts.filter(c => c.id !== id));

  const addCoach = (coach: Coach) => setCoaches([...coaches, coach]);
  const updateCoach = (updated: Coach) => setCoaches(coaches.map(c => c.id === updated.id ? updated : c));
  const deleteCoach = (id: string) => setCoaches(coaches.filter(c => c.id !== id));

  const addEquipment = (item: Equipment) => setEquipment([...equipment, item]);
  const updateEquipment = (updated: Equipment) => setEquipment(equipment.map(e => e.id === updated.id ? updated : e));
  const deleteEquipment = (id: string) => setEquipment(equipment.filter(e => e.id !== id));

  const addPricingRule = (rule: PricingRule) => setPricingRules([...pricingRules, rule]);
  const updatePricingRule = (updated: PricingRule) => setPricingRules(pricingRules.map(r => r.id === updated.id ? updated : r));
  const deletePricingRule = (id: string) => setPricingRules(pricingRules.filter(r => r.id !== id));

  return (
    <DataContext.Provider value={{
      courts, coaches, equipment, pricingRules,
      addCourt, updateCourt, deleteCourt,
      addCoach, updateCoach, deleteCoach,
      addEquipment, updateEquipment, deleteEquipment,
      addPricingRule, updatePricingRule, deletePricingRule
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
