import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SkillRequest } from './models/skill-request.model';
import { SkillPatchRequest } from './models/skill-patch-request.model';
import { SkillResponse } from './models/skill-response.model';

@Injectable({
  providedIn: 'root',
})
export class AdminSkillService {
  private apiUrl = 'http://localhost:8080/api/skills';

  constructor(private http: HttpClient) {}

  getSkills(): Observable<SkillResponse[]> {
    // This endpoint should be for the current authenticated user's skills
    // Assuming your backend has an endpoint for this, e.g., /api/skills/my
    return this.http.get<SkillResponse[]>(`${this.apiUrl}/my`);
  }

  getSkillById(skillId: number): Observable<SkillResponse> {
    return this.http.get<SkillResponse>(`${this.apiUrl}/${skillId}`);
  }

  createSkill(request: SkillRequest): Observable<SkillResponse> {
    return this.http.post<SkillResponse>(`${this.apiUrl}`, request);
  }

  updateSkill(
    skillId: number,
    request: SkillRequest
  ): Observable<SkillResponse> {
    return this.http.put<SkillResponse>(`${this.apiUrl}/${skillId}`, request);
  }

  patchSkill(
    skillId: number,
    request: SkillPatchRequest
  ): Observable<SkillResponse> {
    return this.http.patch<SkillResponse>(`${this.apiUrl}/${skillId}`, request);
  }

  deleteSkill(skillId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${skillId}`);
  }
}
