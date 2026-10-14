import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TrainingsService } from '../../services/trainings.service';

@Component({
  selector: 'app-view-training',
  imports: [],
  templateUrl: './view-training.component.html',
  styleUrl: './view-training.component.css'
})
export class ViewTrainingComponent {
  training:any={};
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private trainingService:TrainingsService){}
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getTrainingById();

  }
  viewTraining(){
    this.trainingService.getTrainingById(this.id).subscribe(
      {
        next:(response)=> {
          console.log("here training",response);
          
        },
        error:(err)=> {
          console.log("training not found",err);
          
        },
      }
    )
  }
  getTrainingById(){
    this.trainingService.getTrainingById(this.id).subscribe(
      (data)=>{
 this.training=data;
      }
    )
  }

}
