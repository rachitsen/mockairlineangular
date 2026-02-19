import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { AppState } from '../../../core/store/app.state';
import * as FlightActions from '../../../core/store/actions/flight.actions';
import * as AirportActions from '../../../core/store/actions/airport.actions';
import * as AuthActions from '../../../core/store/actions/auth.action';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  router = inject(Router);
  store = inject(Store<AppState>);

  // 🔥 get user from store (auth reducer)
  user = toSignal(
    this.store.select(state => state.auth.currentUser),
    {initialValue:null}
  );

  // store signals
  airports = toSignal(
    this.store.select(state => state.airport.airports),
    {initialValue:[]}
  );

allFlights = toSignal(
  this.store.select(state => state.flight.flights),
  {initialValue:[]}
);

flights = toSignal(
  this.store.select(state => state.flight.searchResults),
  {initialValue:[]}
);


  travelDate = signal<string>('');
  fromAirport = signal<number>(0);
  toAirport = signal<number>(0);

  constructor(){
    this.store.dispatch(AirportActions.loadAirports());
  }

  // search flights
  searchFlights(){

    if(!this.fromAirport() || !this.toAirport() || !this.travelDate()){
      alert("Please select all fields");
      return;
    }

    this.store.dispatch(
      FlightActions.searchFlights({
        from:this.fromAirport(),
        to:this.toAirport(),
        date:this.travelDate()
      })
    );
  }

  getAirportName(id:number){
    const airport = this.airports().find((a:any)=>a.airportId == id);
    return airport ? airport.airportCode : 'N/A';
  }

  // book
  bookFlight(flightId:number){
    this.router.navigate(['/book', flightId]);
  }

  // logout
  logout(){
  this.store.dispatch(AuthActions.logout());
  this.router.navigateByUrl('/login');
}
}
