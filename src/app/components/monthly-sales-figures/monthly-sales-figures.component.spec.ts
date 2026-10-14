import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySalesFiguresComponent } from './monthly-sales-figures.component';

describe('MonthlySalesFiguresComponent', () => {
  let component: MonthlySalesFiguresComponent;
  let fixture: ComponentFixture<MonthlySalesFiguresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySalesFiguresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlySalesFiguresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
