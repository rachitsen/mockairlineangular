import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';

import { AppState } from '../../../core/store/app.state';
import * as FlightActions from '../../../core/store/actions/flight.actions';
import * as BookingActions from '../../../core/store/actions/booking.action';
import * as AuthActions from '../../../core/store/actions/auth.action';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {

  router = inject(Router);
  store = inject(Store<AppState>);

  totalFlights = signal(0);
  totalBookings = signal(0);
  totalUsers = signal(0);
  bookingsPerFlight = signal<any[]>([]);

  constructor(){

    // dispatch load
    this.store.dispatch(FlightActions.loadFlights());
    this.store.dispatch(BookingActions.loadBookings());
    this.store.dispatch(BookingActions.loadCustomers());

    // listen flights
    this.store.select(state => state.flight.flights).subscribe(flights=>{
      this.totalFlights.set(flights.length);

      // calculate booking per flight
      this.store.select(state => state.booking.bookings).subscribe(bookings=>{
        this.totalBookings.set(bookings.length);

        const map:any = {};

        bookings.forEach((b:any)=>{
          const flight = flights.find((f:any)=>f.flightId == b.flightId);
          const name = flight ? flight.flightNumber : 'Unknown';

          map[name] = (map[name] || 0) + 1;
        });

        const arr = Object.keys(map).map(k=>({
          flight:k,
          count:map[k]
        }));

        this.bookingsPerFlight.set(arr);
      });
    });

    // customers count
    this.store.select(state => state.booking.customers).subscribe(users=>{
      this.totalUsers.set(users.length);
    });

  }

  logout(){
    this.store.dispatch(AuthActions.logout());
    this.router.navigateByUrl('/login');
  }
}
