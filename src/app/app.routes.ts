import { Routes } from '@angular/router';
import { Index } from './components/index';
import { Customer } from './components/customer/customer';
import { Login } from './components/login/login';
import { Systemdesign } from './components/systemdesign/systemdesign';
import { Loanoperation } from './components/loanoperation/loanoperation';
import { Buttons } from './components/systemdesign/buttons/buttons';
import { Charts } from './components/systemdesign/charts/charts';
import { Checkbox } from './components/systemdesign/checkbox/checkbox';
import { Dropdown } from 'bootstrap';
import { Inputfield } from './components/systemdesign/inputfield/inputfield';
import { Radiobuttons } from './components/systemdesign/radiobuttons/radiobuttons';
import { Buttonspage } from './components/systemdesign/buttonspage/buttonspage';
import { Chartspage } from './components/systemdesign/chartspage/chartspage';
import { Checkboxpage } from './components/systemdesign/checkboxpage/checkboxpage';
import { Dropdownpage } from './components/systemdesign/dropdownpage/dropdownpage';
import { Inputfieldpage } from './components/systemdesign/inputfieldpage/inputfieldpage';
import { Radiobuttonspage } from './components/systemdesign/radiobuttonspage/radiobuttonspage';
import { Uploadbtnpage } from './components/systemdesign/uploadbtnpage/uploadbtnpage';

export const routes: Routes = [

  { path: 'login', component: Login },
  { path: '', component: Systemdesign,
    children: [
      // { path: '', redirectTo: 'button', pathMatch: 'full' },
      { path: 'button', component: Buttonspage },
      { path: 'charts', component: Chartspage },
       { path: 'checkbox', component: Checkboxpage },
      { path: 'dropdown', component: Dropdownpage },
       { path: 'inputfield', component: Inputfieldpage },
      { path: 'radiobuttons', component: Radiobuttonspage },
      { path: 'uploadbuttons', component: Uploadbtnpage },



    ]
   },
  {
    path: 'index',
    component: Index,
    children: [
      { path: '', redirectTo: 'customer-management', pathMatch: 'full' },
      { path: 'customer', component: Customer },
      { path: 'loan-operations', component: Loanoperation },


    ]
  },
];
