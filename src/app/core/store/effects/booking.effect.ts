import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as BookingActions from '../actions/booking.action';
import { FlightService } from '../../services/flight.service';
import { switchMap, map } from 'rxjs';

@Injectable()
export class BookingEffects {

  private actions$ = inject(Actions);
  private flightService = inject(FlightService);

  // load all bookings
loadBookings$ = createEffect(() =>
  this.actions$.pipe(
    ofType(BookingActions.loadBookings),
    switchMap(() =>
      this.flightService.getAllBookings().pipe(
        map((res:any)=>
          BookingActions.loadBookingsSuccess({ bookings: res.result })
        )
      )
    )
  )
);


  // load customers
  loadCustomers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookingActions.loadCustomers),

      switchMap(() =>
        this.flightService.getAllCustomers().pipe(
          map((res:any)=>
            BookingActions.loadCustomersSuccess({ customers: res.result })
          )
        )
      )
    )
  );

  bookTicket$ = createEffect(() =>
  this.actions$.pipe(
    ofType(BookingActions.bookTicket),
    switchMap((action)=>
      this.flightService.bookTicket(action.data).pipe(
        map(() => BookingActions.bookTicketSuccess())
      )
    )
  )
);

// after booking reload bookings
bookSuccessReload$ = createEffect(() =>
  this.actions$.pipe(
    ofType(BookingActions.bookTicketSuccess),
    map(()=> BookingActions.loadBookings())
  )
);



}
