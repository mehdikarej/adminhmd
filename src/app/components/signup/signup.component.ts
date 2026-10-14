import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-signup',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  path!:string;
  signupForm!:FormGroup;
  errorMsg:string="";
  constructor(private formBuilder:FormBuilder,private userService:UsersService ,private router:Router){}
  ngOnInit():void{
    this.path=this.router.url;
    this.signupForm=this.formBuilder.group({
      firstName:['',[Validators.required,Validators.minLength(3)]],
      lastName:['',[Validators.required,Validators.minLength(3)]],
      email:['', [Validators.required,  Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      phoneNumber:['',[Validators.required,Validators.pattern(/^(?:\+216|00216|0)?[ -]?(?:\d{2}[ -]?){3}\d{2}$/)]],
      address:['',[Validators.required,Validators.minLength(4)]],
      password:['',[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],

    })
  }
  signup(){
    const formData=new FormData();
    const{photo,...formValues}=this.signupForm.value;
    //champ du formulaire
    Object.keys(this.signupForm.value).forEach(key=>{
      const value=this.signupForm.value[key];
      if(value!== null&& value!==undefined){
        formData.append(key,value);
      }
    });
    if(this.path=="/signup"){
      formData.append("roles","client");
    }
    else
      if(this.path=="/signupanAccountant"){
        formData.append("roles","anAccountant");

    }
    else{
      formData.append("roles","admin");
    }
    if(this.file){
      if(this.path=="/signupanAccountant"){
        formData.append("photo",this.file);
      }
    }
    this.userService.signup(formData).subscribe({
      next:res=>{
        console.log("Here response from BE",res);
      },
      error:err=>{
        console.log(err);
        this.errorMsg="Email already  exists";
      }
    });
  }


file!:File;
   onFileSelected(evt: Event) {
    // const file = (event.target as HTMLInputElement).files[0];

    const inputElement = evt.target as HTMLInputElement;
    if (inputElement && inputElement.files && inputElement.files.length
      > 0) {
      this.file = inputElement.files[0];
      console.log("Here selected file:", this.file);
    }
  }  


}
