import {Injectable, signal} from '@angular/core';
import {User} from '../../models/user.model';
import {USERS} from '../../mock/mock-data';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  currentUser = signal<User | null>(null);

  login(email:string,password:string){
    const user = USERS.find(
      u=>u.email===email && u.password===password
    );

    if(user){
      this.currentUser.set(user);
      localStorage.setItem('user', JSON.stringify(user));
      return {success:true,user:user};
    }else{
      return {success:false};
    }
  }

  setUser(user: User){
    this.currentUser.set(user);
  }

  logout(){
    this.currentUser.set(null);
    localStorage.removeItem('user');
  }

  isLoggedIn(){
    return this.currentUser()!=null;
  }
}
