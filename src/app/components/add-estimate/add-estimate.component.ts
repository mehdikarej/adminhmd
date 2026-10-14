import { Component, OnInit } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TrainingsService } from '../../services/trainings.service';
import { EstimateSelectionService } from '../../services/estimate-selection.service';

@Component({
  selector: 'app-add-estimate',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-estimate.component.html',
  styleUrl: './add-estimate.component.css'
})
export class AddEstimateComponent implements OnInit {
  training: any = {}
  selectedEstimate: any = null;
  estimate: any = {
    trainingId:null,
    userId:null,
    priceHT:null,
    tva:null,
    priceTTC:null
  };
  constructor(private trainingService: TrainingsService, private estimateService: EstimatesService, private estimateSelectionService: EstimateSelectionService, private router: Router, private activatedRoute: ActivatedRoute) { }
  ngOnInit(): void {
    this.selectedEstimate = this.estimateSelectionService.getSelectedEstimate();
    console.log("eEstimate selectionnée", this.selectedEstimate);
    const id = this.activatedRoute.snapshot.params['id'];
    if (id) {

      this.trainingService.getTrainingById(Number(id)).subscribe({
        next: (data) => {

          this.training = data;
          this.estimate.trainingId=data.id;
          if (this.selectedEstimate) {
            this.estimate.userId = this.selectedEstimate.userId;
          }
        },
        error: (err) => {
          console.error(
            'Erreur récupération training:',
            err
          );
        }
      });
    }
  }
calculateTTC(): void {

  const ht = Number(this.estimate.priceHT);
  const tva = Number(this.estimate.tva);

  console.log('HT:', ht);
  console.log('TVA:', tva);

  if (
    this.estimate.priceHT !== null &&
    this.estimate.priceHT !== '' &&
    this.estimate.tva !== null &&
    this.estimate.tva !== '' &&
    !isNaN(ht) &&
    !isNaN(tva)
  ) {

    this.estimate.priceTTC =
      Number((ht * (1 + tva / 100)).toFixed(2));

    console.log('TTC:', this.estimate.priceTTC);

  } else {

    this.estimate.priceTTC = null;
  }
}


  addEstimate() {
   ;
    const data = {
  trainingId: this.estimate.trainingId,
  userId: this.estimate.userId,
  priceHT: Number(this.estimate.priceHT),
  tva: Number(this.estimate.tva),
};
   
 
    this.estimateService.addEstimate(data).subscribe(
      
      {
        next: (response) => {
          console.log("Estimate ajouter avec success",response)
        },
        error(err) {
          console.log("Erreur lors d'ajout l'estiamte", err);
        },
      }
    )
  }
}