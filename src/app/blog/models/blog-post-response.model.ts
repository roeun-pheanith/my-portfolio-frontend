import { TagResponse } from './tag-response.model';

export interface BlogPostResponse {
  id: number;
  userId: number;
  username: string;
  tags: TagResponse[]; // Now an array of TagResponse
  title: string;
  slug: string; // <-- New property
  content: string;
  excerpt: string;
  thumbnailUrl: string;
  isPublished: boolean;
  publishedAt: Date | null; // changed from string
  createdAt: Date | null; // changed from string
  updatedAt: Date | null;
}
