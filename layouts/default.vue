<script setup lang="ts">
const authStore = useAuthStore();

const handleLogout = async () => {
  await authStore.logout();
};
</script>

<template>
  <div
    class="h-screen bg-gray-900 text-gray-100 font-sans flex flex-col overflow-hidden">
    <header
      class="bg-gray-800 border-b border-gray-700 shadow-sm flex-none z-10 transition-colors duration-200">
      <div
        class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center w-full">
        <div class="flex items-center space-x-8">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <div
              class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              ✓
            </div>
            <span
              class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
              Checklist App
            </span>
          </NuxtLink>

          <div
            v-if="authStore.user"
            class="hidden md:flex items-center space-x-6">
            <NuxtLink
              to="/"
              class="text-sm font-medium transition-colors hover:text-white"
              active-class="text-white"
              :class="$route.path === '/' ? 'text-white' : 'text-gray-400'">
              Dashboard
            </NuxtLink>
            <NuxtLink
              to="/favorites"
              class="text-sm font-medium transition-colors hover:text-white"
              active-class="text-white"
              :class="
                $route.path === '/favorites' ? 'text-white' : 'text-gray-400'
              ">
              Favorites
            </NuxtLink>
          </div>
        </div>
        <nav v-if="authStore.user" class="flex items-center gap-4">
          <NuxtLink
            to="/favorites"
            class="text-gray-400 hover:text-yellow-400 md:hidden"
            title="Favorites">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </NuxtLink>
          <span class="text-sm text-gray-400 hidden sm:inline">{{
            authStore.user.username
          }}</span>
          <button
            @click="handleLogout"
            class="p-2 rounded-full hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
            title="Sign Out">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
    <main class="flex-1 min-h-0 flex flex-col w-full relative">
      <slot />
    </main>
  </div>
</template>

<style>
body {
  @apply antialiased;
}
</style>
