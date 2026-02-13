<script setup lang="ts">
const authStore = useAuthStore();
onMounted(() => {
  authStore.init();
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
