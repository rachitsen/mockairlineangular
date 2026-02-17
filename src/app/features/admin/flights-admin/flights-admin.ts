import { Component, inject, signal } from '@angular/core';
import { FlightService } from '../../../core/services/flight.service';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-flights-admin',
  imports: [FormsModule, DatePipe],
  templateUrl: './flights-admin.html',
  styleUrl: './flights-admin.css',
})
export class FlightsAdmin {
    
  flightService = inject(FlightService);

  airports = signal<any[]>([]);
  vendors = signal<any[]>([]);
  flights = signal<any[]>([]);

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
    this.loadAirports();
    this.loadVendors();
    this.loadFlights();
  }

  // 🟢 helper for airport name
  getAirportName(id:number){
    const airport = this.airports().find(a => a.airportId == id);
    return airport ? airport.airportCode : 'N/A';  // change to airportName if needed
  }

  // 🟢 load airports
  loadAirports(){
    this.flightService.getAirports().subscribe((res:any)=>{
      this.airports.set(res.result || []);
    });
  }

  // 🟢 load vendors
  loadVendors(){
    this.flightService.getVendors().subscribe((res:any)=>{
      this.vendors.set(res.result || []);
    });
  }

  // 🟢 load flights
  loadFlights(){
    this.flightService.getAllFlights().subscribe((res:any)=>{
      this.flights.set(res.result || []);
    });
  }

  // 🟢 add flight
  addFlight(){
    if(!this.newFlight.flightNumber){
      alert("Enter flight number");
      return;
    }

    this.flightService.addFlight(this.newFlight).subscribe(()=>{
      alert("Flight Added ✈️");
      this.loadFlights();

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
    });
  }

  // 🟢 delete
  deleteFlight(id:number){
    if(!confirm("Delete flight?")) return;

    this.flightService.deleteFlight(id).subscribe(()=>{
      alert("Deleted");
      this.loadFlights();
    });
  }
}
