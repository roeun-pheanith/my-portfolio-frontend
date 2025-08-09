import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExperienceRequest } from './models/experience-request.model';
import { ExperienceResponse } from './models/experience-response.model';

@Injectable({
  providedIn: 'root',
})
export class AdminExperienceService {
  private apiUrl = 'http://localhost:8080/api/experiences';

  constructor(private http: HttpClient) {}

  getExperiences(): Observable<ExperienceResponse[]> {
    return this.http.get<ExperienceResponse[]>(`${this.apiUrl}/my`);
  }

  getExperienceById(experienceId: number): Observable<ExperienceResponse> {
    return this.http.get<ExperienceResponse>(`${this.apiUrl}/${experienceId}`);
  }

  createExperience(request: ExperienceRequest): Observable<ExperienceResponse> {
    return this.http.post<ExperienceResponse>(`${this.apiUrl}`, request);
  }

  updateExperience(
    experienceId: number,
    request: ExperienceRequest
  ): Observable<ExperienceResponse> {
    return this.http.put<ExperienceResponse>(
      `${this.apiUrl}/${experienceId}`,
      request
    );
  }

  deleteExperience(experienceId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${experienceId}`);
  }
}
