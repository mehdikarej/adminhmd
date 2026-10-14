import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewInvoicesEstimatesComponent } from './view-invoices-estimates.component';

describe('ViewInvoicesEstimatesComponent', () => {
  let component: ViewInvoicesEstimatesComponent;
  let fixture: ComponentFixture<ViewInvoicesEstimatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewInvoicesEstimatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewInvoicesEstimatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
