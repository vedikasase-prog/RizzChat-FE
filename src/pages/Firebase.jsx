// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvqEMZIVkz_XypVYTpW1m5ioScS9K_mFI",
  authDomain: "auth-3-4-2006.firebaseapp.com",
  projectId: "auth-3-4-2006",
  storageBucket: "auth-3-4-2006.firebasestorage.app",
  messagingSenderId: "932110294014",
  appId: "1:932110294014:web:fd65413db3ee7d27b5beaf",
  measurementId: "G-0NHTMVNP3G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;