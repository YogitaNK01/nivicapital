import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Checkboxpage } from './checkboxpage';

describe('Checkboxpage', () => {
  let component: Checkboxpage;
  let fixture: ComponentFixture<Checkboxpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkboxpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Checkboxpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
