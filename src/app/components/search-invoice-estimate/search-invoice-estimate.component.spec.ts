import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchInvoiceEstimateComponent } from './search-invoice-estimate.component';

describe('SearchInvoiceEstimateComponent', () => {
  let component: SearchInvoiceEstimateComponent;
  let fixture: ComponentFixture<SearchInvoiceEstimateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchInvoiceEstimateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchInvoiceEstimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
