import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAQMonEkCk629nS1lT6sz2NXUTg49vNgZg",
    authDomain: "react-chat-daca1.firebaseapp.com",
    projectId: "react-chat-daca1",
    storageBucket: "react-chat-daca1.appspot.com",
    messagingSenderId: "775852209405",
    appId: "1:775852209405:web:43297181a3420cc7ccfa94",
    measurementId: "G-XVT4H1QDJY"
  };
  
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);