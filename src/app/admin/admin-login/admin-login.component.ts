import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthGuard } from '../../users/login/login.guard';
import { AdminLoginService } from './admin-login.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './admin-login.component.html', 
  styleUrl: './admin-login.component.css',
  providers : [AuthGuard,AdminLoginService]
})
export class AdminLoginComponent { 

  AdminForm: FormGroup;
  constructor(private fb: FormBuilder,private adminService :AdminLoginService, private router: Router) {
    this.AdminForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]], 
      password: ['', Validators.required] ,
      rememberMe: false 
    });
  }

  hidePassword = true;

  onSubmit() {
    if (this.AdminForm.valid) {
      const email = this.AdminForm.value.email;
      const password = this.AdminForm.value.password;

      this.adminService.getAdminByEmail(email).subscribe(
        (response) => {
          if (password === response.password) {
            // Save the token in local storage or a more secure storage mechanism
            localStorage.setItem('token', response.token);
            localStorage.setItem('admin', JSON.stringify(response));
            // Redirect the user to the home page
            this.router.navigate(['/Dashboard']);
          } else {
            console.error('Invalid credentials');
          }
        },
        (error) => {
          console.error('Authentication error:', error);
        }
      );
    }
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

}