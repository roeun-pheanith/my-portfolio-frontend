export interface ProjectResponse {
  id: number;
  userId: number;
  username: string;
  title: string;
  description: string;
  projectUrl: string;
  githubUrl: string;
  startDate: Date | null; // Use string for dates from the API
  endDate: Date | null; // Use string for dates from the API
  isFeatured: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
}