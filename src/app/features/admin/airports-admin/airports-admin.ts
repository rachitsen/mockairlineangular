import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';

import * as AirportActions from '../../../core/store/actions/airport.actions';
import { AppState } from '../../../core/store/app.state';

@Component({
selector: 'app-airports-admin',
standalone: true,
imports: [FormsModule],
templateUrl: './airports-admin.html',
styleUrl: './airports-admin.css',
})
export class AirportsAdmin {

store = inject(Store<AppState>);

// ✅ Convert store observable → signal (BEST WAY)
airports = toSignal(this.store.select(state => state.airport.airports), {initialValue: []});
cities   = toSignal(this.store.select(state => state.airport.cities), {initialValue: []});

newAirport = {
airportId: 0,
airportCode: '',
airportName: '',
cityId: 0
};

constructor(){
this.store.dispatch(AirportActions.loadAirports());
this.store.dispatch(AirportActions.loadCities());
}

addAirport(){
  if (!this.newAirport.airportName || !this.newAirport.airportCode || !this.newAirport.cityId) {
    alert("Fill all fields");
    return;
  }

  // Dispatch action to add airport
  this.store.dispatch(AirportActions.addAirport({airport: this.newAirport}));

  // Reset form
  this.newAirport = {
    airportId: 0,
    airportCode: '',
    airportName: '',
    cityId: 0
  };
}


getCityName(id:number){
const city = this.cities().find((c:any)=>c.cityId==id);
return city ? city.cityName : '';
}

deleteAirport(id:number){
if(confirm("Delete airport?")){
this.store.dispatch(AirportActions.deleteAirport({id}));
}
}
}
