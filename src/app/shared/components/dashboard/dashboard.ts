import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FlightService } from '../../../core/services/flight.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // injections
  auth = inject(AuthService);
  router = inject(Router);
  flightService = inject(FlightService);

  // current user
  user = this.auth.currentUser;

  // signals
  airports = signal<any[]>([]);
  flights = signal<any[]>([]);
  travelDate = signal<string>('');

  fromAirport = signal<number>(0);
  toAirport = signal<number>(0);

  constructor(){
    this.loadAirports();
  }

  // 🟢 LOAD AIRPORTS
  loadAirports(){
    this.flightService.getAirports().subscribe((res:any)=>{
      this.airports.set(res.result || []);
    });
  }

  // 🟢 SEARCH FLIGHTS
  searchFlights(){

    if(!this.fromAirport() || !this.toAirport() || !this.travelDate()){
      alert("Please select all fields");
      return;
    }

    this.flightService
      .searchFlights(
        this.fromAirport(),
        this.toAirport(),
        this.travelDate()
      )
      .subscribe((res:any)=>{

        const list = res.result || [];

        if(list.length === 0){
          alert("No flights found");
        }

        this.flights.set(list);
      });
  }
  getAirportName(id:number){
  const airport = this.airports().find(a => a.airportId == id);
  return airport ? airport.airportCode : 'N/A'; 
  // or airport.airportName if you want full name
}

  // 🟢 BOOK
  bookFlight(flightId:number){
    this.router.navigate(['/book', flightId]);
  }

  // 🟢 LOGOUT
  logout(){
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
