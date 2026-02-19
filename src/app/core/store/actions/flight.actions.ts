import { createAction, props } from '@ngrx/store';
import { Flight } from '../../../models/flight.model';

// load all flights
export const loadFlights = createAction('[Flight] Load Flights');

export const loadFlightsSuccess = createAction(
  '[Flight] Load Flights Success',
  props<{ flights: Flight[] }>()
);

// search flights
export const searchFlights = createAction(
  '[Flight] Search Flights',
  props<{ from:number; to:number; date:string }>()
);

export const searchFlightsSuccess = createAction(
  '[Flight] Search Flights Success',
  props<{ flights: Flight[] }>()
);

// add flight
export const addFlight = createAction(
  '[Flight] Add Flight',
  props<{ flight:any }>()
);

export const addFlightSuccess = createAction('[Flight] Add Flight Success');

// delete flight
export const deleteFlight = createAction(
  '[Flight] Delete Flight',
  props<{ id:number }>()
);

export const deleteFlightSuccess = createAction('[Flight] Delete Flight Success');

export const loadVendors = createAction('[Flight] Load Vendors');

export const loadVendorsSuccess = createAction(
  '[Flight] Load Vendors Success',
  props<{ vendors:any[] }>()
);