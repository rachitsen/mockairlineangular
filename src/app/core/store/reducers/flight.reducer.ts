import { createReducer, on } from '@ngrx/store';
import * as FlightActions from '../actions/flight.actions';

export interface FlightState{
  flights:any[];
  searchResults:any[];
  vendors:any[];
  loading:boolean;
}

export const initialState: FlightState = {
  flights: [],
  searchResults: [],
  vendors: [],
  loading:false
};


export const flightReducer = createReducer(

  initialState,

  // load flights
  on(FlightActions.loadFlightsSuccess,(state,{flights})=>({
    ...state,
    flights:[...flights]
  })),

  // clear before search
  on(FlightActions.searchFlights,(state)=>({
    ...state,
    flights:[]
  })),

  // search result
on(FlightActions.searchFlightsSuccess,(state,{flights})=>({
  ...state,
  searchResults:[...flights]
})),
  // vendors
  on(FlightActions.loadVendorsSuccess,(state,{vendors})=>({
    ...state,
    vendors:[...vendors]
  }))
);
