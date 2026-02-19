import {User} from '../../models/user.model';
import {Flight} from '../../models/flight.model';
import {Airport} from '../../models/airport.model';
import {Booking} from '../../models/booking.model';
import {Vendor} from '../../models/vendor.model';
import {City} from '../../models/city.model';

export interface AuthState{
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

export interface FlightState{
  flights: Flight[];
  airports: Airport[];
  vendors: Vendor[];
  cities: City[];
  loading: boolean;
  error: string | null;
}

export interface BookingState{
  bookings: Booking[];
  myBookings: Booking[];
  loading: boolean;
  error: string | null;
}

export interface AppState{
  auth: AuthState;
  flight: FlightState;
  booking: BookingState;
}
