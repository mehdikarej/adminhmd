import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllestimatesComponent } from './view-allestimates.component';

describe('ViewAllestimatesComponent', () => {
  let component: ViewAllestimatesComponent;
  let fixture: ComponentFixture<ViewAllestimatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllestimatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllestimatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
