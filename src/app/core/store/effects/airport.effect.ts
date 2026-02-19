import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AirportActions from '../actions/airport.actions';
import { FlightService } from '../../services/flight.service';
import { switchMap, map } from 'rxjs';

@Injectable()
export class AirportEffects {

  private actions$ = inject(Actions);
  private flightService = inject(FlightService);

  // load airports
  loadAirports$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AirportActions.loadAirports),
      switchMap(() =>
        this.flightService.getAirports().pipe(
          map((res:any)=>
            AirportActions.loadAirportsSuccess({ airports: res.result })
          )
        )
      )
    )
  );

  // add airport
  addAirport$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AirportActions.addAirport),
      switchMap((action)=>
        this.flightService.addAirport([action.airport]).pipe(
          map(()=> AirportActions.loadAirports())   // reload
        )
      )
    )
  );

  // delete airport
  deleteAirport$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AirportActions.deleteAirport),
      switchMap((action)=>
        this.flightService.deleteAirport(action.id).pipe(
          map(()=> AirportActions.loadAirports())   // reload
        )
      )
    )
  );

  // load cities
  loadCities$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AirportActions.loadCities),
      switchMap(() =>
        this.flightService.getAllCities().pipe(
          map((res:any)=>
            AirportActions.loadCitiesSuccess({ cities: res.result })
          )
        )
      )
    )
  );

}
