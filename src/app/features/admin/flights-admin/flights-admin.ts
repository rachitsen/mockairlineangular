import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { AppState } from '../../../core/store/app.state';
import * as FlightActions from '../../../core/store/actions/flight.actions';
import * as AirportActions from '../../../core/store/actions/airport.actions';

@Component({
  selector: 'app-flights-admin',
  imports: [FormsModule, DatePipe],
  templateUrl: './flights-admin.html',
  styleUrl: './flights-admin.css',
})
export class FlightsAdmin {

  store = inject(Store<AppState>);

  // store → signals
  airports = toSignal(
    this.store.select(state => state.airport.airports),
    {initialValue:[]}
  );

  vendors = toSignal(
    this.store.select(state => state.flight.vendors || []),
    {initialValue:[]}
  );

  flights = toSignal(
    this.store.select(state => state.flight.flights),
    {initialValue:[]}
  );

  newFlight:any = {
    flightId:0,
    flightNumber:'',
    departureAirportId:0,
    arrivalAirportId:0,
    departureTime:'',
    arrivalTime:'',
    price:'',
    totalSeats:'',
    flightVendorId:0,
    travelDate:''
  };

  constructor(){
    // load data from store
    this.store.dispatch(AirportActions.loadAirports());
    this.store.dispatch(FlightActions.loadFlights());
    this.store.dispatch(FlightActions.loadVendors());
  }

  getAirportName(id:number){
    const airport = this.airports().find((a:any) => a.airportId == id);
    return airport ? airport.airportCode : 'N/A';
  }

  addFlight(){
    if(!this.newFlight.flightNumber){
      alert("Enter flight number");
      return;
    }

    this.store.dispatch(FlightActions.addFlight({flight:this.newFlight}));

    alert("Flight Added ✈️");

    this.newFlight = {
      flightId:0,
      flightNumber:'',
      departureAirportId:0,
      arrivalAirportId:0,
      departureTime:'',
      arrivalTime:'',
      price:'',
      totalSeats:'',
      flightVendorId:0,
      travelDate:''
    };
  }

  deleteFlight(id:number){
    if(!confirm("Delete flight?")) return;

    this.store.dispatch(FlightActions.deleteFlight({id}));
    alert("Deleted");
  }
}
