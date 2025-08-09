import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjectResponse } from '../admin/models/project-response.model';
import { Page } from '../admin/models/page.model';
import { RawProjectResponse } from './models/raw-project-response.model';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private apiUrl = 'http://localhost:8080/api'; // Your backend API base URL

  constructor(private http: HttpClient) {}

  getProjects(
    page: number = 0,
    size: number = 6
  ): Observable<Page<ProjectResponse>> {
    return this.http.get<Page<ProjectResponse>>(
      `${this.apiUrl}/projects?page=${page}&size=${size}`
    );
  }

  // New method to get a single public project by ID
  getProjectById(id: number): Observable<RawProjectResponse> {
    return this.http.get<RawProjectResponse>(`${this.apiUrl}/projects/${id}`);
  }
}
