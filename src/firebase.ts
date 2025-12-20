// src/firebase.ts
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

// Guard against re-initialization across HMR
declare global {
  // eslint-disable-next-line no-var
  var __TPDT_FIRESTORE_READY__: boolean | undefined;
}

let db;
if (!globalThis.__TPDT_FIRESTORE_READY__) {
  // First (and only) time: set desired settings
  db = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true,
    ignoreUndefinedProperties: true,
  });
  globalThis.__TPDT_FIRESTORE_READY__ = true;
} else {
  // On subsequent loads, just get the existing instance
  db = getFirestore(app);
}

export { db };