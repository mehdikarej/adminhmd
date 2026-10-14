import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-allestimates',
  imports: [CommonModule],
  templateUrl: './view-allestimates.component.html',
  styleUrl: './view-allestimates.component.css'
})
export class ViewAllestimatesComponent {
  estimatesTab:any=[];
  constructor(private estimateService:EstimatesService,private router:Router){}
  ngOnInit():void{
    this.getAllEstimates();
  }

  getAllEstimates(){
    this.estimateService.getAllEstimates().subscribe(
      (data)=>{
        console.log("Here estimates",data);
        this.estimatesTab=data;
      }
    )
  }
  editEstimate(id:any){
    this.router.navigate(['editEstimate/'+id]);

  }
  deleteEstimate(id:any){
    this.estimateService.deleteEstimate(id).subscribe(
      {
        next:(response) =>{
          console.log("Here estimate deleted",response);
          this.getAllEstimates();
          
        },
        error:(err)=> {
          console.log("Estimate not deleted",err);
          
        },
      }
    )
  }
  viewEstimate(id:any){
    this.router.navigate(['viewEstimate/'+id]);
  }

}
