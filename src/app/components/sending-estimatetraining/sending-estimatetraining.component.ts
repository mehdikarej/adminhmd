import { Component } from '@angular/core';
import { EstimatesService } from '../../services/estimates.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sending-estimatetraining',
  imports: [CommonModule],
  templateUrl: './sending-estimatetraining.component.html',
  styleUrl: './sending-estimatetraining.component.css'
})
export class SendingEstimatetrainingComponent {
  estimationTabs: any = [];
  sendingEmail = false;
  constructor(private estimateService: EstimatesService) { }
  ngOnInit(): void {
    this.loadEstimate();
  }

  loadEstimate() {
    this.estimateService.getAllEstimates().subscribe(
      {
        next: (data) => {
          console.log("Here estimation", data);
          this.estimationTabs = data;

        },
        error(err) {
          console.log("Estimation not found", err);

        },
      }
    )
  }
  sendingEstimate(estimate: any): void {
     console.log('ESTIMATE REÇU :', estimate);
    const email = estimate.user?.email;
    if (!email) {
      console.log("L'adresse email du client est introuvable");
      return;
    }
    if (!estimate?.id) {
      console.error("L'identifiant du devis est introuvable", estimate);
      return;
    }
    this.sendingEmail = true;
    console.log("estimateId :", estimate.id);
    console.log("email :", email);
    this.estimateService.sendingEstimateByEmail(estimate.id, email).subscribe(
      {
        next: (response) => {
          console.log('Email envoyé:', response);
          alert(`Le devis a été envoyé à ${email}`);
          this.sendingEmail = false;

        },

        error: (err) => {
          console.error('Erreur lors de l’envoi:', err);
          alert('Erreur lors de l’envoi du devis.');
          this.sendingEmail = false;

        }
      }

    )
  }

}
