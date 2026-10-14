import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EstimatesService } from '../../services/estimates.service';

@Component({
  selector: 'app-view-estimate',
  imports: [],
  templateUrl: './view-estimate.component.html',
  styleUrl: './view-estimate.component.css'
})
export class ViewEstimateComponent {
  estimate:any={};
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private estimateService:EstimatesService){}
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getEstimateById();
  }
  viewEstimate(){
    this.estimateService.getEstimateById(this.id).subscribe(
      {
        next:(response)=> {
          console.log("Here estimate",response);
          
        },
        error:(err)=> {
          console.log("Estimate not found",err);
          
        },
      }
      
    )
  }
  getEstimateById(){
    this.estimateService.getEstimateById(this.id).subscribe(
      (data)=>{
        this.estimate=data;
      }
    )
  }


  

}
