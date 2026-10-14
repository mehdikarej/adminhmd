import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EstimateSelectionService {

   private selectedEstimate: any = null;

  setSelectedEstimate(estimate: any): void {
    this.selectedEstimate = estimate;
  }

  getSelectedEstimate(): any {
    return this.selectedEstimate;
  }
}
