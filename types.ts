
export type Language = 'en' | 'fr' | 'ar';

export interface JobData {
  title: string;
  category: string;
}

export interface HazardControl {
  hazard: string;
  riskLevel: 'L' | 'M' | 'H' | 'C';
  control: string;
}

export interface EmergencyDetails {
  number: string;
  musterPoint: string;
  firstAider: string;
  fireExtinguisher: string;
}

export interface FormData {
  fullName: string;
  employeeId: string;
  date: string;
  site: string;
  project: string;
  category: string;
  jobTitle: string;
  permitNumber: string;
  supervisor: string;
  selectedPPE: string[];
  steps: { description: string; hazard: string; control: string; risk: string; completed: boolean }[];
  emergency: EmergencyDetails;
  workParty: string[];
}

export const SITES = [
  "Jorf Lasfar - JFC1 (DAP)", "Jorf Lasfar - JFC2 (MAP)", "Jorf Lasfar - JFC3 (TSP)", 
  "Jorf Lasfar - JFC4 (Acid)", "Jorf Lasfar - JFC5 (Fertilizer)", "Jorf Lasfar - Port", 
  "Jorf Lasfar - OSBL", "Benguerir - Mine", "Benguerir - Plant", "Khouribga - Mine",
  "Youssoufia - Mine", "Safi - OCP Complex", "Laayoune - Phosboucraa",
  "Casablanca - Head Office", "Rabat - Office", "Ma'aden Phosphate 3 (KSA)",
  "OCP Africa - Ethiopia", "OCP Africa - Nigeria", "OCP Africa - Senegal"
];

export const PROJECTS = [
  "General Maintenance", "Turnaround / Shutdown", "Capital Project Expansion",
  "Daily Operations", "Civil Infrastructure", "Emergency Repair", "Site Services"
];

export const JOB_CATEGORIES = [
  "Maintenance", "Construction", "Mining", "Chemical", "Crane/Lifting", 
  "Hot Work", "Height Work", "Excavation", "Electrical", "Emergency"
];
