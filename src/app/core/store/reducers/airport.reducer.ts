import { createReducer, on } from '@ngrx/store';
import * as AirportActions from '../actions/airport.actions';

export interface AirportState{
  airports:any[];
  cities:any[];
  loading:boolean;
}

export const initialState: AirportState = {
  airports: [],
  cities: [],
  loading:false
};

export const airportReducer = createReducer(

  initialState,

  on(AirportActions.loadAirports,(state)=>({
    ...state,
    loading:true
  })),

  on(AirportActions.loadAirportsSuccess,(state,{airports})=>({
    ...state,
    airports:[...airports],
    loading:false
  })),

  on(AirportActions.loadCitiesSuccess,(state,{cities})=>({
    ...state,
    cities:[...cities]
  }))
);
