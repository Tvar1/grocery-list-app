import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot, query, where, updateDoc, arrayUnion, or, getDocs } from 'firebase/firestore';
import { Observable, of } from 'rxjs';
import { db } from '../firebase';


interface UserDoc {
  uid: string;
  email: string;
}
@Injectable({ providedIn: 'root' })
export class ListService {
  private db = db;

   getLists(userId: string): Observable<any[]> {
     if (!userId) return of([]);
      return new Observable(sub => {
        const listsRef = collection(db, 'lists');
          const q = query(listsRef,
            or(
              where('ownerId', '==', userId),
              where('sharedWith', 'array-contains', userId)
                )

          );
        return onSnapshot(q, (snap: any) => {
          sub.next(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
        });

      });
    }

  addList(name: string, userId: string) {
      const listsRef = collection(db, 'lists');
      return addDoc(listsRef, {
        name,
        ownerId: userId,
        sharedWith: []
      });
    }

  getItems(listId: string): Observable<any[]> {
    return new Observable(sub => {
      const itemsRef = collection(this.db, `lists/${listId}/items`);
      return onSnapshot(itemsRef, (snap: any) => {
        sub.next(snap.docs.map((d: any) => ({ id: d.id, ...d.data() })));
      });
    });
  }

  addItem(listId: string, name: string) {
    const itemsRef = collection(this.db, `lists/${listId}/items`);
    return addDoc(itemsRef, { name });
  }

  removeItem(listId: string, itemId: string) {
    const itemRef = doc(this.db, `lists/${listId}/items/${itemId}`);
    return deleteDoc(itemRef);
  }

  getList(listId: string): Observable<any> {
    return new Observable(sub => {
      const listRef = doc(this.db, `lists/${listId}`);
      return onSnapshot(listRef, snap => {
        sub.next({ id: snap.id, ...snap.data() });
      });
    });
  }
async deleteList(listId: string) {
  const listRef = doc(this.db, `lists/${listId}`);
  await deleteDoc(listRef);
}

async shareList(listId: string, targetEmail: string) {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('email', '==', targetEmail));
  const snap = await getDocs(q);

  if (snap.empty) {
    alert('User not found.');
    return;
  }

  const targetUser = snap.docs[0].data() as UserDoc;
  const listRef = doc(db, `lists/${listId}`);

  await updateDoc(listRef, {
    sharedWith: arrayUnion(targetUser.uid)
  });

  console.log('Shared with', targetEmail);

}


}
