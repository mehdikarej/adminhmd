import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EstimatesService } from '../../services/estimates.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-estimate',
  imports: [FormsModule],
  templateUrl: './edit-estimate.component.html',
  styleUrl: './edit-estimate.component.css'
})
export class EditEstimateComponent {
  estimate:any={};
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private router:Router,private estimateService:EstimatesService){}
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getEstimateById();
  }
  calculateTTC(): void {

  const ht = Number(this.estimate.priceHT);
  const tva = Number(this.estimate.tva);

  console.log('HT:', ht);
  console.log('TVA:', tva);

  if (
    this.estimate.priceHT !== null &&
    this.estimate.priceHT !== '' &&
    this.estimate.tva !== null &&
    this.estimate.tva !== '' &&
    !isNaN(ht) &&
    !isNaN(tva)
  ) {

    this.estimate.priceTTC =
      Number((ht * (1 + tva / 100)).toFixed(2));

    console.log('TTC:', this.estimate.priceTTC);

  } else {

    this.estimate.priceTTC = null;
  }
}

  editEstimate(){
    this.estimateService.editEstimate(this.id,this.estimate).subscribe(
      {
        next:(response)=>{
          console.log(" estimate is updated ",response);
          this.router.navigate(['/viewAllEstimates']);
          
        },
        error:(err)=> {
          console.log("estimate not updated",err);
          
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
