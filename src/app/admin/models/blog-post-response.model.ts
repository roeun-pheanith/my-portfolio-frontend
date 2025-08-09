import { TagResponse } from './tag-response.model';

export interface BlogPostResponse {
  id: number;
  userId: number;
  username: string;
  tags: TagResponse[]; // Set is represented as an array in TypeScript
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  thumbnailUrl: string;
  isPublished: boolean;
  publishedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
