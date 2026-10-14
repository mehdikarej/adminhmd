import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
  export interface Training {
  id: number;
  name: string;
  description: string;
  timming: string;
}
@Injectable({
  providedIn: 'root'
})
export class TrainingsService {
  trainingURL:string="http://localhost:9000/api/trainings";
  constructor(private httpClient:HttpClient) { }
 
    selectTraining(trainingId:number){
    return this.httpClient.post<any>(`${this.trainingURL}/selectTraining/${trainingId}`,{});
  }
  getSelectedTrainings():Observable<Training[]>{
    return this.httpClient.get<Training[]>(`${this.trainingURL}/selectedTrainings`);

  }
  addTraining(data:any){
    return this.httpClient.post<any>(this.trainingURL,data);
  }
  getTrainingById(id:number){
    return this.httpClient.get<any>(`${this.trainingURL}/training/${id}`);
  }
  editTraining(id:any,data:any){
    return this.httpClient.put<any>(`${this.trainingURL}/${id}`,data)
  }
  deleteTraining(id:any){
    return this.httpClient.delete<any>(`${this.trainingURL}/${id}`)
  }
  getAllTraining(){
    return this.httpClient.get<any>(this.trainingURL);
  }
}
