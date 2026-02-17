export interface User{
  userId:number;
  name:string;
  email:string;
  password:string;
  role:string;

  // optional fields (API may or may not send)
  mobileNo?:string;
  city?:string;
  address?:string;
}