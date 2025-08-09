import { ExperienceType } from './experience-type.enum';

export interface ExperienceResponse {
  id: number;
  userId: number;
  username: string;
  company: string;
  title: string;
  location: string;
  startDate: string; // Use string for LocalDate/Date
  endDate?: string; // Optional field
  isCurrent: boolean;
  description: string;
  type: ExperienceType;
  createdAt: string; // Use string for LocalDateTime/Date
  updatedAt: string; // Use string for LocalDateTime/Date
}
