import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAlHkhM8_VA-OmEZTVnNIBKf0O97DWBmks",
  authDomain: "healthcare-1ff3c.firebaseapp.com",
  projectId: "healthcare-1ff3c",
  storageBucket: "healthcare-1ff3c.firebasestorage.app",
  messagingSenderId: "453708030055",
  appId: "1:453708030055:web:8f06ac216b0fea53a6f4c2",
  measurementId: "G-PJ67DM0828"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
