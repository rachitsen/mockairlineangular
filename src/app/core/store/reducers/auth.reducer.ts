import { createReducer, on } from '@ngrx/store';
import * as AuthActions from '../actions/auth.action';
import { AuthState } from '../app.state';

export const initialAuthState: AuthState = {
  currentUser: null,
  loading: false,
  error: null
};

export const authReducer = createReducer(

  initialAuthState,

  // login start
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  // login success
  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    currentUser: user,
    loading: false,
    error: null
  })),

  // login fail
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // logout
  on(AuthActions.logout, (state) => ({
    ...state,
    currentUser: null
  }))
);

on(AuthActions.logout, () => ({
  currentUser: null,
  loading:false,
  error:null
}))
