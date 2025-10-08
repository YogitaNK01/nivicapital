import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chartspage } from './chartspage';

describe('Chartspage', () => {
  let component: Chartspage;
  let fixture: ComponentFixture<Chartspage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chartspage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chartspage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
