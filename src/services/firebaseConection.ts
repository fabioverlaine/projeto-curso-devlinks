

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDTaGa2BCVja6rQy3c8SNRSgDYAJoWDl7I",
  authDomain: "reactlinks-dbc66.firebaseapp.com",
  projectId: "reactlinks-dbc66",
  storageBucket: "reactlinks-dbc66.firebasestorage.app",
  messagingSenderId: "841125923952",
  appId: "1:841125923952:web:28c9c1c19b5cb73752b8b5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };