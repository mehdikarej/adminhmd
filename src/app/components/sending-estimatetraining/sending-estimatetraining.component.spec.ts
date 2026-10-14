import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendingEstimatetrainingComponent } from './sending-estimatetraining.component';

describe('SendingEstimatetrainingComponent', () => {
  let component: SendingEstimatetrainingComponent;
  let fixture: ComponentFixture<SendingEstimatetrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendingEstimatetrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendingEstimatetrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
