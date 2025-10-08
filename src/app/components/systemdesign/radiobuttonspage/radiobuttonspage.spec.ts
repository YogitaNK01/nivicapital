import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Radiobuttonspage } from './radiobuttonspage';

describe('Radiobuttonspage', () => {
  let component: Radiobuttonspage;
  let fixture: ComponentFixture<Radiobuttonspage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Radiobuttonspage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Radiobuttonspage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
