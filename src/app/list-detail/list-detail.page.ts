import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonBackButton, IonItem, IonButton, IonButtons, AlertController } from '@ionic/angular/standalone';
import { ListService } from '../services/list.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-list-detail',
  templateUrl: './list-detail.page.html',
  styleUrls: ['./list-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonBackButton,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonButton, IonButtons
  ],
})
export class ListDetailPage {
  private route = inject(ActivatedRoute);
  private listService = inject(ListService);
  private alertCtrl = inject(AlertController);

  listId: string;
  ownerId?: string;
  sharedWith: string[] = [];
  list$: Observable<any>;
  items$: Observable<any[]>;

  constructor() {
    this.listId = this.route.snapshot.paramMap.get('id')!;
    this.list$ = this.listService.getList(this.listId);
    this.items$ = this.listService.getItems(this.listId);
  }

  async addItem() {
    const alert = await this.alertCtrl.create({
      header: 'New Item',
      inputs: [{ name: 'name', type: 'text', placeholder: 'Item name' }],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Add',
          handler: (data) => {
            if (data.name) {
              this.listService.addItem(this.listId, data.name);
            }
          }
        }
      ]
    });
    await alert.present();
  }
async deleteList() {
  const alert = await this.alertCtrl.create({
    header: 'Delete List',
    message: 'Are you sure you want to delete this list?',
    buttons: [
      { text: 'Cancel', role: 'cancel' },
      {
        text: 'Delete',
        role: 'destructive',
        handler: async () => {
          await this.listService.deleteList(this.listId);
          history.back();
        }
      }
    ]
  });
  await alert.present();
}

async shareList() {
  const alert = await this.alertCtrl.create({
    header: 'Share List',
    message: 'Enter the email of the person you want to share this list with.',
    inputs: [{ name: 'email', type: 'email', placeholder: 'example@email.com' }],
    buttons: [
      { text: 'Cancel', role: 'cancel' },
      {
        text: 'Share',
        handler: async (data) => {
          if (data.email) {
            await this.listService.shareList(this.listId, data.email);
          }
        }
      }
    ]
  });
  await alert.present();
}

  removeItem(itemId: string) {
    this.listService.removeItem(this.listId, itemId);
  }
}
