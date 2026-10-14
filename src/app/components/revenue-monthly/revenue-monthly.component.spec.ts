import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueMonthlyComponent } from './revenue-monthly.component';

describe('RevenueMonthlyComponent', () => {
  let component: RevenueMonthlyComponent;
  let fixture: ComponentFixture<RevenueMonthlyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueMonthlyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueMonthlyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
