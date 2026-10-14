import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
export interface MonthlyRevenue {
  month: number;
  revenue: number;
}

@Injectable({
  providedIn: 'root'
})
export class InvoicesService {
invoicesURL:string="http://localhost:9000/api/invoices";
  constructor(private httpClient:HttpClient) { }

  addInvoice(obj:any){
      console.log("URL AVANT POST =", this.invoicesURL);
  console.log("DATA AVANT POST =", obj);
    return this.httpClient.post<any>(this.invoicesURL,obj);
  }
  editInvoice(id:any,obj:any){
    return this.httpClient.put<any>(`${this.invoicesURL}/${id}`,obj);
  }
  getInvoiceById(id:any){
    return this.httpClient.get<any>(`${this.invoicesURL}/${id}`);
  }
  deleteInvoice(id:any){
    return this.httpClient.delete<any>(`${this.invoicesURL}/${id}`);
  }
  getMyInvoice(){
    return this.httpClient.get<any>(`${this.invoicesURL}/myInvoice`);
  }
  getMonthlyRevenue(year:number,month:number){
    return this.httpClient.get<any>(`${this.invoicesURL}/monthlyRevenue/${year}/${month}`);

  }
   getMonthlyRevenueByYear(year:number){
    return this.httpClient.get<MonthlyRevenue[]>(`${this.invoicesURL}/monthlyRevenueByYear/${year}`);

  }
  getAllInvoices(){
    return this.httpClient.get<any>(this.invoicesURL);
  }
}
