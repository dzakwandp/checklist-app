import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import dotenv from "dotenv";
import path from "path";

// Load env vars
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

console.log("Initializing Firebase with project:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const username = process.argv[2] || "admin";
const password = process.argv[3] || "password123";

// Base64 encode password
const encodedPassword = Buffer.from(password).toString("base64");

console.log(`Seeding user: ${username}`);

const seed = async () => {
  try {
    // Check if user exists
    const q = query(collection(db, "users"), where("username", "==", username));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      console.log(`User ${username} already exists.`);
      process.exit(0);
    }

    // Create user
    const docRef = await addDoc(collection(db, "users"), {
      username,
      password: encodedPassword,
      role: "admin",
      createdAt: Date.now(),
    });

    console.log(`Successfully created user with ID: ${docRef.id}`);
    process.exit(0);
  } catch (e) {
    console.error("Error seeding user:", e);
    process.exit(1);
  }
};

seed();
