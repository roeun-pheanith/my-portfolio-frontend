import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SkillResponse } from '../admin/models/skill-response.model';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
  private apiUrl = 'http://localhost:8080/api/skills';

  constructor(private http: HttpClient) {}

  getAllSkillsForUser(): Observable<SkillResponse[]> {
    return this.http.get<SkillResponse[]>(`${this.apiUrl}/my`);
  }
}
