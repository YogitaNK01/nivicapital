import { Component } from '@angular/core';
import { Radiobuttons } from '../radiobuttons/radiobuttons';

@Component({
  selector: 'app-radiobuttonspage',
  imports: [Radiobuttons],
  templateUrl: './radiobuttonspage.html',
  styleUrl: './radiobuttonspage.css'
})
export class Radiobuttonspage {
isChecked: boolean = false;
  isCheckedDefault = false;
  isCheckedChecked = true;




  checkselectedOption = 'option2';
}
