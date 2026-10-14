import { Component } from '@angular/core';
import { TrainingsService } from '../../services/trainings.service';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-add-training',
  imports: [FormsModule],
  templateUrl: './add-training.component.html',
  styleUrl: './add-training.component.css'
})
export class AddTrainingComponent {
  training:any={}
  constructor(private trainingService:TrainingsService){}
  ngOnInit():void{}

  addTraining(){
    this.trainingService.addTraining(this.training).subscribe((res)=>{
      console.log("Here response from BE",res);
      
    })
  }

}
