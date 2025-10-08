import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Buttons } from '../buttons/buttons';

@Component({
  selector: 'app-buttonspage',
  imports: [CommonModule,Buttons],
  templateUrl: './buttonspage.html',
  styleUrl: './buttonspage.scss'
})
export class Buttonspage {

}
