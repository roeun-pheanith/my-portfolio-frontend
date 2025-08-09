import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { CommentResponse } from './models/comment-response.model';
import { CommentRequest } from './models/comment-request.model';
import { RawCommentResponse } from './models/raw-comment-response.model';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private apiUrl = 'http://localhost:8080/api/posts';

  constructor(private http: HttpClient) {}

  getCommentsForPost(postId: number): Observable<CommentResponse[]> {
    return this.http
      .get<RawCommentResponse[]>(`${this.apiUrl}/${postId}/comments`)
      .pipe(
        map((comments) =>
          comments.map((comment) => ({
            ...comment,
            createdAt: toDate(comment.createdAt),
          }))
        )
      );
  }

  createComment(
    postId: number,
    request: CommentRequest
  ): Observable<CommentResponse> {
    return this.http
      .post<RawCommentResponse>(`${this.apiUrl}/${postId}/comments`, request)
      .pipe(
        map((comment) => ({ ...comment, createdAt: toDate(comment.createdAt) }))
      );
  }

  deleteComment(postId: number, commentId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${postId}/comments/${commentId}`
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
