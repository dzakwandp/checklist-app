<script setup lang="ts">
import { ref } from "vue";

const authStore = useAuthStore();
const username = ref("");
const password = ref("");
const error = ref<string | null>(null);

const handleLogin = async () => {
  if (!username.value || !password.value) return;

  try {
    error.value = null;
    await authStore.login(username.value, password.value);
    navigateTo("/");
  } catch (e: any) {
    error.value = "Invalid username or password";
  }
};
</script>

<template>
  <div class="h-full flex items-center justify-center bg-gray-900 px-4">
    <div
      class="max-w-md w-full bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700">
      <div class="text-center mb-8">
        <div
          class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
          ✓
        </div>
        <h2 class="text-3xl font-bold text-white">Welcome Back</h2>
        <p class="text-gray-400 mt-2">Sign in to your account</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div
          v-if="error"
          class="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm text-center">
          {{ error }}
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2"
            >Username</label
          >
          <input
            v-model="username"
            type="text"
            required
            class="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-white placeholder-gray-500"
            placeholder="admin" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2"
            >Password</label
          >
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-white placeholder-gray-500"
            placeholder="••••••••" />
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          {{ authStore.loading ? "Signing in..." : "Sign In" }}
        </button>
      </form>
    </div>
  </div>
</template>
