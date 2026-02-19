import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import * as AuthActions from '../../../core/store/actions/auth.action';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/store/app.state';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  store = inject(Store<AppState>);
  router = inject(Router);
  authService = inject(AuthService);

    logout(){
    this.store.dispatch(AuthActions.logout());
    this.router.navigateByUrl('/login');
  }
}
