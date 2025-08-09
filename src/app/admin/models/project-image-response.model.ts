export interface ProjectImageResponse {
  id: number;
  projectId: number;
  fileName: string;
  imageUrl: string;
  fileSize: number;
  fileType: string;
  caption: string;
  orderIndex: number;
  isFeaturedImage: boolean;
  createdAt: string;
  updatedAt: string;
}
