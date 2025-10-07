import { getAuth, initializeAuth, indexedDBLocalPersistence } from 'firebase/auth';
import { initializeApp } from 'firebase/app';
import { Capacitor } from '@capacitor/core';
import { getFirestore } from 'firebase/firestore';



const firebaseConfig = {
  apiKey: "AIzaSyBrc6Vp2M2sOnsF_0jNDBC2SuLpJtSGcN8",
  authDomain: "grocery-list-9831a.firebaseapp.com",
  projectId: "grocery-list-9831a",
  storageBucket: "grocery-list-9831a.firebasestorage.app",
  messagingSenderId: "913951355006",
  appId: "1:913951355006:web:04416754004c65c070e82f"
  };
const app = initializeApp(firebaseConfig);

export const auth = Capacitor.isNativePlatform()
  ? initializeAuth(app, { persistence: indexedDBLocalPersistence })
  : getAuth(app);

export const db = getFirestore(app);
