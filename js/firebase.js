import {initializeApp} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const config = {
  apiKey: "AIzaSyByFRmw0kCLcfrHfdTRE-GSlYmOh2Kg5JY",
  authDomain: "party-hub-d45d4.firebaseapp.com",
  projectId: "party-hub-d45d4",
  storageBucket: "party-hub-d45d4.firebasestorage.app",
  messagingSenderId: "906609073544",
  appId: "1:906609073544:web:6ffd23dd107f8ed34bae3d"
};

export const configured = true;
const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
