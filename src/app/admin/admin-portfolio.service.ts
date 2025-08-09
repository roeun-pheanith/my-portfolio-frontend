import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Page } from './models/page.model';
import { ProjectResponse } from './models/project-response.model';
import { ProjectRequest } from './models/project-request.model';

@Injectable({
  providedIn: 'root',
})
export class AdminPortfolioService {
  private apiUrl = 'http://localhost:8080/api/projects';

  constructor(private http: HttpClient) {}

  getAllProjects(
    page: number = 1,
    size: number = 10
  ): Observable<Page<ProjectResponse>> {
    return this.http.get<Page<ProjectResponse>>(`${this.apiUrl}`);
  }

  getProjectById(id: number): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(`${this.apiUrl}/${id}`);
  }

  createProject(project: ProjectRequest): Observable<ProjectResponse> {
    return this.http.post<ProjectResponse>(this.apiUrl, project);
  }

  updateProject(
    id: number,
    project: ProjectRequest
  ): Observable<ProjectResponse> {
    return this.http.put<ProjectResponse>(`${this.apiUrl}/${id}`, project);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
