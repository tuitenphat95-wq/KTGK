import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Config của bạn - đã đúng
const firebaseConfig = {
  apiKey: "AIzaSyB2MsOsz4ipaWCv96aYgTlNbCIpIsW2O_I",
  authDomain: "ktgk-f3e95.firebaseapp.com",
  projectId: "ktgk-f3e95",
  storageBucket: "ktgk-f3e95.firebasestorage.app",
  messagingSenderId: "718061712932",
  appId: "1:718061712932:web:3dfbc999b8a59bc75a8ab1",
  measurementId: "G-M1BREH997V",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
