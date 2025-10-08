import { Component } from '@angular/core';
import { Dropdown,DropdownOption } from '../dropdown/dropdown';

@Component({
  selector: 'app-dropdownpage',
  imports: [Dropdown],
  templateUrl: './dropdownpage.html',
  styleUrl: './dropdownpage.css'
})
export class Dropdownpage {
 selectedOption: string = '';
  myOptions: DropdownOption[] = [
    { label: 'Download in .PDF', value: 'pdf', icon: '/assets/images/icons/note.svg' },
    { label: 'Download in .Excel', value: 'excel', icon: '/assets/images/icons/note.svg' },
    { label: 'Download in .JSON', value: 'json', icon: '/assets/images/icons/note.svg' },
    { label: 'Others', value: 'others', icon: '/assets/images/icons/note.svg' }
  ];


  selectedOption2: string = '';
  myOptions2: DropdownOption[] = [
    { label: 'Loan', value: 'pdf', icon: '/assets/images/icons/note.svg' },
    { label: 'Forex', value: 'excel', icon: '/assets/images/icons/note.svg' },
    { label: 'Insurance', value: 'json', icon: '/assets/images/icons/note.svg' },
    { label: 'Others', value: 'others', icon: '/assets/images/icons/note.svg' }
  ];

  selectedOption3: string = '';
  largeOptions: DropdownOption[] = Array.from({ length: 50 }).map((_, i) => ({
    label: `Option ${i + 1}`,
    value: `option_${i + 1}`
  }));

  selectedOption4: string = '';
  largeOptionsdata: DropdownOption[] = Array.from({ length: 50 }).map((_, i) => ({
    label: `Option ${i + 1}`,
    value: `option_${i + 1}`
  }));

  onSelectionChange(value: string) {
    console.log('Selected:1', value);
  }

  onSelectionChange2(value: string) {
    console.log('Selected:2', value);
  }
  onSelectionChange3(value: string) {
    console.log('Selected:3', value);
  }
  onSelectionChange4(value: string) {
    console.log('Selected:4', value);
  }

}
