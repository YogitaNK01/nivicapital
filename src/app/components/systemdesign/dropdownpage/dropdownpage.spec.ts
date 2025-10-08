import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dropdownpage } from './dropdownpage';

describe('Dropdownpage', () => {
  let component: Dropdownpage;
  let fixture: ComponentFixture<Dropdownpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dropdownpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dropdownpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
