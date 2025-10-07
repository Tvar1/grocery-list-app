import { Component, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonRefresher, IonRefresherContent, IonList, IonItem,
  IonButton, IonButtons, AlertController
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { ListService } from '../services/list.service';
import { Observable } from 'rxjs';
import { RouterModule, Router } from '@angular/router';
import { auth, db } from '../firebase';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonRefresher, IonRefresherContent, IonList, IonItem,
    IonButton, IonButtons,
  ],
})
export class HomePage {
  lists$!: Observable<any[]>;
  private listService = inject(ListService);
  private alertCtrl = inject(AlertController);
  constructor(
      private auth: AuthService,
      private router: Router
    ) {}

  ngOnInit() {
  this.auth.user$.subscribe(user => {
    if (!user) {
      console.warn('User not logged in — redirecting to login');
      this.router.navigateByUrl('/login', { replaceUrl: true });
      return;
    }
    this.lists$ = this.listService.getLists(user.uid);
  });
}

async logout() {
    try {
      await this.auth.logout();
      console.log('Logged out');
      this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err) {
      console.error('Logout failed', err);
    }
  }

  async createList(name: string = 'New List') {
  const user = this.auth.getCurrentUser();
  if (!user) {
    console.error("No user signed in!");
    return;
  }
    const alert = await this.alertCtrl.create({
        header: 'New List',
        inputs: [{ name: 'name', type: 'text', placeholder: 'List name' }],
        buttons: [
          { text: 'Cancel', role: 'cancel' },
          {
            text: 'Create',
            handler: async (data) => {
              if (user?.uid) {
                await this.listService.addList(data.name, user.uid);
              }

            },
          },
        ],
      });

      await alert.present();
}


  async refresh(event: any) {
    console.log('Refreshing lists...');
      setTimeout(() => {
      event.target.complete();
    }, 1000);
  }

}



