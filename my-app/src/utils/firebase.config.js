import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
const firebaseConfig = {
  apiKey: "AIzaSyCpKO-5F0ErJ2qLcJ6UzKI7CBYuvhtgZeI",
  authDomain: "movie-app-dfba9.firebaseapp.com",
  projectId: "movie-app-dfba9",
  storageBucket: "movie-app-dfba9.firebasestorage.app",
  messagingSenderId: "326046434631",
  appId: "1:326046434631:web:15387165551387b4287862",
  measurementId: "G-1LZD8GS2BK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const firebaseAuth=getAuth(app)