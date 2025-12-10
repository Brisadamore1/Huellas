// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAf1Y8Vwqd-QMM7Gwv17E1JUoWOcbxXf1I",
  authDomain: "huellas-1f2c7.firebaseapp.com",
  projectId: "huellas-1f2c7",
  storageBucket: "huellas-1f2c7.firebasestorage.app",
  messagingSenderId: "97448149748",
  appId: "1:97448149748:web:f0b730dfd59b70164914a1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
console.log(app);
console.log(auth);