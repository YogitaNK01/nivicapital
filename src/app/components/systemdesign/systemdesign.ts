import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { Buttons } from './buttons/buttons';
import { Inputfield } from './inputfield/inputfield';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormsModule, Validators } from '@angular/forms';
import { Dropdown, DropdownOption } from './dropdown/dropdown';
import { Checkbox } from './checkbox/checkbox';
import { Radiobuttons } from './radiobuttons/radiobuttons';
import { Charts } from './charts/charts';
import { RouterModule } from '@angular/router';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  expanded?: boolean;
}


@Component({

  selector: 'app-systemdesign',
  imports: [RouterModule,CommonModule ],
  standalone: true,
  templateUrl: './systemdesign.html',
  styleUrls: ['./systemdesign.scss']
})
export class Systemdesign  {

  


  //================================sidemenu for system design===============================================

  sidebarOpen = true;

  menuItems: MenuItem[] = [
    { icon: '⚙️', label: 'Buttons', route: '/button', expanded: false },
    { icon: '⚙️', label: 'Inputfield', route: '/inputfield', expanded: false },
    { icon: '⚙️', label: 'Charts', route: '/charts', expanded: false },
    { icon: '⚙️', label: 'Dropdown', route: '/dropdown', expanded: false },
    { icon: '⚙️', label: 'Checkbox', route: '/checkbox', expanded: false },
    { icon: '⚙️', label: 'Radio Buttons', route: '/radiobuttons', expanded: false },
    { icon: '⚙️', label: 'Upload Buttons', route: '/uploadbuttons', expanded: false },

  ];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleMenuItem(item: MenuItem) {
    if (item.expanded !== undefined) {
      item.expanded = !item.expanded;
    }
  }
  


}
