import { Component, inject, signal } from '@angular/core';
import { FlightService } from '../../../core/services/flight.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-airports-admin',
  imports: [FormsModule],
  templateUrl: './airports-admin.html',
  styleUrl: './airports-admin.css',
})
export class AirportsAdmin {

  flightService = inject(FlightService);

  airports = signal<any[]>([]);

  newAirport = {
    airportId: 0,
    airportCode: '',
    airportName: '',
    cityId: 0
  };

  constructor(){
    this.loadAirports();
  }

  // 🟢 LOAD AIRPORTS
  loadAirports(){
    this.flightService.getAirports().subscribe((res:any)=>{
      this.airports.set(res.result || []);
    });
  }

  // 🟢 ADD AIRPORT
  addAirport(){

    if(!this.newAirport.airportName || !this.newAirport.airportCode){
      alert("Fill all fields");
      return;
    }

    this.flightService.addAirport([this.newAirport]).subscribe(()=>{
      alert("Airport added");
      this.newAirport = {airportId:0, airportCode:'', airportName:'', cityId:0};
      this.loadAirports();
    });
  }

  // 🟢 DELETE AIRPORT
  deleteAirport(id:number){
    if(confirm("Delete airport?")){
      this.flightService.deleteAirport(id).subscribe(()=>{
        alert("Deleted");
        this.loadAirports();
      });
    }
  }
}
