// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    // Check if the user is authenticated (e.g., check the presence of a token)
    const isAuthenticated = !!localStorage.getItem('admin');

    if (isAuthenticated) {
      return true; 
    } else {
      // Redirect to the login page if not authenticated
      this.router.navigate(['/AdminLogin']);
      return false;
    }
  }
}
