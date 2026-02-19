import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-bookings-admin',
  standalone: true,
  templateUrl: './bookings-admin.html',
  styleUrl: './bookings-admin.css',
})
export class BookingsAdmin {

  bookings = signal<any[]>([]);
  flights  = signal<any[]>([]);
  airports = signal<any[]>([]);

  expandedFlightId = signal<number | null>(null);

  constructor() {
    this.load();
  }

  load() {

    // 🔥 FIX HERE (correct key)
    const bookingState = JSON.parse(localStorage.getItem('booking') || '{}');
    this.bookings.set(bookingState.bookings || []);

    this.flights.set(
      JSON.parse(localStorage.getItem('flight') || '{}').flights || []
    );

    this.airports.set(
      JSON.parse(localStorage.getItem('airport') || '{}').airports || []
    );

    console.log("ADMIN BOOKINGS 👉", this.bookings());
  }

  flightList = computed<any[]>(() => {

    const result:any = {};
    const bookings = this.bookings();
    const flights = this.flights();
    const airports = this.airports();

    bookings.forEach(b => {

      const flight = flights.find((f:any)=>f.flightId == b.flightId);
      if(!flight) return;

      if(!result[flight.flightId]){

        const from = airports.find((a:any)=>a.airportId==flight.departureAirportId);
        const to   = airports.find((a:any)=>a.airportId==flight.arrivalAirportId);

        result[flight.flightId] = {
          flightId: flight.flightId,
          flightNumber: flight.flightNumber,
          from: from?.airportCode,
          to: to?.airportCode,
          travelDate: flight.travelDate,
          departureTime: flight.departureTime,
          passengers:[]
        };
      }

      (b.FlightBookingTravelers || []).forEach((p:any)=>{
        result[flight.flightId].passengers.push(p);
      });

    });

    return Object.values(result);
  });

  toggle(id:number){
    this.expandedFlightId.set(
      this.expandedFlightId()===id ? null : id
    );
  }
}
