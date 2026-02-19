import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightService } from '../../../core/services/flight.service';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as BookingActions from '../../../core/store/actions/booking.action';
import { AppState } from '../../../core/store/app.state';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-book-ticket',
  imports: [FormsModule],
  templateUrl: './book-ticket.html',
  styleUrl: './book-ticket.css',
})
export class BookTicket {
  store = inject(Store<AppState>);

  route = inject(ActivatedRoute);
  router = inject(Router);
  flightService = inject(FlightService);

  flightId = 0;
  flight = signal<any>(null);

  airports = signal<any[]>([]);
  vendors = signal<any[]>([]);

  passengers = signal<any[]>([
    {name:'', contact:'',aadhar:'',seatNo:1}
  ]);
  user = toSignal(
  this.store.select(state => state.auth.currentUser),
  { initialValue: null }
);

  constructor(){
    this.flightId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAirports();
    this.loadVendors();
    this.loadFlight();
  }

  // 🟢 airport name
  getAirportName(id:number){
    const airport = this.airports().find(a => a.airportId == id);
    return airport ? airport.airportCode : 'N/A';
  }

  // 🟢 vendor name
  getVendorName(id:number){
    const v = this.vendors().find(x => x.vendorId == id);
    return v ? v.vendorName : 'Airline';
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

  // 🟢 load selected flight
  loadFlight(){
    this.flightService.getAllFlights().subscribe((res:any)=>{
      const found = (res.result || []).find((f:any)=> f.flightId === this.flightId);
      this.flight.set(found);
    });
  }

  // 🟢 add passenger
  addPassenger(){
    this.passengers.update(p=>[
      ...p,
      {name:'', contact:'', aadhar:'', seatNo:p.length+1}
    ]);
  }

  // 🟢 remove passenger
  removePassenger(i:number){
    this.passengers.update(p => p.filter((_,index)=>index!==i));
  }

  // 🟢 confirm booking
confirmBooking(){

  const user:any = this.user();

  if(!user || !user.userId){
    this.router.navigateByUrl('/login');
    return;
  }

  const selectedFlight = this.flight();

  if(!selectedFlight){
    alert("Flight not found");
    return;
  }

  const body = {
    flightId: this.flightId,
    customerId: user.userId,
    bookingDate: new Date().toISOString(),
    totalAmount: selectedFlight.price,

    FlightBookingTravelers: this.passengers().map(p => ({
      travelerName: p.name,
      contactNo: p.contact,
      aadharNo: p.aadhar,
      seatNo: Number(p.seatNo)
    }))
  };

  this.store.dispatch(
    BookingActions.bookTicket({data: body})
  );

  alert("🔥 Booking Successful");
  this.router.navigateByUrl('/my-bookings');
}


}
