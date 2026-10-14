import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { InvoicesService } from '../../services/invoices.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-invoice',
  imports: [CommonModule],
  templateUrl: './add-invoice.component.html',
  styleUrl: './add-invoice.component.css'
})
export class AddInvoiceComponent {
   estimateTab:any=[];
  estimate:any={};
  constructor(private estimateService:EstimatesService,private invoiceService:InvoicesService,
    private activatedRoute:ActivatedRoute,private router:Router){}
  ngOnInit():void{
    this.getAllEstimate();
    const id=this.activatedRoute.snapshot.params['id'];
    if(id){
      this.estimateService.getEstimateById(Number(id)).subscribe(
        {next:(data)=> {
          this.estimate=data;
          
        },
      error:(err)=> {
        console.log("Erreur recuperation estimation",err);
        
      },}
      )
    }

  }

getAllEstimate(){
  this.estimateService.getAllEstimates().subscribe(
    {
      next:(response)=>{
        console.log("Here estimates",response);
        this.estimateTab=response; 
      },
      error:(err)=> {
        console.log("Estimates not found",err);
        
      },
    }
  )
}
addInvoice(estim:any):void{
 
  const data={
    estimateId:estim.id,
    userId:estim.user.id,
   
  }
  this.invoiceService.addInvoice(data).subscribe(
    {next:(response)=> {
      console.log("Invoice added with success",response);
       alert(
          "Facture créée avec succès : " +
          response.invoiceNumber
        );
        this.router.navigate(['/invoice',response.id]);
      
    },
  error:(err)=> {
    console.log("Erreur to add",err);
    
  },}
  )
}


}




