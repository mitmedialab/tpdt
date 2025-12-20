// src/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeFirestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD-wogfY7kGtOOBgC1solrVXRd2D6WyUU0",
  authDomain: "prg-tpdt.firebaseapp.com",
  projectId: "prg-tpdt",
  storageBucket: "prg-tpdt.appspot.com",
  messagingSenderId: "83283088840",
  appId: "1:83283088840:web:9649f7ebc7f3b482501cfd",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Use a global flag so Vite hot-reloads don't re-initialize Firestore
if (!globalThis.__TPDT_DB__) {
  globalThis.__TPDT_DB__ = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true,
    ignoreUndefinedProperties: true,
  });
}

export const db = globalThis.__TPDT_DB__;