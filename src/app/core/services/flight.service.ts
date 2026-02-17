import { Injectable } from '@angular/core';
import { of } from 'rxjs';

import { AIRPORTS, FLIGHTS, BOOKINGS, VENDORS, USERS } from '../../mock/mock-data';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  // ================= AIRPORT =================
  getAirports(){
    return of({result: AIRPORTS});
  }

  addAirport(data:any[]){
    data.forEach(a => {
      a.airportId = Math.floor(Math.random()*1000);
      AIRPORTS.push(a);
    });
    return of({message:'Airport Added'});
  }

  deleteAirport(id:number){
    const index = AIRPORTS.findIndex(a=>a.airportId==id);
    if(index>-1) AIRPORTS.splice(index,1);
    return of({message:'Deleted'});
  }

  // ================= FLIGHT =================
  getAllFlights(){
    return of({result: FLIGHTS});
  }

  searchFlights(from:number,to:number,date:string){
    const filtered = FLIGHTS.filter(f =>
      f.departureAirportId==from &&
      f.arrivalAirportId==to &&
      f.travelDate==date
    );
    return of({result: filtered});
  }

  addFlight(data:any){
    data.flightId = Math.floor(Math.random()*10000);
    FLIGHTS.push(data);
    return of({message:'Flight Added'});
  }

  deleteFlight(id:number){
    const index = FLIGHTS.findIndex(f=>f.flightId==id);
    if(index>-1) FLIGHTS.splice(index,1);
    return of({message:'Flight Deleted'});
  }

  // ================= BOOKING =================
  bookTicket(data:any){
    data.bookingId = Math.floor(Math.random()*10000);
    BOOKINGS.push(data);
    return of({message:'Ticket Booked'});
  }

  getMyBookings(){
    return of({result: BOOKINGS});
  }

  getAllBookings(){
    return of({result: BOOKINGS});
  }

  // ================= VENDOR =================
  getVendors(){
    return of({result: VENDORS});
  }

  // ================= CUSTOMER =================
  getAllCustomers(){
    const customers = USERS.filter(u=>u.role==='Customer');
    return of({result: customers});
  }
}
