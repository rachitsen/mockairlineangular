import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { localStorageSync } from 'ngrx-store-localstorage';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authReducer } from './core/store/reducers/auth.reducer';
import { AuthEffects } from './core/store/effects/auth.effects';
import { flightReducer } from './core/store/reducers/flight.reducer';
import { FlightEffects } from './core/store/effects/flight.effect';
import { bookingReducer } from './core/store/reducers/booking.reducer';
import { BookingEffects } from './core/store/effects/booking.effect';
import { AirportEffects } from './core/store/effects/airport.effect';
import { airportReducer } from './core/store/reducers/airport.reducer';
import * as AuthActions from './core/store/actions/auth.action';
import { ActionReducer } from '@ngrx/store';

export function storageSyncReducer(reducer:any){
  return localStorageSync({
    keys: ['auth','flight','booking','airport'],
    rehydrate:true
  })(reducer);
}



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),

    // ✅ ONLY ONE STORE
    provideStore({
      auth: authReducer,
      flight: flightReducer,
      booking: bookingReducer,
      airport: airportReducer
    },
  {
    metaReducers: [clearStateOnLogout, storageSyncReducer]
  }),

    // ✅ EFFECTS
    provideEffects([
      AuthEffects,
      FlightEffects,
      BookingEffects,
      AirportEffects,
    ]),

    // devtools
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode()
    })
  ]
};

export function clearStateOnLogout(reducer: ActionReducer<any>) {
  return function(state:any, action:any) {

    // 🔥 if logout action
    if(action.type === AuthActions.logout.type){
      state = undefined;        // clears store
      localStorage.clear();     // clears localStorage
    }

    return reducer(state, action);
  };
}