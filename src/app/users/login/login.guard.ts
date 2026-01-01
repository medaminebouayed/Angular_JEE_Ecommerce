// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    // Check if the user is authenticated (e.g., check the presence of a token)
    const isAuthenticated = !!localStorage.getItem('token');

    if (isAuthenticated) {
      return true; 
    } else {
      // Redirect to the login page if not authenticated
      this.router.navigate(['/UserLogin']);
      return false;
    }
  }
}
