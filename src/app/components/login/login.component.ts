import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { UsersService } from '../../services/users.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  user:any={};
  errorMsg:string="";
  constructor(private router:Router,private userService:UsersService){}
  ngOnInit():void{}
  login(){
    this.userService.login(this.user).subscribe({
      next:(res)=>{
        console.log("Here response from BE",res);
        if(res.status===200){
          sessionStorage.setItem('token',res.token);
          this.router.navigate(['']);
        }
      },
      error:(err)=>{
        if(err.status===401){
          this.errorMsg="Check your Email/Password";
        }
      }
      
    }
    )
  }

}
