import { Component } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-allclients',
  imports: [CommonModule],
  templateUrl: './view-allclients.component.html',
  styleUrl: './view-allclients.component.css'
})
export class ViewAllclientsComponent {
  usersTab:any=[];
  constructor(private userService:UsersService,private router:Router){}
  ngOnInit():void{
    this.getAllUsers();
  }
  getAllUsers(){

    this.userService.getAllUsers().subscribe(
      (data)=>{
        this.usersTab=data;
        this.usersTab=this.usersTab.filter((u:any)=>!u.roles.some((r:any)=>r.name.toLowerCase()==='admin'))
         console.log("Here response from BE",data);

      }
    )
  }
  viewUser(id:any){
    this.router.navigate(['viewClient/'+id]);

  }
  editUser(id:any){
    this.router.navigate(['editClient/'+id]);

  }
  deleteUser(id:any){

    this.userService.deleteUser(id).subscribe(
      {
        next:(response)=> {
          console.log("User deleted successful",response);
          this.getAllUsers();  
        },
          error:(err)=>{
            console.log("User not deleted",err);
          }
        
      }
    )
  }
 

  



}
