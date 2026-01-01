import { Component,ViewEncapsulation,OnInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule} from '@angular/forms';
import { LoginService } from './login.service';
import { Router } from '@angular/router';
import { AuthGuard } from './login.guard';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Login } from './login';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcryptjs';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule], 
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] ,
  encapsulation: ViewEncapsulation.Emulated ,
  providers : [LoginService ,AuthGuard]
})
export class LoginComponent implements OnInit{
  loginForm: FormGroup;
  registerForm: FormGroup;
  wrapper: HTMLElement | null = null;
  
  constructor(private authService: LoginService, private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]], 
      password: ['', Validators.required] ,
      rememberMe: false 
    });
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      agreeToTerms: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    this.wrapper = document.querySelector('.wrapper');
  }

  openRegisterPopup() {
    if (this.wrapper) {
      this.wrapper.classList.add('active');
    }
  }

  openLoginPopup() {
    if (this.wrapper) {
      this.wrapper.classList.remove('active');
    }
  }

  openPopup() {
    if (this.wrapper) {
      this.wrapper.classList.add('active-popup');
      console.log("item selected")
    }
  }

  closePopup() {
    if (this.wrapper) {
      this.wrapper.classList.remove('active-popup');
    }
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;

      this.authService.getUserByEmail(email).subscribe(
        (response) => {
          // Compare the hashed password using bcrypt
          const isPasswordValid = bcrypt.compareSync(password, response.password);

          if (isPasswordValid) {
            // Save the token in local storage or a more secure storage mechanism
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response));
            // Redirect the user to the home page
            this.router.navigate(['/Home']);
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

  onSubmitRegister() {
    if (this.registerForm.valid) {
      const name = this.registerForm.value.username;
      const email = this.registerForm.value.email;
      const password = this.registerForm.value.password;

      this.authService.getUserByEmail(email).subscribe(
        (response) => {
          if (response != null) {
            console.log('User already exists');
          } else {
            // Generate a unique token (you can use a library like uuid or create your own logic)
            const uniqueToken = uuidv4();

            // Hash the password using bcrypt
            const hashedPassword = bcrypt.hashSync(password, 10); // Use a salt factor

            // Create a new user object with the hashed password
            const newUser = {
              name: name,
              email: email,
              password: hashedPassword,
              token: uniqueToken, // Add the unique token to the user object
            } as Login;

            // Call the AuthService method to add the new user
            this.authService.addNewUser(newUser).subscribe(
              (addedUser) => {
                localStorage.setItem('token', uniqueToken);
                this.authService.getUserByEmail(addedUser.email).subscribe(
                  (userData) => {
                    console.log('User added successfully:', userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                  } ,
                  (error)=> {
                    console.log("error fetching user data after creation");
                  }
                )
                //localStorage.setItem('user', JSON.stringify(addedUser));

                // Redirect the user to the home page
                this.router.navigate(['/Home']);
              },
              (error) => {
                console.error('Failed to add new user:', error);
                // Handle registration failure, show error message, etc.
              }
            );
          }
        },
        (error) => {
          console.error('Authentication error:', error);
        }
      );
    }
  }  
}