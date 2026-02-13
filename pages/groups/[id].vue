<script setup lang="ts">
import { computed, ref, onMounted } from "vue";

const route = useRoute();
const router = useRouter();
const { groups, init, addTask, toggleTask, removeTask, removeGroup } =
  useChecklist();

const groupId = route.params.id as string;
const newTaskText = ref("");

onMounted(() => {
  if (groups.value.length === 0) {
    init();
  }
});

const group = computed(() => groups.value.find((g) => g.id === groupId));

const progress = computed(() => {
  if (!group.value || group.value.items.length === 0) return 0;
  const completed = group.value.items.filter((t) => t.completed).length;
  return Math.round((completed / group.value.items.length) * 100);
});

const addNewTask = () => {
  if (!newTaskText.value.trim() || !group.value) return;
  addTask(group.value.id, newTaskText.value);
  newTaskText.value = "";
};

const handleDeleteGroup = () => {
  if (confirm("Are you sure you want to delete this list?")) {
    removeGroup(groupId);
    router.push("/");
  }
};
</script>

<template>
  <div v-if="group" class="mx-auto w-full h-full flex flex-col py-6 px-4">
    <!-- Header Area (Fixed) -->
    <div class="flex-none">
      <div class="mb-4 flex items-center justify-between">
        <button
          @click="router.push('/')"
          class="flex items-center text-gray-400 hover:text-white transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <button
          @click="handleDeleteGroup"
          class="text-red-400 hover:text-red-300 transition-colors text-sm font-medium">
          Delete List
        </button>
      </div>

      <!-- Title Card -->
      <div :class="[group.color, 'rounded-2xl p-6 mb-6 shadow-lg text-white']">
        <h1 class="text-3xl font-bold mb-2">{{ group.title }}</h1>
        <p v-if="group.description" class="text-white/80 mb-4">
          {{ group.description }}
        </p>
        <div class="flex items-center justify-between text-sm opacity-90">
          <span>{{ group.items.length }} Tasks</span>
          <span>{{ progress }}% Complete</span>
        </div>

        <!-- Progress Bar -->
        <div class="w-full bg-black/20 rounded-full h-2 mt-4 overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-500 ease-out bg-white/80"
            :style="{ width: progress + '%' }"></div>
        </div>
      </div>

      <!-- Add Task Input -->
      <div class="mb-4 relative">
        <input
          v-model="newTaskText"
          @keyup.enter="addNewTask"
          type="text"
          placeholder="Add a new task..."
          class="w-full bg-gray-800 text-gray-200 text-lg px-6 py-4 rounded-xl shadow-md border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all placeholder-gray-500 pr-12"
          autofocus />
        <button
          @click="addNewTask"
          :disabled="!newTaskText.trim()"
          class="absolute right-3 top-3 p-2 text-blue-400 hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            viewBox="0 0 20 20"
            fill="currentColor">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
              clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Task List (Scrollable) -->
    <div class="flex-1 overflow-y-auto space-y-1.5 pr-2 custom-scrollbar">
      <div
        v-for="task in group.items"
        :key="task.id"
        class="bg-gray-800 rounded-lg p-2.5 flex items-center shadow-sm border border-gray-700 group hover:border-gray-600 transition-colors">
        <label
          class="flex items-center gap-3 cursor-pointer flex-1 select-none">
          <div class="relative">
            <input
              type="checkbox"
              :checked="task.completed"
              @change="toggleTask(group.id, task.id)"
              class="sr-only peer" />
            <div
              class="w-5 h-5 border-2 border-gray-600 rounded peer-checked:bg-blue-500 peer-checked:border-blue-500 peer-focus:ring-2 peer-focus:ring-blue-500/50 transition-colors bg-gray-700/50"></div>
            <svg
              class="w-3.5 h-3.5 text-white absolute top-0.5 left-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="3"
                d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span
            :class="[
              'text-base transition-all duration-200',
              task.completed ? 'text-gray-500 line-through' : 'text-gray-200',
            ]">
            {{ task.text }}
          </span>
        </label>

        <button
          @click="removeTask(group.id, task.id)"
          class="text-gray-600 hover:text-red-400 p-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all rounded-lg hover:bg-gray-700/50">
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

      <div v-if="group.items.length === 0" class="text-center py-10 opacity-50">
        <p class="text-gray-400">No tasks yet. Start by adding one above!</p>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-20">
    <div
      class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
    <p class="text-gray-400">Loading list...</p>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #4b5563;
  border-radius: 20px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: #6b7280;
}
</style>
