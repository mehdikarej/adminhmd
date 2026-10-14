import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { InvoicesService } from '../../services/invoices.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MyFilterPipe } from '../../pipes/my-filter.pipe';
import { MyTrainingPipe } from '../../pipes/my-training.pipe';

@Component({
  selector: 'app-search-invoice-estimate',
  imports: [FormsModule,CommonModule,MyFilterPipe],
  templateUrl: './search-invoice-estimate.component.html',
  styleUrl: './search-invoice-estimate.component.css'
})
export class SearchInvoiceEstimateComponent {
  estimateTab:any=[];
  invoiceTab:any=[];
  item:string='';
  constructor(private estimateService:EstimatesService,private invoiceService:InvoicesService){}
  ngOnInit():void{
    this.getAllEstimates();
    this.getAllInvoices();
  }

  getAllEstimates(){
    this.estimateService.getAllEstimates().subscribe(
      (data)=>{
        console.log("Here estimates",data);
        this.estimateTab=data;
      }
    )
  }
  getAllInvoices(){
    this.invoiceService.getAllInvoices().subscribe(
      (response)=>{
        console.log("Here invoices",response);
        this.invoiceTab=response;
      }
    )
  }

}
