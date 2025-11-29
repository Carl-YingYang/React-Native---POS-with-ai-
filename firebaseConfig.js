import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration (paste the config from Step 2)
const firebaseConfig = {
  apiKey: "AIzaSyCXDp_rHeD2FdgUDAEpWRgEmaEke-E7cnI",
  authDomain: "rnativepos.firebaseapp.com",
  projectId: "rnativepos",
  storageBucket: "rnativepos.firebasestorage.app",
  messagingSenderId: "718581053545",
  appId: "1:718581053545:web:f1e7ff5741ed9d30eb4af8"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);
export const db = getFirestore(app);