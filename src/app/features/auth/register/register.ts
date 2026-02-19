import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../core/store/actions/auth.action';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  fb = inject(FormBuilder);
  router = inject(Router);
  store = inject(Store);

  loading=false;
  msg="";

  form = this.fb.group({
    name:['', Validators.required],
    mobileNo:['', Validators.required],
    email:['',[Validators.required, Validators.email]],
    city:['', Validators.required],
    address:['', Validators.required],
    password:['',[Validators.required, Validators.minLength(3)]]
  });

  register(){

    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    this.loading=true;

    const formValue:any = this.form.value;

    const newUser = {
      userId: Math.floor(Math.random()*10000),
      name: formValue.name,
      email: formValue.email,
      password: formValue.password,
      role: "Customer",
      mobileNo: formValue.mobileNo,
      city: formValue.city,
      address: formValue.address
    };

    // 🔥 dispatch store
    this.store.dispatch(AuthActions.registerUser({user:newUser}));

    this.loading=false;

    setTimeout(()=>{
      this.router.navigateByUrl('/login');
    },800);
  }
}
