import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TagResponse } from './models/tag-response.model';

@Injectable({
  providedIn: 'root',
})
export class TagService {
  private apiUrl = 'http://localhost:8080/api/tags';

  constructor(private http: HttpClient) {}

  getAllTags(): Observable<TagResponse[]> {
    return this.http.get<TagResponse[]>(`${this.apiUrl}`);
  }
}
