export interface RawProjectResponse {
  id: number;
  userId: number;
  username: string;
  title: string;
  description: string;
  projectUrl: string;
  githubUrl: string;

  // For dates that only have Y,M,D:
  startDate: [number, number, number] | null;
  endDate: [number, number, number] | null;

  // For dates that include time components Y,M,D,H,m,s,ms:
  createdAt: [number, number, number, number, number, number, number] | null;
  updatedAt: [number, number, number, number, number, number, number] | null;

  isFeatured: boolean;
}
