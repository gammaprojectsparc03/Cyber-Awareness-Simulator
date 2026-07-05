import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

 const firebaseConfig = {
    apiKey: "AIzaSyB4gr-ZlGQYoEprQ6g3yMahYj0_nbPkTmc",
    authDomain: "cyber-awareness-simulato-1d7f7.firebaseapp.com",
    projectId: "cyber-awareness-simulato-1d7f7",
    storageBucket: "cyber-awareness-simulato-1d7f7.firebasestorage.app",
    messagingSenderId: "675835721990",
    appId: "1:675835721990:web:a12aa4d0a425724697c687",
    measurementId: "G-6ZYF71DS7N"
  };

const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;