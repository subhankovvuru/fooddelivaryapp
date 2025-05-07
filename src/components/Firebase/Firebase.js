// import { initializeApp } from "firebase/app";
// import {getAuth} from "firebase/auth"


// const firebaseConfig = {
//   apiKey: "AIzaSyD1g2GsAx88TtzOOmh9QbvZXFWtlK6N1b8",
//   authDomain: "food-delivary-app-c7184.firebaseapp.com",
//   projectId: "food-delivary-app-c7184",
//   storageBucket: "food-delivary-app-c7184.firebasestorage.app",
//   messagingSenderId: "198308625977",
//   appId: "1:198308625977:web:fb874aeda036564e92d7e8",
//   measurementId: "G-1X9BN2LRSV"
// };

// const app = initializeApp(firebaseConfig);
// export const authentication = getAuth(app)






import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getDatabase} from 'firebase/database'

const firebaseConfig = {
  apiKey: "AIzaSyD1g2GsAx88TtzOOmh9QbvZXFWtlK6N1b8",
  authDomain: "food-delivary-app-c7184.firebaseapp.com",
  projectId: "food-delivary-app-c7184",
  storageBucket: "food-delivary-app-c7184.firebasestorage.app",
  messagingSenderId: "198308625977",
  appId: "1:198308625977:web:fb874aeda036564e92d7e8",
  measurementId: "G-1X9BN2LRSV"
};
const app = initializeApp(firebaseConfig);
 export const author = getAuth(app)
 export const db = getDatabase(app)
