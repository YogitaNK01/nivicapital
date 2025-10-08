import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inputfieldpage } from './inputfieldpage';

describe('Inputfieldpage', () => {
  let component: Inputfieldpage;
  let fixture: ComponentFixture<Inputfieldpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inputfieldpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Inputfieldpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
