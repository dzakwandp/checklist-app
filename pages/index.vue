<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import GroupCard from "~/components/checklist/GroupCard.vue";

const { groups, init, addGroup } = useChecklist();

onMounted(() => {
  init();
});

const isAddModalOpen = ref(false);
const newGroupTitle = ref("");
const newGroupDescription = ref("");
const newGroupColor = ref("bg-blue-500");
const searchQuery = ref("");

const colors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-teal-500",
  "bg-indigo-600",
  "bg-fuchsia-600",
];

const filteredGroups = computed(() => {
  if (!searchQuery.value.trim()) return groups.value;
  const query = searchQuery.value.toLowerCase();
  return groups.value.filter((group) =>
    group.title.toLowerCase().includes(query),
  );
});

const handleCreateGroup = () => {
  if (!newGroupTitle.value.trim()) return;
  addGroup(newGroupTitle.value, newGroupColor.value, newGroupDescription.value);
  isAddModalOpen.value = false;
  newGroupTitle.value = "";
  newGroupDescription.value = "";
  newGroupColor.value = "bg-blue-500";
};
</script>

<template>
  <div class="h-full overflow-y-auto px-4 py-8 w-full">
    <div class="max-w-7xl mx-auto">
      <!-- Action Bar -->
      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-100">My Lists</h2>
          <p class="text-gray-400 text-sm mt-1">
            Manage your daily tasks efficiently
          </p>
        </div>

        <div class="flex items-center gap-3 w-full md:w-auto">
          <!-- Search Input -->
          <div class="relative flex-1 md:flex-initial">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search lists..."
              class="w-full md:w-64 bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block pl-10 p-2.5 outline-none transition-all placeholder-gray-500" />
            <div
              class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                class="w-4 h-4 text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20">
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </div>
          </div>

          <button
            @click="isAddModalOpen = true"
            class="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 font-medium whitespace-nowrap">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clip-rule="evenodd" />
            </svg>
            New Group
          </button>
        </div>
      </div>

      <!-- Grid -->
      <div
        v-if="filteredGroups.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start pb-20">
        <GroupCard
          v-for="group in filteredGroups"
          :key="group.id"
          :group="group" />
      </div>

      <!-- Empty State -->
      <div v-else-if="groups.length > 0" class="text-center py-20">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-gray-800 text-gray-500 rounded-full mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-200 mb-1">
          No matching lists
        </h3>
        <p class="text-gray-400">
          Try checking your spelling or create a new list.
        </p>
      </div>

      <div
        v-else
        class="text-center py-20 bg-gray-800 rounded-2xl border-2 border-dashed border-gray-700">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-gray-700 text-blue-400 rounded-full mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-200 mb-1">No lists yet</h3>
        <p class="text-gray-400 mb-6 max-w-sm mx-auto">
          Get started by creating your first checklist group to organize your
          tasks.
        </p>
        <button
          @click="isAddModalOpen = true"
          class="text-blue-400 font-medium hover:text-blue-300 hover:underline">
          Create a new list
        </button>
      </div>

      <!-- Modal -->
      <div
        v-if="isAddModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          @click="isAddModalOpen = false"></div>
        <div
          class="relative bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-gray-700">
          <div class="mb-5">
            <h3 class="text-xl font-bold text-gray-100">Create New List</h3>
            <p class="text-sm text-gray-400">
              Give your list a name and pick a color.
            </p>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1"
                >List Name</label
              >
              <input
                v-model="newGroupTitle"
                type="text"
                placeholder="e.g., Weekly Groceries"
                class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-white placeholder-gray-500"
                autofocus
                @keyup.enter="handleCreateGroup" />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1"
                >Description (Optional)</label
              >
              <input
                v-model="newGroupDescription"
                type="text"
                placeholder="Briefly describe this list..."
                class="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-white placeholder-gray-500"
                @keyup.enter="handleCreateGroup" />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2"
                >Color Theme</label
              >
              <div class="flex flex-wrap gap-3">
                <button
                  v-for="color in colors"
                  :key="color"
                  @click="newGroupColor = color"
                  class="w-8 h-8 rounded-full transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-600"
                  :class="[
                    color,
                    newGroupColor === color
                      ? 'ring-2 ring-offset-2 ring-gray-400 scale-110'
                      : '',
                  ]">
                  <span
                    v-if="newGroupColor === color"
                    class="flex items-center justify-center h-full text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor">
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div class="mt-8 flex justify-end gap-3">
            <button
              @click="isAddModalOpen = false"
              class="px-5 py-2 mobile-touch-area rounded-lg text-gray-300 font-medium hover:bg-gray-700 transition-colors">
              Cancel
            </button>
            <button
              @click="handleCreateGroup"
              class="px-5 py-2 mobile-touch-area rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-md hover:shadow-lg transition-all">
              Create List
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Basic fade/zoom animation helper classes (mocking Tailwind Animate) */
.animate-in {
  animation: enter 0.2s ease-out;
}
@keyframes enter {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
