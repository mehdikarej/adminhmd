import { Component } from '@angular/core';
import { InvoicesService } from '../../services/invoices.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoice',
  imports: [CommonModule],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.css'
})
export class InvoiceComponent {
  invoice:any={};
  constructor(private invoiceService:InvoicesService,private activatedRoute:ActivatedRoute){}
  ngOnInit():void{
    const id=this.activatedRoute.snapshot.params['id'];
    if(id){
      this.invoiceService.getInvoiceById(Number(id)).subscribe(
       {
        next:(response)=> {
          console.log("Here Invoice",response);
          this.invoice=response;
          
        },
        error:(err)=> {
          console.log("Erreur creation",err);
          
        },
       }
      )
    }
  }
   printInvoice(): void {

    window.print();

  }
 

}
