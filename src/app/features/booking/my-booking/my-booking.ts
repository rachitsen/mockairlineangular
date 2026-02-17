import { Component, inject, signal } from '@angular/core';
import { FlightService } from '../../../core/services/flight.service';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-booking',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './my-booking.html',
  styleUrl: './my-booking.css',
})
export class MyBooking {

  flightService = inject(FlightService);
  router = inject(Router);

  bookings = signal<any[]>([]);
  airports = signal<any[]>([]);
  vendors = signal<any[]>([]);
  flights = signal<any[]>([]);
  user:any;

  constructor(){
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
    this.loadAll();
  }

  // 🟢 load all master data first
  loadAll(){

    this.flightService.getAirports().subscribe((aRes:any)=>{
      this.airports.set(aRes.result || []);
    });

    this.flightService.getVendors().subscribe((vRes:any)=>{
      this.vendors.set(vRes.result || []);
    });

    this.flightService.getAllFlights().subscribe((fRes:any)=>{
      this.flights.set(fRes.result || []);
      this.loadBookings();
    });
  }

  // 🟢 load bookings
  loadBookings(){

    this.flightService.getAllBookings().subscribe((res:any)=>{

      const allBookings = res.result || [];

      // only logged user bookings
      const myBookings = allBookings.filter((b:any)=>
        b.customerId === this.user.userId
      );

      // enrich booking with full flight info
      const final = myBookings.map((b:any)=>{

        const flight = this.flights().find(f=>f.flightId == b.flightId);
        if(!flight) return b;

        const fromAirport = this.airports().find(a=>a.airportId == flight.departureAirportId);
        const toAirport = this.airports().find(a=>a.airportId == flight.arrivalAirportId);
        const vendor = this.vendors().find(v=>v.vendorId == flight.flightVendorId);

        // 🟢 passenger names
        const passengerNames = b.FlightBookingTravelers
          ?.map((t:any)=> t.travelerName)
          .join(', ');

        // 🟢 passenger full details
        const passengers = b.FlightBookingTravelers || [];

        return {
          ...b,
          flightNumber: flight.flightNumber,
          price: flight.price,
          travelDate: flight.travelDate,
          departureAirportName: fromAirport?.airportCode || '',
          arrivalAirportName: toAirport?.airportCode || '',
          vendorName: vendor?.vendorName || 'Airline',
          passengerNames: passengerNames,
          passengers: passengers
        };
      });

      this.bookings.set(final);
    });
  }
}
