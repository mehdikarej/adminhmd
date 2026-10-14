import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllinvoicesComponent } from './view-allinvoices.component';

describe('ViewAllinvoicesComponent', () => {
  let component: ViewAllinvoicesComponent;
  let fixture: ComponentFixture<ViewAllinvoicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllinvoicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllinvoicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
