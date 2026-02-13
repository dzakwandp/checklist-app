import { defineStore } from "pinia";
import { collection, query, where, getDocs } from "firebase/firestore";

export const useAuthStore = defineStore("auth", () => {
  // Persist user state in a cookie for simple session management
  const user = useCookie<{ username: string; role: string } | null>(
    "auth_user",
    {
      maxAge: 60 * 60 * 24 * 7, // 1 week
    },
  );

  const loading = ref(false);
  const error = ref<string | null>(null);

  const { db } = useFirebase();

  const init = async () => {
    // No-op for now as useCookie handles restoration
    // Could validate token/session here if implementing tokens
  };

  const login = async (username: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      // Base64 encode password to match storage
      // In browser environment, use btoa
      const encodedPassword = btoa(password);

      const q = query(
        collection(db, "users"),
        where("username", "==", username),
        where("password", "==", encodedPassword),
      );

      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        throw new Error("Invalid username or password");
      }

      const userDoc = querySnapshot!.docs[0].data();

      // Set session
      user.value = {
        username: userDoc.username,
        role: userDoc.role,
      };
    } catch (e: any) {
      error.value = e.message;
      throw e;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    loading.value = true;
    try {
      user.value = null;
      navigateTo("/login");
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    loading,
    error,
    login,
    logout,
    init,
  };
});
