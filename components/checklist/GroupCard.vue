<script setup lang="ts">
import type { ChecklistGroup } from "~/types";
import { computed } from "vue";

const props = defineProps<{
  group: ChecklistGroup;
}>();

const { removeGroup, toggleFavorite } = useChecklist();

const progress = computed(() => {
  if (props.group.items.length === 0) return 0;
  const completed = props.group.items.filter((t) => t.completed).length;
  return Math.round((completed / props.group.items.length) * 100);
});

const handleToggleFavorite = (e: Event) => {
  e.preventDefault(); // Prevent navigation
  e.stopPropagation();
  toggleFavorite(props.group.id);
};

const deleteGroup = (e: Event) => {
  e.preventDefault(); // Prevent navigation
  e.stopPropagation();
  if (confirm("Are you sure you want to delete this group?")) {
    removeGroup(props.group.id);
  }
};
</script>

<template>
  <NuxtLink
    :to="`/groups/${group.id}`"
    class="block bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden hover:shadow-xl hover:border-gray-600 transition-all duration-300 group cursor-pointer relative top-0 hover:-top-1">
    <!-- Heavy styled color bar/header -->
    <div :class="[group.color, 'h-3 w-full']"></div>

    <div class="p-6">
      <div class="flex justify-between items-start mb-2">
        <h3
          class="font-bold text-xl text-gray-100 tracking-wide group-hover:text-blue-400 transition-colors">
          {{ group.title }}
        </h3>
        <div class="flex items-center gap-1 -mt-2 -mr-2">
          <button
            @click="handleToggleFavorite"
            class="p-1.5 rounded-lg hover:bg-gray-700/50 transition-colors"
            :class="
              group.isFavorite
                ? 'text-yellow-400'
                : 'text-gray-500 hover:text-yellow-400'
            ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              :fill="group.isFavorite ? 'currentColor' : 'none'"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
          <button
            @click="deleteGroup"
            class="text-gray-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-gray-700/50 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <p
        v-if="group.description"
        class="text-sm text-gray-400 mb-4 line-clamp-2">
        {{ group.description }}
      </p>

      <div class="flex justify-between items-end">
        <div>
          <div class="text-3xl font-bold text-white mb-1">
            {{ group.items.length }}
          </div>
          <div
            class="text-xs text-gray-400 font-medium uppercase tracking-wider">
            Tasks
          </div>
        </div>

        <div class="text-right">
          <div class="text-2xl font-bold text-gray-200 mb-1">
            {{ progress }}%
          </div>
          <div
            class="text-xs text-gray-400 font-medium uppercase tracking-wider">
            Done
          </div>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="w-full bg-gray-700 rounded-full h-1.5 mt-5 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500 ease-out"
          :class="[progress === 100 ? 'bg-green-500' : 'bg-blue-500']"
          :style="{ width: progress + '%' }"></div>
      </div>
    </div>
  </NuxtLink>
</template>
