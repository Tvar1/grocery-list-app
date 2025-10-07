import { Injectable } from '@angular/core';
import { auth, db } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { BehaviorSubject, Observable } from 'rxjs';
import { setDoc, doc } from 'firebase/firestore';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$: Observable<User | null> = this.userSubject.asObservable();

  constructor() {
    // Keep track of auth state
    onAuthStateChanged(auth, (user) => {
      this.userSubject.next(user);
      console.log('Auth state changed:', user?.uid || 'logged out');
    });
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async signup(email: string, password: string) {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, 'users', userCred.user.uid), {
      uid: userCred.user.uid,
      email: userCred.user.email,
    });

    return userCred;
  }

  logout() {
    return signOut(auth);
  }

  getCurrentUser() {
    return auth.currentUser;
  }
}
