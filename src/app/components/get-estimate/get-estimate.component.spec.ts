import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetEstimateComponent } from './get-estimate.component';

describe('GetEstimateComponent', () => {
  let component: GetEstimateComponent;
  let fixture: ComponentFixture<GetEstimateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetEstimateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetEstimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
