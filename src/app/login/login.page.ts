import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { IonInput, IonItem, IonList, IonButton, IonText, IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class LoginPage {
  email = '';
  password = '';
  errorMessage = '';

  setNativeFocus(event: Event) {
      const input = (event.target as HTMLElement).querySelector('input');
      input?.focus();
    }

  constructor(private auth: AuthService, private router: Router) {
    console.log('LoginPage loaded');
  }

  async login() {
    try {
      const userCred = await this.auth.login(this.email, this.password);
      console.log('Logged in:', userCred.user.uid);
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (err: any) {
      console.error('Login failed', err);
      this.errorMessage = err.message || 'Signup failed';
    }
  }

  async signup() {
    try {
      const userCred = await this.auth.signup(this.email, this.password);
      console.log('Signed up:', userCred.user.uid);
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (err: any) {
      console.error('Signup failed', err);
      this.errorMessage = err.message || 'Signup failed';
    }
  }
}
