import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FlightService } from '../../../core/services/flight.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {

  flightService = inject(FlightService);
  authService = inject(AuthService);
  router = inject(Router);

  totalFlights = signal(0);
  totalBookings = signal(0);
  totalUsers = signal(0);

  bookingsPerFlight = signal<any[]>([]);

  constructor(){
    this.loadDashboard();
  }

  loadDashboard(){

    // 🟢 flights
    this.flightService.getAllFlights().subscribe((res:any)=>{
      const flights = res.result || [];
      this.totalFlights.set(flights.length);
    });

    // 🟢 bookings + booking per flight
    this.flightService.getAllFlights().subscribe((fRes:any)=>{

      const flights = fRes.result || [];

      this.flightService.getAllBookings().subscribe((bRes:any)=>{
        const bookings = bRes.result || [];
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

    // 🟢 users
    this.flightService.getAllCustomers().subscribe((res:any)=>{
      const users = res.result || [];
      this.totalUsers.set(users.length);
    });
  }

  logout(){
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
