import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBv4jx_qJFfCYhAYVmvyjeGtiIRV1mO0Nk",
  authDomain: "fir-storage-2894d.firebaseapp.com",
  projectId: "fir-storage-2894d",
  storageBucket: "fir-storage-2894d.firebasestorage.app",
  messagingSenderId: "122547319371",
  appId: "1:122547319371:web:483eaf746e7d88056a13ce",
  measurementId: "G-DLXRBD9LHJ",
  databaseURL: "https://fir-storage-2894d-default-rtdb.firebaseio.com",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

export default app;