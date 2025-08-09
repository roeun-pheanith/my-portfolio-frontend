import { ExperienceType } from "./experience-type.enum";


export interface ExperienceRequest {
  company: string;
  title: string;
  location: string;
  startDate: string; // Use string for LocalDate/Date
  endDate?: string; // Optional field
  isCurrent: boolean;
  description: string;
  type: ExperienceType;
}