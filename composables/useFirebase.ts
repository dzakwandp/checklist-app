import { initializeApp, getApps } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Replace with your actual Firebase configuration
// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

export const useFirebase = () => {
  const config = useRuntimeConfig();

  const firebaseConfig = {
    apiKey: config.public.firebaseApiKey,
    authDomain: config.public.firebaseAuthDomain,
    projectId: config.public.firebaseProjectId,
    storageBucket: config.public.firebaseStorageBucket,
    messagingSenderId: config.public.firebaseMessagingSenderId,
    appId: config.public.firebaseAppId,
  };

  if (!firebaseConfig.apiKey) {
    console.warn(
      "Firebase API Key is missing. Check your .env file and nuxt.config.ts.",
    );
  }

  // Initialize Firebase (Singleton pattern)
  try {
    const apps = getApps();
    const app = apps.length > 0 ? apps[0]! : initializeApp(firebaseConfig);

    // ... (rest remains same)
    const db = getFirestore(app);
    const auth = getAuth(app);

    return {
      db,
      auth,
      collection,
      getDocs,
      addDoc,
      updateDoc,
      deleteDoc,
      doc,
      onSnapshot,
    };
  } catch (e) {
    console.error("Error initializing Firebase:", e);
    throw e;
  }
};
