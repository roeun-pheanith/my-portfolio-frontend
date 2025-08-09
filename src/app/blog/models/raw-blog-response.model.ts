import { TagResponse } from './tag-response.model';

export interface RawBlogPostResponse {
  id: number;
  userId: number;
  username: string;
  tags: TagResponse[];
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  thumbnailUrl: string;
  isPublished: boolean;
  publishedAt: number[] | null;
  createdAt: number[] | null;
  updatedAt: number[] | null;
}
