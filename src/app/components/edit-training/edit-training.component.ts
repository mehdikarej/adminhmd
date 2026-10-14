import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TrainingsService } from '../../services/trainings.service';

@Component({
  selector: 'app-edit-training',
  imports: [FormsModule],
  templateUrl: './edit-training.component.html',
  styleUrl: './edit-training.component.css'
})
export class EditTrainingComponent {
  training:any={}
  id:any;
  constructor(private activatedRoute:ActivatedRoute,private trainingService:TrainingsService,private router:Router){ }
  ngOnInit():void{
    this.id=this.activatedRoute.snapshot.params['id'];
    this.getTrainingById();

  }
  editTraining(){
    this.trainingService.editTraining(this.id,this.training).subscribe(
      {
        next:(response)=> {
          console.log("Training is updated",response);
          this.router.navigate(['/viewAllTrainings']); 
        },error:(err)=> {
          console.log("Training not updated",err);
          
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
