import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AuthActions from '../actions/auth.action';
import { AuthService } from '../../services/auth.service';
import { of } from 'rxjs';
import { switchMap, map } from 'rxjs';

@Injectable()
export class AuthEffects {

  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),

      switchMap((action) => {
        const result = this.authService.login(action.email, action.password);

        if(result.success){
         return of(AuthActions.loginSuccess({ user: result.user! }));
        }else{
          return of(AuthActions.loginFailure({ error: 'Invalid email or password' }));
        }
      })
    )
  );
   
  register$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AuthActions.registerUser),

    map((action:any)=>{

      let users = JSON.parse(localStorage.getItem('users') || '[]');

      // check existing
      const exists = users.find((u:any)=>u.email === action.user.email);

      if(exists){
        alert("User already exists with this email");
        return {type:'NO_ACTION'};
      }

      users.push(action.user);
      localStorage.setItem('users', JSON.stringify(users));

      alert("Account created 🔥 Please login");

      return AuthActions.registerUserSuccess();
    })
  )
);

}
