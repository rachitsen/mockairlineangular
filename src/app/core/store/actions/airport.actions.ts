import { createAction, props } from '@ngrx/store';

// load
export const loadAirports = createAction('[Airport] Load Airports');
export const loadAirportsSuccess = createAction(
  '[Airport] Load Airports Success',
  props<{ airports:any[] }>()
);

// add
export const addAirport = createAction(
  '[Airport] Add Airport',
  props<{ airport:any }>()
);

// delete
export const deleteAirport = createAction(
  '[Airport] Delete Airport',
  props<{ id:number }>()
);

// cities
export const loadCities = createAction('[Airport] Load Cities');
export const loadCitiesSuccess = createAction(
  '[Airport] Load Cities Success',
  props<{ cities:any[] }>()
);
