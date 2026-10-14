import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink,CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
    decoded:any;
    ngOnInit():void{}
  isLoggedIn(){
    let jwt=sessionStorage.getItem("token");
    if(jwt){
    this.decoded=jwtDecode(jwt);
    }
    return !!jwt;
  }

}
