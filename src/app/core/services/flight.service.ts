import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import * as MOCK from '../../mock/mock-data';

// create mutable copies (important)


let AIRPORTS = JSON.parse(localStorage.getItem('airports') || 'null') || [...MOCK.AIRPORTS];
let FLIGHTS = JSON.parse(localStorage.getItem('flights') || 'null') || [...MOCK.FLIGHTS];
let BOOKINGS = JSON.parse(localStorage.getItem('bookings') || 'null') || [...MOCK.BOOKINGS];
let VENDORS = JSON.parse(localStorage.getItem('vendors') || 'null') || [...MOCK.VENDORS];
let USERS = JSON.parse(localStorage.getItem('users') || 'null') || [...MOCK.USERS];
let CITIES = JSON.parse(localStorage.getItem('cities') || 'null') || [...MOCK.CITIES];


@Injectable({
  providedIn: 'root'
})
export class FlightService {

  // ================= AIRPORT =================
  getAirports(){
    return of({ result: [...AIRPORTS] });
  }

  addAirport(data:any[]){
    data.forEach(a => {
      const newAirport = {
        ...a,
        airportId: Math.floor(Math.random()*10000)
      };

      AIRPORTS = [...AIRPORTS, newAirport];
    });

    return of({ message:'Airport Added' });
  }

  deleteAirport(id:number){
    AIRPORTS = AIRPORTS.filter((a:any) => a.airportId !== id);
    return of({ message:'Deleted' });
  }

  // ================= FLIGHT =================
  getAllFlights(){
    return of({ result: [...FLIGHTS] });
  }

  searchFlights(from:number,to:number,date:string){
    const filtered = FLIGHTS.filter((f:any) =>
      f.departureAirportId == from &&
      f.arrivalAirportId == to &&
      f.travelDate == date
    );
    return of({ result: filtered });
  }

  addFlight(data:any){
    const newFlight = {
      ...data,
      flightId: Math.floor(Math.random()*100000)
    };

    FLIGHTS = [...FLIGHTS, newFlight];
    return of({ message:'Flight Added' });
  }

  deleteFlight(id:number){
    FLIGHTS = FLIGHTS.filter((f:any)=> f.flightId !== id);
    return of({ message:'Flight Deleted' });
  }

  // ================= BOOKING =================
  bookTicket(data:any){
    const newBooking = {
      ...data,
      bookingId: Math.floor(Math.random()*100000)
    };

    BOOKINGS = [...BOOKINGS, newBooking];
    return of({ message:'Ticket Booked' });
  }

  getMyBookings(){
    return of({ result: [...BOOKINGS] });
  }

  getAllBookings(){
    return of({ result: [...BOOKINGS] });
  }

  // ================= VENDOR =================
  getVendors(){
    return of({ result: [...VENDORS] });
  }

  // ================= CUSTOMER =================
  getAllCustomers(){
    const customers = USERS.filter((u:any)=>u.role==='Customer');
    return of({ result: customers });
  }

  // ================= CITY =================
  getAllCities(){
    return of({ result: [...CITIES] });
  }
}
