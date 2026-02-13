export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore();

  // Wait for auth to initialize
  if (authStore.loading) {
    // Ideally we'd wait here, but middleware is sync-ish.
    // Best practice is to await init in a plugin or app.vue, but for now:
    // We can rely on client-side redirect if not authenticated.
  }

  // Redirect to login if not authenticated and trying to access protected route
  // Allow access to login page
  if (!authStore.user && to.path !== "/login") {
    return navigateTo("/login");
  }

  // Redirect to home if authenticated and trying to access login
  if (authStore.user && to.path === "/login") {
    return navigateTo("/");
  }
});
