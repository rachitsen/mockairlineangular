import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../store/app.state';
import { map, take } from 'rxjs/operators';

export const adminGuard: CanActivateFn = () => {

  const store = inject(Store<AppState>);
  const router = inject(Router);

  return store.select(state => state.auth.currentUser).pipe(
    take(1),
    map(user => {

      if(!user){
        router.navigateByUrl('/login');
        return false;
      }

      if(user.email !== 'admin@air.com'){
        alert("Access denied. Admin only.");
        router.navigateByUrl('/dashboard');
        return false;
      }

      return true;
    })
  );
};
