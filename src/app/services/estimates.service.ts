import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstimatesService {
estimatesURL:string="http://localhost:9000/api/estimates";
  constructor(private httpClient:HttpClient) { }

  addEstimate(estimate:any){
    return this.httpClient.post<any>(this.estimatesURL,estimate);
  }
  getEstimateById(id:any){
    return this.httpClient.get<any>(`${this.estimatesURL}/${id}`)
  }
  editEstimate(id:any,obj:any){
    return this.httpClient.put<any>(`${this.estimatesURL}/${id}`,obj);
  }
  deleteEstimate(id:any){
    return this.httpClient.delete<any>(this.estimatesURL+"/"+id);
  }
  sendingEstimateByEmail(estimateId:number,email:string):Observable<string>{
    return this.httpClient.post(`${this.estimatesURL}/send-email`,{estimateId:estimateId,email:email},{responseType:'text'});
  }
  getMyEstimate(){
    return this.httpClient.get<any>(`${this.estimatesURL}/myEstimate`);
  }
  getAllEstimates(){
    return this.httpClient.get<any>(this.estimatesURL);
  }
}
