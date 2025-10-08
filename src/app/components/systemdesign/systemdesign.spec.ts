import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Systemdesign } from './systemdesign';

describe('Systemdesign', () => {
  let component: Systemdesign;
  let fixture: ComponentFixture<Systemdesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Systemdesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Systemdesign);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
