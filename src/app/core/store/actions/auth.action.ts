import { createAction, props } from '@ngrx/store';
import { User } from '../../../models/user.model';

// login start
export const login = createAction(
  '[Auth] Login',
  props<{ email: string; password: string }>()
);

// login success
export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: User }>()
);

// login fail
export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);
export const registerUser = createAction(
  '[Auth] Register User',
  props<{user:any}>()
);

export const registerUserSuccess = createAction(
  '[Auth] Register User Success'
);
// logout
export const logout = createAction('[Auth] Logout');
