import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'


const firebaseConfig = {
  apiKey: "AIzaSyBNelNQ4zWpX0BfbHy8Dxq0IwY4Wmx7ONo",
  authDomain: "subscriptions-dc067.firebaseapp.com",
  projectId: "subscriptions-dc067",
  storageBucket: "subscriptions-dc067.firebasestorage.app",
  messagingSenderId: "113688019256",
  appId: "1:113688019256:web:1a26032cb5626cb71381cd"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
