import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  loading: boolean = false;
  errorMsg: string = "";

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]]
  });

  login(){

    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;

    const res = this.authService.login(email, password);

    setTimeout(()=>{
      this.loading = false;

      if(res.success){
        alert("Login Success 🔥");

        if(res.success && res.user?.email === 'admin@air.com'){

          this.router.navigateByUrl('/admin');
        }else{
          this.router.navigateByUrl('/dashboard');
        }

      }else{
        this.errorMsg = "Invalid credentials";
      }

    },700);
  }
}
