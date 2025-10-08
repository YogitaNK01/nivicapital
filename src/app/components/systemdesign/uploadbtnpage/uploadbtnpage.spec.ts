import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Uploadbtnpage } from './uploadbtnpage';

describe('Uploadbtnpage', () => {
  let component: Uploadbtnpage;
  let fixture: ComponentFixture<Uploadbtnpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uploadbtnpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Uploadbtnpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
