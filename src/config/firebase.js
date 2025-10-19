import { initializeApp } from "firebase/app";
import { getAuth,signInWithEmailAndPassword, createUserWithEmailAndPassword,onAuthStateChanged ,signOut } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAFzFQO2G_YPZkA7COf97a9mbFNQKIrTeE",
  authDomain: "ideafyapp-2bae1.firebaseapp.com",
  projectId: "ideafyapp-2bae1",
  storageBucket: "ideafyapp-2bae1.firebasestorage.app",
  messagingSenderId: "977761835903",
  appId: "1:977761835903:web:d489900e5163972eae984a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth,createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged ,signOut }