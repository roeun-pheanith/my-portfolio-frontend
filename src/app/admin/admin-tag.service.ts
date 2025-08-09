import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TagResponse } from '../blog/models/tag-response.model';
import { TagRequest } from './models/tag-request.model';

@Injectable({
  providedIn: 'root',
})
export class AdminTagService {
  private apiUrl = 'http://localhost:8080/api/tags'; // Replace with your actual API URL

  constructor(private http: HttpClient) {}

  /**
   * Retrieves all tags from the backend.
   * This is a public endpoint as per your controller.
   * @returns An Observable of a list of TagResponse objects.
   */
  getAllTags(): Observable<TagResponse[]> {
    return this.http.get<TagResponse[]>(this.apiUrl);
  }

  /**
   * Creates a new tag.
   * This is an admin-only endpoint.
   * @param tag The TagRequest object to be created.
   * @returns An Observable of the created TagResponse.
   */
  createTag(tag: TagRequest): Observable<TagResponse> {
    return this.http.post<TagResponse>(this.apiUrl, tag);
  }

  /**
   * Deletes a tag by its ID.
   * This is an admin-only endpoint.
   * @param tagId The ID of the tag to be deleted.
   * @returns An Observable of a void response.
   */
  deleteTag(tagId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${tagId}`);
  }
}
