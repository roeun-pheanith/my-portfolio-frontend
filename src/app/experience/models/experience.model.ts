export interface ExperienceResponse {
  id: number;
  userId: number;
  username: string;

  company: string;
  title: string;
  location: string;
  startDate: string; // ISO string from backend
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  type: string;

  createdAt: string;
  updatedAt: string;
}

export interface ExperienceRequest {
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  description: string;
  type: string;
}
