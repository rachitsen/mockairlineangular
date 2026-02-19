import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';

import * as AuthActions from '../../../core/store/actions/auth.action';
import { AppState } from '../../../core/store/app.state';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  fb = inject(FormBuilder);
  router = inject(Router);
  store = inject(Store<AppState>);

  loading: boolean = false;
  errorMsg: string = "";

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]]
  });

  constructor(){
    // listen store changes
    this.store.select(state => state.auth).subscribe(res => {

      this.loading = res.loading;

      if(res.currentUser){
        alert("Login Success 🔥");

        if(res.currentUser.email === 'admin@air.com'){
          this.router.navigateByUrl('/admin');
        }else{
          this.router.navigateByUrl('/dashboard');
        }
      }

      if(res.error){
        this.errorMsg = res.error;
      }

    });
  }

  login(){

    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;

    this.loading = true;

    // dispatch action instead of service call
    this.store.dispatch(AuthActions.login({email, password}));
  }
}
