// ================= USERS =================
export const USERS = [
  {
    userId: 369,
    name: "ranjan",
    email: "ranjan@gmail.com",
    password: "12345",
    role: "Customer"
  },
  {
    userId: 1,
    name: "Admin",
    email: "admin@air.com",
    password: "admin123",
    role: "Admin"
  }
];

// ================= CITY MASTER =================
export const CITIES = [
  { cityId: 1, cityName: "Delhi" },
  { cityId: 2, cityName: "Mumbai" },
  { cityId: 3, cityName: "Hyderabad" },
  { cityId: 4, cityName: "Bangalore" },
  { cityId: 5, cityName: "Chennai" },
  { cityId: 6, cityName: "Kolkata" },
  { cityId: 7, cityName: "Pune" },
  { cityId: 8, cityName: "Indore" }
];

// ================= AIRPORTS =================
export let AIRPORTS = [
  {
    airportId: 11,
    airportCode: "DEL",
    airportName: "Indira Gandhi International Airport",
    cityId: 1
  },
  {
    airportId: 12,
    airportCode: "BOM",
    airportName: "Mumbai International Airport",
    cityId: 2
  },
  {
    airportId: 13,
    airportCode: "HYD",
    airportName: "RG International Airport",
    cityId: 3
  },
  {
    airportId: 14,
    airportCode: "BLR",
    airportName: "Kempegowda Airport",
    cityId: 4
  }
];

// ================= VENDORS =================
export const VENDORS = [
  {
    vendorId: 1,
    vendorName: "IndiGo",
    emailId: "support@indigo.com",
    customerCareNo: "999999999",
    headeOffice: "Gurugram",
    logoUrl: "https://airhex.com/images/airline-logos/alt/indigo.png"
  },
  {
    vendorId: 2,
    vendorName: "Air India",
    emailId: "support@airindia.com",
    customerCareNo: "888888888",
    headeOffice: "Delhi",
    logoUrl: "https://airhex.com/images/airline-logos/alt/air-india.png"
  }
];

// ================= FLIGHTS =================

export let FLIGHTS = [
  { flightId: 101, flightNumber: "AI-101", departureAirportId: 11, arrivalAirportId: 12, departureTime: "06:00 AM", arrivalTime: "08:10 AM", price: 5200, totalSeats: 120, flightVendorId: 2, travelDate: "2026-03-01" },
  { flightId: 102, flightNumber: "6E-202", departureAirportId: 12, arrivalAirportId: 11, departureTime: "09:30 AM", arrivalTime: "11:30 AM", price: 4800, totalSeats: 150, flightVendorId: 1, travelDate: "2026-03-01" },
  { flightId: 103, flightNumber: "AI-303", departureAirportId: 13, arrivalAirportId: 11, departureTime: "02:00 PM", arrivalTime: "04:15 PM", price: 6400, totalSeats: 90, flightVendorId: 2, travelDate: "2026-03-01" },
  { flightId: 104, flightNumber: "6E-404", departureAirportId: 11, arrivalAirportId: 14, departureTime: "05:30 PM", arrivalTime: "07:45 PM", price: 5500, totalSeats: 110, flightVendorId: 1, travelDate: "2026-03-01" },
  { flightId: 105, flightNumber: "AI-505", departureAirportId: 14, arrivalAirportId: 12, departureTime: "08:00 AM", arrivalTime: "10:20 AM", price: 6100, totalSeats: 130, flightVendorId: 2, travelDate: "2026-03-02" },
  { flightId: 106, flightNumber: "6E-606", departureAirportId: 12, arrivalAirportId: 13, departureTime: "11:45 AM", arrivalTime: "01:55 PM", price: 4700, totalSeats: 140, flightVendorId: 1, travelDate: "2026-03-02" },
  { flightId: 107, flightNumber: "AI-707", departureAirportId: 11, arrivalAirportId: 13, departureTime: "03:15 PM", arrivalTime: "05:25 PM", price: 6900, totalSeats: 100, flightVendorId: 2, travelDate: "2026-03-02" },
  { flightId: 108, flightNumber: "6E-808", departureAirportId: 13, arrivalAirportId: 14, departureTime: "06:40 PM", arrivalTime: "08:50 PM", price: 5200, totalSeats: 95, flightVendorId: 1, travelDate: "2026-03-02" },
  { flightId: 109, flightNumber: "AI-909", departureAirportId: 14, arrivalAirportId: 11, departureTime: "07:00 AM", arrivalTime: "09:20 AM", price: 7100, totalSeats: 85, flightVendorId: 2, travelDate: "2026-03-03" },
  { flightId: 110, flightNumber: "6E-010", departureAirportId: 12, arrivalAirportId: 14, departureTime: "10:10 AM", arrivalTime: "12:25 PM", price: 4300, totalSeats: 150, flightVendorId: 1, travelDate: "2026-03-03" },

  // extra for heavy testing
  { flightId: 111, flightNumber: "AI-111", departureAirportId: 11, arrivalAirportId: 12, departureTime: "12:00 PM", arrivalTime: "02:10 PM", price: 5800, totalSeats: 120, flightVendorId: 2, travelDate: "2026-03-01" },
  { flightId: 112, flightNumber: "AI-112", departureAirportId: 11, arrivalAirportId: 12, departureTime: "04:00 PM", arrivalTime: "06:10 PM", price: 6000, totalSeats: 120, flightVendorId: 2, travelDate: "2026-03-01" },
  { flightId: 113, flightNumber: "AI-113", departureAirportId: 11, arrivalAirportId: 12, departureTime: "08:00 PM", arrivalTime: "10:10 PM", price: 6200, totalSeats: 120, flightVendorId: 2, travelDate: "2026-03-01" },
  { flightId: 114, flightNumber: "6E-114", departureAirportId: 12, arrivalAirportId: 11, departureTime: "06:30 AM", arrivalTime: "08:40 AM", price: 4500, totalSeats: 140, flightVendorId: 1, travelDate: "2026-03-01" },
  { flightId: 115, flightNumber: "6E-115", departureAirportId: 12, arrivalAirportId: 11, departureTime: "07:30 PM", arrivalTime: "09:40 PM", price: 5100, totalSeats: 140, flightVendorId: 1, travelDate: "2026-03-01" }
];

// ================= BOOKINGS =================
export let BOOKINGS:any[] = [
  {
    bookingId: 1,
    flightId: 101,
    customerId: 369,
    bookingDate: "2026-02-20T10:00:00",
    totalAmount: 5200,
    FlightBookingTravelers: [
      { travelerName: "Ranjan", contactNo: "9999999999", aadharNo: "111122223333", seatNo: 1 }
    ]
  },
  {
    bookingId: 2,
    flightId: 101,
    customerId: 369,
    bookingDate: "2026-02-21T11:00:00",
    totalAmount: 5200,
    FlightBookingTravelers: [
      { travelerName: "Aman", contactNo: "8888888888", aadharNo: "444455556666", seatNo: 2 }
    ]
  },
  {
    bookingId: 3,
    flightId: 104,
    customerId: 369,
    bookingDate: "2026-02-22T12:00:00",
    totalAmount: 5500,
    FlightBookingTravelers: [
      { travelerName: "Kito", contactNo: "7777777777", aadharNo: "777788889999", seatNo: 1 }
    ]
  },
  {
    bookingId: 4,
    flightId: 110,
    customerId: 369,
    bookingDate: "2026-02-23T01:00:00",
    totalAmount: 4300,
    FlightBookingTravelers: [
      { travelerName: "Rahul", contactNo: "6666666666", aadharNo: "121212121212", seatNo: 3 }
    ]
  },
  {
    bookingId: 5,
    flightId: 115,
    customerId: 369,
    bookingDate: "2026-02-24T02:00:00",
    totalAmount: 5100,
    FlightBookingTravelers: [
      { travelerName: "Sita", contactNo: "5555555555", aadharNo: "343434343434", seatNo: 5 }
    ]
  }
];

