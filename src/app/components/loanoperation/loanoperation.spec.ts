import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loanoperation } from './loanoperation';

describe('Loanoperation', () => {
  let component: Loanoperation;
  let fixture: ComponentFixture<Loanoperation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loanoperation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loanoperation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
