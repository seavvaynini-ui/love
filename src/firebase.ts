// src/firebase.ts

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBYwe1IlI87MlPl9LCly7PUfi8yitcwkVo",
  authDomain: "techofactory.firebaseapp.com",
  projectId: "techofactory",
  storageBucket: "techofactory.firebasestorage.app",
  messagingSenderId: "508872939000",
  appId: "1:508872939000:web:69697d27a3cc5e017eb20d",
  measurementId: "G-VTNMG9R72S"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);