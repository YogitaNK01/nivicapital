import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Buttonspage } from './buttonspage';

describe('Buttonspage', () => {
  let component: Buttonspage;
  let fixture: ComponentFixture<Buttonspage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Buttonspage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Buttonspage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
