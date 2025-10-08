import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Buttons } from '../systemdesign/buttons/buttons';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,Buttons],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
 loginData = {
    username: '',
    password: '',
    rememberMe: false
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form Data:', this.loginData);
      alert('Login Successful!');
    }
  }
}
