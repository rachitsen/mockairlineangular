import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightService } from '../../../core/services/flight.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-ticket',
  imports: [FormsModule],
  templateUrl: './book-ticket.html',
  styleUrl: './book-ticket.css',
})
export class BookTicket {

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

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if(!user.userId){
      alert("Login again");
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

    console.log("BOOKING BODY 👉", body);

    this.flightService.bookTicket(body).subscribe(()=>{
      alert("🔥 Booking Successful");
      this.router.navigateByUrl('/my-bookings');
    });
  }
}
