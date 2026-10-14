import { Component } from '@angular/core';
import { TrainingsService } from '../../services/trainings.service';
import { CommonModule } from '@angular/common';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';



@Component({
  selector: 'app-view-alltrainings',
  imports: [CommonModule],
  templateUrl: './view-alltrainings.component.html',
  styleUrl: './view-alltrainings.component.css'
})
export class ViewAlltrainingsComponent {
  trainingTab:any=[];
  decoded:any=null;
   estimateTab:any=[];
  constructor(private trainingService:TrainingsService,private router:Router){}
  ngOnInit():void{
     const jwt=sessionStorage.getItem("token");
    if(jwt){
    this.decoded=jwtDecode(jwt);
    }
    this.getAllTraining();
  }

  getAllTraining(){
    this.trainingService.getAllTraining().subscribe((data)=>{
      console.log("Here response from BE",data);
      this.trainingTab=data;
    }
    );
  }
   

  isClient(user:any):boolean{
    return user?.roles?.some((r:any)=>
    r?.toLowerCase()==='client'
  )??false;
  }
  canEstimate():boolean{
    return  this.isClient(this.decoded)
  }
  isAdmin(user:any):boolean{
    return user?.roles?.some((r:any)=>
    r?.toLowerCase()==='admin'
  )??false;
  }
  canEditTraining():boolean{
    return this.isAdmin(this.decoded);
  }
  canDeleteTraining():boolean{
    return this.isAdmin(this.decoded);
  }
  
    selectedTraining(trainingId:number):void{
      this.trainingService.selectTraining(trainingId).subscribe(
      {
        next:(data)=>{
          console.log("Here selectedEstimate",data);
          this.estimateTab=data;
        },error(err) {
          console.error("Erreur",err);
        },
      }
      )
    }
    viewTraining(id:any){
      this.router.navigate(['viewTraining/'+id]);
    }
   editTraining(id:any){
    this.router.navigate(['editTraining/'+id]);

   }
   deleteTraining(id:any){
    this.trainingService.deleteTraining(id).subscribe(
      {
        next:(response)=>{
          console.log("Training is deleted",response);
          this.getAllTraining();
          
        },
        error:(err)=> {
          console.log("Training not deleted",err);
          
        },
      }
    )
   }
    
    
  }


