import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from './login';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private apiUrl = 'http://localhost:8081/Store/webapi/users/';  // Replace with your actual database URL

  constructor(private http: HttpClient , private router : Router) { }

  // Function to check if a user exists
  getUserByEmail(email: string): Observable<Login> {
    const url = `${this.apiUrl}email/${email}`;  // Adjust the endpoint according to your database structure
    return this.http.get<Login>(url);
  } 
  addNewUser(user :Login) :  Observable<Login>{
    const url = `${this.apiUrl}add`;
    return this.http.post<Login>(url ,user);
  }

  logoutUser(): void {  
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/UserLogin']);
  }
}
