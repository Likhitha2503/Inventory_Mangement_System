import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../shared/material/material.module';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../User.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MaterialModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = ''
  constructor(private fb: FormBuilder, private router: Router,private userService:UserService) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
    });

    console.log(localStorage.getItem('users'))
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const loginData = this.loginForm.value;
      const success = this.userService.login(loginData.userName, loginData.password);
      
      console.log(success)
      if (success) {
        localStorage.setItem('loggedInUser','true')
        this.router.navigate(['/productList']); 
      } else {
        this.errorMessage = 'Invalid username or password';
      }
      

    }
  }
}
