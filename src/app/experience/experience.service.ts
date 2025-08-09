import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ExperienceRequest,
  ExperienceResponse,
} from './models/experience.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  private apiUrl = 'http://localhost:8080/api/experiences';

  constructor(private http: HttpClient) {}

  getExperiencesByUserId(): Observable<ExperienceResponse[]> {
    return this.http.get<ExperienceResponse[]>(`${this.apiUrl}/my`);
  }
}