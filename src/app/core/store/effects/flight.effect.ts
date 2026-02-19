import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as FlightActions from '../actions/flight.actions';
import { FlightService } from '../../services/flight.service';
import { switchMap, map } from 'rxjs';

@Injectable()
export class FlightEffects {

  private actions$ = inject(Actions);
  private flightService = inject(FlightService);

  // load all flights
  loadFlights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FlightActions.loadFlights),

      switchMap(() =>
        this.flightService.getAllFlights().pipe(
          map((res:any) =>
            FlightActions.loadFlightsSuccess({ flights: res.result })
          )
        )
      )
    )
  );

  // search flights
  searchFlights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FlightActions.searchFlights),

      switchMap((action) =>
        this.flightService.searchFlights(action.from, action.to, action.date).pipe(
          map((res:any) =>
            FlightActions.searchFlightsSuccess({ flights: res.result })
          )
        )
      )
    )
  );

  // add flight
  addFlight$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FlightActions.addFlight),

      switchMap((action) =>
        this.flightService.addFlight(action.flight).pipe(
          map(() => FlightActions.loadFlights()) // reload list
        )
      )
    )
  );

  // delete flight
  deleteFlight$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FlightActions.deleteFlight),

      switchMap((action) =>
        this.flightService.deleteFlight(action.id).pipe(
          map(() => FlightActions.loadFlights()) // reload list
        )
      )
    )
  );
  

  loadVendors$ = createEffect(() =>
  this.actions$.pipe(
    ofType(FlightActions.loadVendors),
    switchMap(() =>
      this.flightService.getVendors().pipe(
        map((res:any)=>
          FlightActions.loadVendorsSuccess({vendors: res.result})
        )
      )
    )
  )
);

}
