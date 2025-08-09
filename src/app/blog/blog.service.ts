import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { BlogPostResponse } from './models/blog-post-response.model';
import { RawBlogPostResponse } from './models/raw-blog-response.model';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private apiUrl = 'http://localhost:8080/api/posts';

  constructor(private http: HttpClient) {}

  // // Correct endpoint for all PUBLISHED blog posts
  // getAllBlogPosts(): Observable<RawBlogPostResponse[]> {
  //   return this.http.get<RawBlogPostResponse[]>(this.apiUrl);
  // }

  // Correct endpoint for a single PUBLISHED blog post by slug
  getBlogPostBySlug(slug: string): Observable<BlogPostResponse> {
    return this.http.get<BlogPostResponse>(`${this.apiUrl}/slug/${slug}`);
  }

  getAllBlogPosts(): Observable<BlogPostResponse[]> {
    return this.http.get<RawBlogPostResponse[]>(this.apiUrl).pipe(
      map((items) =>
        items.map((item) => ({
          ...item,
          publishedAt: toDate(item.publishedAt),
          createdAt: toDate(item.createdAt),
          updatedAt: toDate(item.updatedAt),
        }))
      )
    );
  }

  // Move this outside the class
}

function toDate(value: number[] | null): Date | null {
  if (!Array.isArray(value)) return null;

  const [year, month, day, hour = 0, minute = 0, second = 0, ns = 0] = value;
  return new Date(year, month - 1, day, hour, minute, second, Math.floor(ns / 1_000_000));
}