import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { BlogPostResponse } from './models/blog-post-response.model';
import { BlogPostRequest } from './models/blog-post-request.model';
import { RawBlogPostResponse } from '../blog/models/raw-blog-response.model';

@Injectable({
  providedIn: 'root',
})
export class AdminBlogService {
  private apiUrl = 'http://localhost:8080/api/posts';

  constructor(private http: HttpClient) {}

  // GET /api/posts/my-posts
  getMyPosts(): Observable<BlogPostResponse[]> {
    return this.http.get<RawBlogPostResponse[]>(`${this.apiUrl}/my`).pipe(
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

  // GET /api/posts/{postId}
  getPostById(postId: number): Observable<BlogPostResponse> {
    return this.http.get<BlogPostResponse>(`${this.apiUrl}/${postId}`);
  }

  // POST /api/posts
  createPost(post: BlogPostRequest): Observable<BlogPostResponse> {
    return this.http.post<BlogPostResponse>(this.apiUrl, post);
  }

  // PUT /api/posts/{postId}
  updatePost(
    postId: number,
    post: BlogPostRequest
  ): Observable<BlogPostResponse> {
    return this.http.put<BlogPostResponse>(`${this.apiUrl}/${postId}`, post);
  }

  // DELETE /api/posts/{postId}
  deletePost(postId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${postId}`);
  }

}

function toDate(value: number[] | null): Date | null {
  if (!Array.isArray(value)) return null;

  const [year, month, day, hour = 0, minute = 0, second = 0, ns = 0] = value;
  return new Date(year, month - 1, day, hour, minute, second, Math.floor(ns / 1_000_000));
}
