// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaYspy12LY24BZwxAO8gqHFKhdR9_zv2Q",
  authDomain: "cs2project-f9003.firebaseapp.com",
  projectId: "cs2project-f9003",
  storageBucket: "cs2project-f9003.firebasestorage.app",
  messagingSenderId: "345463631670",
  appId: "1:345463631670:web:ee944d6a2b51f70ebe0d97",
  measurementId: "G-8077DVD0Q5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

