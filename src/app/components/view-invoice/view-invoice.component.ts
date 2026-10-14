import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InvoicesService } from '../../services/invoices.service';

@Component({
  selector: 'app-view-invoice',
  imports: [],
  templateUrl: './view-invoice.component.html',
  styleUrl: './view-invoice.component.css'
})
export class ViewInvoiceComponent {
  invoice:any={};
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private invoiceService:InvoicesService){}
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getInvoiceById();

  }
  viewInvoice(){
    this.invoiceService.getInvoiceById(this.id).subscribe(
      {
        next:(response)=> {
              console.log("Here invoice",response);
        
      },error:(err)=> {
        console.log("Invoice not found",err);
        
      },
    }
    )
  }
  getInvoiceById(){
    this.invoiceService.getInvoiceById(this.id).subscribe(
      (data)=>{
        this.invoice=data;
      }
    )
  }

}
