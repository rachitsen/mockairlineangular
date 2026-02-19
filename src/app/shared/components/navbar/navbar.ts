import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/store/app.state';
import * as AuthActions from '../../../core/store/actions/auth.action';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  store = inject(Store<AppState>);
  router = inject(Router);

  // ✅ user from store (not localStorage)
  user = toSignal(
    this.store.select(state => state.auth.currentUser),
    { initialValue: null }
  );

  logout(){
    this.store.dispatch(AuthActions.logout());
    this.router.navigateByUrl('/login');
  }
}
