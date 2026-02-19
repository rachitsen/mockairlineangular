import { Component, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import { AppState } from '../../../core/store/app.state';
import * as BookingActions from '../../../core/store/actions/booking.action';
import * as FlightActions from '../../../core/store/actions/flight.actions';
import * as AirportActions from '../../../core/store/actions/airport.actions';

@Component({
  selector: 'app-my-booking',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './my-booking.html',
  styleUrl: './my-booking.css',
})
export class MyBooking {

  router = inject(Router);
  store = inject(Store<AppState>);

  // store signals
  bookingsStore = toSignal(
    this.store.select(state => state.booking.bookings),
    {initialValue:[]}
  );

  airports = toSignal(
    this.store.select(state => state.airport.airports),
    {initialValue:[]}
  );

  vendors = toSignal(
    this.store.select(state => state.flight.vendors),
    {initialValue:[]}
  );

  flights = toSignal(
    this.store.select(state => state.flight.flights),
    {initialValue:[]}
  );

  user = toSignal(
    this.store.select(state => state.auth.currentUser),
    {initialValue:null}
  );

  constructor(){
    this.store.dispatch(AirportActions.loadAirports());
    this.store.dispatch(FlightActions.loadFlights());
    this.store.dispatch(FlightActions.loadVendors());
    this.store.dispatch(BookingActions.loadBookings());
  }

  // 🔥 final enriched bookings
  bookings = computed(()=>{

    const allBookings:any = this.bookingsStore();
    const flights:any = this.flights();
    const airports:any = this.airports();
    const vendors:any = this.vendors();
    const user:any = this.user();

    if(!user) return [];

   const myBookings = allBookings.filter((b:any)=>
  Number(b.customerId) === Number(user.userId)
);

    return myBookings.map((b:any)=>{

      const flight = flights.find((f:any)=>f.flightId == b.flightId);
      if(!flight) return b;

      const fromAirport = airports.find((a:any)=>a.airportId == flight.departureAirportId);
      const toAirport = airports.find((a:any)=>a.airportId == flight.arrivalAirportId);
      const vendor = vendors.find((v:any)=>v.vendorId == flight.flightVendorId);

      const passengerNames = b.FlightBookingTravelers
        ?.map((t:any)=> t.travelerName)
        .join(', ');

      const passengers = b.FlightBookingTravelers || [];

      return {
        ...b,
        flightNumber: flight.flightNumber,
        price: flight.price,
        travelDate: flight.travelDate,
        departureAirportName: fromAirport?.airportCode || '',
        arrivalAirportName: toAirport?.airportCode || '',
        vendorName: vendor?.vendorName || 'Airline',
        passengerNames,
        passengers
      };
    });
  });
}
