import { Injectable } from '@angular/core';
import { USERS } from '../../mock/mock-data';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(email:string, password:string){

    const user = USERS.find(
      u => u.email === email && u.password === password
    );

    if(user){
      return {success:true, user:user};
    }

    return {success:false};
  }
}
