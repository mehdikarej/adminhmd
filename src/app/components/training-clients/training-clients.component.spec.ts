import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingClientsComponent } from './training-clients.component';

describe('TrainingClientsComponent', () => {
  let component: TrainingClientsComponent;
  let fixture: ComponentFixture<TrainingClientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingClientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
