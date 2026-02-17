import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { USERS } from '../../../mock/mock-data';   
import { CommonModule } from '@angular/common';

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

    // 🔥 check if email already exists
    const exists = USERS.find(u => u.email === formValue.email);

    setTimeout(()=>{

      if(exists){
        this.loading=false;
        this.msg="User already exists with this email";
        return;
      }

      // create new user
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

      USERS.push(newUser);

      this.loading=false;
      alert("Account created 🔥 Please login");
      this.router.navigateByUrl('/login');

    },700); // fake delay
  }
}
