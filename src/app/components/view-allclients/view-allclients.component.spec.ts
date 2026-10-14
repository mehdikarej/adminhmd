import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllclientsComponent } from './view-allclients.component';

describe('ViewAllclientsComponent', () => {
  let component: ViewAllclientsComponent;
  let fixture: ComponentFixture<ViewAllclientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllclientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllclientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
