// src/app/auth/role.guard.ts

import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild, // <-- Import CanActivateChild
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate, CanActivateChild {
  // <-- Implement CanActivateChild
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.authService.user$.pipe(
      take(1),
      map((user) => {
        if (user && user?.roles.includes('ADMIN')) {
          return true;
        }
        return this.router.createUrlTree(['/']);
      })
    );
  }

  // <-- Add this canActivateChild method
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    // Re-use the same logic as canActivate
    return this.canActivate(childRoute, state);
  }
}
