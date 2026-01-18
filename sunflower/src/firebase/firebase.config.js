// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNKDKS2zL9_c7jmIqCeT8BJ8UM4goGtD0",
  authDomain: "sunflower-8ffcd.firebaseapp.com",
  projectId: "sunflower-8ffcd",
  storageBucket: "sunflower-8ffcd.firebasestorage.app",
  messagingSenderId: "559758003093",
  appId: "1:559758003093:web:9aa18119b59a0f5244849c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)