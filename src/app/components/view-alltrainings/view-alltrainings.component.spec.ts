import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAlltrainingsComponent } from './view-alltrainings.component';

describe('ViewAlltrainingsComponent', () => {
  let component: ViewAlltrainingsComponent;
  let fixture: ComponentFixture<ViewAlltrainingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAlltrainingsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAlltrainingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
