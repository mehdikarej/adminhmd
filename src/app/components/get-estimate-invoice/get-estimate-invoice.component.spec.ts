import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetEstimateInvoiceComponent } from './get-estimate-invoice.component';

describe('GetEstimateInvoiceComponent', () => {
  let component: GetEstimateInvoiceComponent;
  let fixture: ComponentFixture<GetEstimateInvoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetEstimateInvoiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetEstimateInvoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
