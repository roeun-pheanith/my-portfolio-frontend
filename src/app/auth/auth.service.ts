import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

import { LoginRequest } from './models/login-request.model';
import { RegisterRequest } from './models/register-request.model';
import { ForgotPasswordRequest } from './models/forgot-password-request.model';
import { ResetPasswordRequest } from './models/reset-password-request.model';
import { UserResponse } from './models/user-response.model';

const TOKEN_KEY = 'authToken';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private userSubject: BehaviorSubject<UserResponse | null>;
  public user$: Observable<UserResponse | null>;

  constructor(private http: HttpClient) {
    this.userSubject = new BehaviorSubject<UserResponse | null>(
      this.getUserFromJwt()
    );
    this.user$ = this.userSubject.asObservable();
  }

  // Changed this to observe the full response
  register(request: RegisterRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/signup`, request, {
      observe: 'response',
    });
  }

  // Changed this to observe the full response
  login(request: LoginRequest): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      observe: 'response' as 'response',
    };

    return this.http.post(`${this.apiUrl}/signin`, request, httpOptions).pipe(
      map((response: HttpResponse<any>) => {
        const authHeader = response.headers.get('Authorization');
        if (authHeader) {
          const token = authHeader.split(' ')[1];
          localStorage.setItem(TOKEN_KEY, token); // Correct key here

          // Update the user subject with the new user data
          this.userSubject.next(this.getUserFromJwt());

          return token;
        }
        console.error('Authorization header missing in the response.');
        return null;
      })
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.userSubject.next(null);
  }

  isLoggedIn(): boolean {
    const token = this.getJwt();
    return !!token;
  }

  getJwt(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUserFromJwt(): UserResponse | null {
    const token = this.getJwt();
    if (token) {
      try {
        const decodedToken: any = jwtDecode(token);
        console.log(decodedToken);
        const roles = decodedToken.Authorities 
        ? decodedToken.Authorities.map((role: string) => role.replace('ROLE_', ''))
        : [];
        console.log(roles, decodedToken.sub);

        return {
          id: decodedToken.userId,
          username: decodedToken.sub,
          roles: roles,
        };
      } catch (error) {
        console.error('Error decoding JWT:', error);
        return null;
      }
    }
    return null;
  }

  isAdmin(): boolean {
    const user = this.userSubject.value;
    return user ? user.roles.includes('ADMIN') : false;
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, request);
  }

  verifyEmail(token: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/verify-email?token=${token}`);
  }
}
