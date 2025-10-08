import { Component } from '@angular/core';
import { Checkbox } from '../checkbox/checkbox';

@Component({
  selector: 'app-checkboxpage',
  imports: [Checkbox],
  templateUrl: './checkboxpage.html',
  styleUrl: './checkboxpage.css'
})
export class Checkboxpage {
isChecked: boolean = false;
  isCheckedDefault = false;
  isCheckedChecked = true;

  onCheckboxChange(value: boolean, label: string) {
    console.log(label, value);
    // Update local state if you want two-way binding
    if (label === 'Default') this.isCheckedDefault = value;
    if (label === 'Checked') this.isCheckedChecked = value;
  }


  checkselectedOption = 'option2';
}
