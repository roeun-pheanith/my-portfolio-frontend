import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { PortfolioItem } from '../portfolio/models/portfolio-item.model';
import { BlogPostResponse } from '../blog/models/blog-post-response.model';
import { UserResponse } from './models/user-response.model';
import { UserRoleUpdateRequest } from './models/user-role-update-request.model';
import { BlogPostRequest } from './models/blog-post-request.model';
import { ProjectResponse } from './models/project-response.model';
import { ProjectRequest } from './models/project-request.model';
import { ProjectImageResponse } from './models/project-image-response.model';
import { ExperienceRequest } from './models/experience-request.model';
import { ExperienceResponse } from './models/experience-response.model';
import { Page } from './models/page.model';
import { RawUserResponse } from './models/raw-user-response.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Page<ProjectResponse>> {
    return this.http.get<Page<ProjectResponse>>(`${this.apiUrl}/projects/my`);
  }

  createProject(item: ProjectRequest): Observable<ProjectResponse> {
    return this.http.post<ProjectResponse>(`${this.apiUrl}/projects`, item);
  }

  updateProject(id: number, item: ProjectRequest): Observable<ProjectResponse> {
    return this.http.put<ProjectResponse>(
      `${this.apiUrl}/projects/${id}`,
      item
    );
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/projects/${id}`);
  }

  getProjectById(id: number): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(`${this.apiUrl}/projects/${id}`);
  }

  getPosts(): Observable<BlogPostResponse[]> {
    // This endpoint should be a secure, authenticated one
    return this.http.get<BlogPostResponse[]>(`${this.apiUrl}/posts/my`);
  }

  getPostById(id: number): Observable<BlogPostResponse> {
    return this.http.get<BlogPostResponse>(`${this.apiUrl}/posts/${id}`);
  }

  createBlogPost(post: BlogPostRequest): Observable<BlogPostResponse> {
    return this.http.post<BlogPostResponse>(`${this.apiUrl}/posts`, post);
  }

  updateBlogPost(
    id: number,
    post: BlogPostRequest
  ): Observable<BlogPostResponse> {
    return this.http.put<BlogPostResponse>(`${this.apiUrl}/posts/${id}`, post);
  }

  deleteBlogPost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/posts/${id}`);
  }

  // --- New Image Management Methods ---
  getProjectImages(projectId: number): Observable<ProjectImageResponse[]> {
    return this.http.get<ProjectImageResponse[]>(
      `${this.apiUrl}/projects/${projectId}/images`
    );
  }

  uploadImage(
    projectId: number,
    file: File,
    caption?: string
  ): Observable<ProjectImageResponse> {
    const formData = new FormData();
    formData.append('file', file);
    if (caption) {
      formData.append('caption', caption);
    }
    // You can add other parameters like orderIndex and isFeatured as needed

    return this.http.post<ProjectImageResponse>(
      `${this.apiUrl}/projects/${projectId}/images`,
      formData
    );
  }

  deleteImage(projectId: number, imageId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/projects/${projectId}/images/${imageId}`
    );
  }
  // --- New Experience Management Methods ---
  getExperiences(): Observable<ExperienceResponse[]> {
    return this.http.get<ExperienceResponse[]>(`${this.apiUrl}/experiences/my`);
  }

  getExperienceById(experienceId: number): Observable<ExperienceResponse> {
    return this.http.get<ExperienceResponse>(
      `${this.apiUrl}/experiences/${experienceId}`
    );
  }

  createExperience(request: ExperienceRequest): Observable<ExperienceResponse> {
    return this.http.post<ExperienceResponse>(
      `${this.apiUrl}/experiences`,
      request
    );
  }

  updateExperience(
    experienceId: number,
    request: ExperienceRequest
  ): Observable<ExperienceResponse> {
    return this.http.put<ExperienceResponse>(
      `${this.apiUrl}/experiences/${experienceId}`,
      request
    );
  }

  deleteExperience(experienceId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/experiences/${experienceId}`);
  }

  // auth section
  getAllUsers(): Observable<UserResponse[]> {
    return this.http.get<RawUserResponse[]>(`${this.apiUrl}/admin/users`).pipe(
      map((userResponse) =>
        userResponse.map((user) => ({
          ...user,
          createdAt: toDate(user.createdAt),
          updatedAt: toDate(user.updatedAt),
        }))
      )
    );
  }

  updateUserRole(
    userId: number,
    request: UserRoleUpdateRequest
  ): Observable<UserResponse> {
    return this.http.put<UserResponse>(
      `${this.apiUrl}/users/${userId}/admin/role`,
      request
    );
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/users/${userId}`);
  }

  enableUser(userId: number): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/admin/users/${userId}/enable`,
      {}
    );
  }

  disableUser(userId: number): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/admin/users/${userId}/disable`,
      {}
    );
  }
}

function toDate(value: number[] | null | undefined): Date | null {
  if (!Array.isArray(value) || value.length < 3) return null;

  const [year, month, day, hour = 0, minute = 0, second = 0, ns = 0] = value;
  const date = new Date(
    year,
    month - 1,
    day,
    hour,
    minute,
    second,
    Math.floor(ns / 1_000_000)
  );

  return isNaN(date.getTime()) ? null : date;
}
