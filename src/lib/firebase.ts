// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA7nDJUIofs38qFu0FczDSQfLTIaumo9Nk",
  authDomain: "doctor-appointment-807b2.firebaseapp.com",
  databaseURL: "https://doctor-appointment-807b2.firebaseio.com",
  projectId: "doctor-appointment-807b2",
  storageBucket: "doctor-appointment-807b2.appspot.com",
  messagingSenderId: "117717807808",
  appId: "1:117717807808:web:0e0c63668d1db4e780f325"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
