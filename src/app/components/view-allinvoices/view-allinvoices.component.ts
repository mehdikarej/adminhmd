import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { InvoicesService } from '../../services/invoices.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-view-allinvoices',
  imports: [CommonModule],
  templateUrl: './view-allinvoices.component.html',
  styleUrl: './view-allinvoices.component.css'
})
export class ViewAllinvoicesComponent {
  invoiceTab:any=[];
  constructor(private invoiceService:InvoicesService,private router:Router){}
  ngOnInit():void{
    this.getAllInvoice();
  }

  getAllInvoice(){
    this.invoiceService.getAllInvoices().subscribe(
      (data)=>{
        console.log("Here invoices",data);
        this.invoiceTab=data;
      }
    )
  }
  viewInvoice(id:any){
    this.router.navigate(['viewInvoice/'+id]);
  }
  deleteInvoice(id:any){
    this.invoiceService.deleteInvoice(id).subscribe(
      {
        next:(response)=> {
          console.log("Invoice deleted with success",response);
          this.getAllInvoice();
          
        },
        error:(err)=> {
          console.log("Invoice not deleted",err);
          
        },
      }
    )
  }
}