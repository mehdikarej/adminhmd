import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainingsService } from '../../services/trainings.service';
import { Router } from '@angular/router';
import { EstimateSelectionService } from '../../services/estimate-selection.service';


@Component({
  selector: 'app-training-clients',
  imports: [CommonModule],
  templateUrl: './training-clients.component.html',
  styleUrl: './training-clients.component.css'
})
export class TrainingClientsComponent implements OnInit {
  estimatesTab: any = [];

  constructor(private trainingService: TrainingsService,private estimateSelectionServive:EstimateSelectionService, private router: Router
  ) { }

  ngOnInit(): void {
    this.getSelectedTrainings();
  }
  getSelectedTrainings() {
    this.trainingService.getSelectedTrainings().subscribe(
      (data) => {
        console.log("Here selectedEstimates ", data);
        this.estimatesTab = data;
      }
    )
  }
  selectEstimate(estimate: any): void {

  this.estimateSelectionServive.setSelectedEstimate(estimate);

  console.log('Estimate sélectionnée:', estimate);
   this.router.navigate(['/addEstimate', estimate.id]);
}
 

}










