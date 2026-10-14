import { Component } from '@angular/core';
import { InvoicesService } from '../../services/invoices.service';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
interface MonthlyRevenue {
  month: number;
  revenue: number;
}

@Component({
  selector: 'app-monthly-sales-figures',
  imports: [CommonModule],
  templateUrl: './monthly-sales-figures.component.html',
  styleUrl: './monthly-sales-figures.component.css'
})
export class MonthlySalesFiguresComponent {
  monthlyRevenue:MonthlyRevenue[]=[];
  months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];
constructor(private invoiceService:InvoicesService){}
ngOnInit():void{
  this.getRevenue();
}
 getRevenue(): void {
    const year = new Date().getFullYear();

    const requests = this.months.map((_, index) =>
      this.invoiceService.getMonthlyRevenue(year, index + 1)
    );

    forkJoin(requests).subscribe({
      next: (revenues) => {
        this.monthlyRevenue = revenues.map((revenue, index) => ({
          month: index + 1,
          revenue: Number(revenue) || 0
        }));
      },
      error: (error) => {
        console.error('Erreur récupération CA mensuel', error);
      }
    });
  }
getBarHeight(revenue: number): number {

  if (!this.monthlyRevenue.length) {
    return 0;
  }

  const maxRevenue = Math.max(
    ...this.monthlyRevenue.map(x => x.revenue)
  );

  if (maxRevenue === 0) {
    return 0;
  }

  return (revenue / maxRevenue) * 100;
}


}
