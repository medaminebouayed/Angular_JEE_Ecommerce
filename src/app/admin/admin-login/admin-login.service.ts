import { Injectable } from '@angular/core';
import { Admin } from './admin';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminLoginService {
  
  private apiUrl = 'http://localhost:8081/Store/webapi/admins/';  // Replace with your actual database URL

  constructor(private http: HttpClient , private router : Router) { }

  // Function to check if a user exists
  getAdminByEmail(email: string): Observable<Admin> {
    const url = `${this.apiUrl}email/${email}`;  // Adjust the endpoint according to your database structure
    return this.http.get<Admin>(url);
  } 
  addNewAdmin(admin :Admin) :  Observable<Admin>{
    const url = `${this.apiUrl}add`;
    return this.http.post<Admin>(url ,admin);
  }

  logoutUser(): void {  
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    this.router.navigate(['/AdminLogin']);
  }
}
