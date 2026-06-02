import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDVZ0A4O_4sHBNIjp7wyyVruzz5EbJG8uY",
  authDomain: "mernai-7b451.firebaseapp.com",
  projectId: "mernai-7b451",
  storageBucket: "mernai-7b451.firebasestorage.app",
  messagingSenderId: "341394526506",
  appId: "1:341394526506:web:399a93cd4544cc61508e53",
  measurementId: "G-04DLWVEXQQ"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth, provider};