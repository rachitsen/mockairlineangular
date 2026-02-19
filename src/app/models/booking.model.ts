export interface Traveler{
  travelerName:string;
  contactNo:string;
  aadharNo:string;
  seatNo:number;
}

export interface Booking{
  bookingId:number;
  flightId:number;
  customerId:number;
  bookingDate:string;
  totalAmount:number;
  FlightBookingTravelers:Traveler[];
}
