import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { CommonModule } from '@angular/common';
import { InvoicesService } from '../../services/invoices.service';

@Component({
  selector: 'app-get-estimate',
  imports: [CommonModule],
  templateUrl: './get-estimate.component.html',
  styleUrl: './get-estimate.component.css'
})
export class GetEstimateComponent {
myEstimate:any=[];
myInvoice:any=[];
constructor(private estimateService:EstimatesService,private invoiceService:InvoicesService){}
ngOnInit():void{
  this.getEstimate();
  this.getInvoice();
}

getEstimate(){
  this.estimateService.getMyEstimate().subscribe(
    (data)=>{
      console.log("Here your estimation",data);
      this.myEstimate=data;
    }
  )
}
getInvoice(){
  this.invoiceService.getMyInvoice().subscribe(
    (response)=>{
      console.log("Here your invoice",response);
      this.myInvoice=response;
    }
  )
}

}
