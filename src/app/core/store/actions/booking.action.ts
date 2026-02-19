import { createAction, props } from '@ngrx/store';
import { Booking } from '../../../models/booking.model';

// load all bookings
export const loadBookings = createAction('[Booking] Load Bookings');

export const loadBookingsSuccess = createAction(
  '[Booking] Load Bookings Success',
  props<{ bookings: Booking[] }>()
);

// load customers
export const loadCustomers = createAction('[Booking] Load Customers');

export const loadCustomersSuccess = createAction(
  '[Booking] Load Customers Success',
  props<{ customers:any[] }>()
);
export const bookTicket = createAction(
  '[Booking] Book Ticket',
  props<{ data:any }>()
);

export const bookTicketSuccess = createAction(
  '[Booking] Book Ticket Success'
);