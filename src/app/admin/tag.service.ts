import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TagRequest } from './models/tag-request.model';
import { TagResponse } from './models/tag-response.model';

@Injectable({
  providedIn: 'root',
})
export class TagService {
  private apiUrl = 'http://localhost:8080/api/tags';
  private blogPostApiUrl = 'http://localhost:8080/api/posts';

  constructor(private http: HttpClient) {}

  getAllTags(): Observable<TagResponse[]> {
    return this.http.get<TagResponse[]>(this.apiUrl);
  }

  createTag(request: TagRequest): Observable<TagResponse> {
    return this.http.post<TagResponse>(this.apiUrl, request);
  }

  deleteTag(tagId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${tagId}`);
  }

  addTagToPost(postId: number, tagId: number): Observable<void> {
    return this.http.post<void>(
      `${this.blogPostApiUrl}/${postId}/tags/${tagId}`,
      null
    );
  }

  removeTagFromPost(postId: number, tagId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.blogPostApiUrl}/${postId}/tags/${tagId}`
    );
  }
}
