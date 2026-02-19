import { createReducer, on } from '@ngrx/store';
import * as BookingActions from '../actions/booking.action';

export interface BookingState{
  bookings: any[];
  customers: any[];
  loading:boolean;
}

export const initialBookingState: BookingState = {
  bookings: [],
  customers: [],
  loading:false
};



export const bookingReducer = createReducer(

  initialBookingState,

  // load bookings
  on(BookingActions.loadBookings,(state)=>({
    ...state,
    loading:true
  })),

  on(BookingActions.loadBookingsSuccess,(state,{bookings})=>({
    ...state,
    bookings:[...bookings],
    loading:false
  })),

  // customers
  on(BookingActions.loadCustomersSuccess,(state,{customers})=>({
    ...state,
    customers:[...customers]
  }))
);
