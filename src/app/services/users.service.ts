import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  usersURL:string="http://localhost:9000/api/users";

  constructor(private httpClient:HttpClient) { }
  signup(fData:FormData){
    return this.httpClient.post<any>(this.usersURL+"/signup",fData);
  }
  login(data:any){
    return this.httpClient.post<any>(this.usersURL+"/login",data);
}
getUserById(id:any){
  return this.httpClient.get<any>(`${this.usersURL}/${id}`);
}
getUserByEmail(email:string){
  return this.httpClient.get<any>(this.usersURL+"by-email",{params:{email}});
}
changePassword(userId:number,newPassword:string){
  return this.httpClient.put<any>(`${this.usersURL}/${userId}/change-password`,{newPassword:newPassword});
}
editUser(id:any,data:any){
  return this.httpClient.put<any>(`${this.usersURL}/${id}`,data);
}
deleteUser(id:any){
  return this.httpClient.delete<any>(`${this.usersURL}/${id}`);
}
getAllUsers(){
  return this.httpClient.get<any>(this.usersURL);
}
}
