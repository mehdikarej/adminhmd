import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-client',
  imports: [CommonModule],
  templateUrl: './view-client.component.html',
  styleUrl: './view-client.component.css'
})
export class ViewClientComponent {
  client:any={};
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private userService:UsersService){}
   ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getUserById();

   }
   viewClient(){
    this.userService.getUserById(this.id).subscribe(
      {
        next:(data)=> {
          console.log("Here client",data);
          
        },
        error:(err)=> {
          console.log("client not found",err);
          
        },
      }
    )
   }
   getUserById(){
    this.userService.getUserById(this.id).subscribe(
      (response)=>{
        console.log("Here client",response);
        this.client=response;
      }
    )
   }
  }


