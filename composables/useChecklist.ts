import type { ChecklistGroup, ChecklistItem } from "~/types";

export const useChecklist = () => {
  const groups = useState<ChecklistGroup[]>("checklist-groups", () => []);
  const loading = useState<boolean>("checklist-loading", () => false);
  const error = useState<string | null>("checklist-error", () => null);

  const { db, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } =
    useFirebase();

  // Load initial data (Realtime listener)
  const init = () => {
    loading.value = true;

    try {
      const q = collection(db, "groups");
      onSnapshot(
        q,
        (snapshot) => {
          groups.value = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }) as ChecklistGroup)
            .sort((a, b) => a.createdAt - b.createdAt);
          loading.value = false;
        },
        (err) => {
          console.error("Firestore error:", err);
          error.value = "Failed to connect to database.";
          loading.value = false;
        },
      );
    } catch (e: any) {
      console.error("Init exception:", e);
      error.value = e.message;
      loading.value = false;
    }
  };

  const addGroup = async (
    title: string,
    color: string,
    description: string = "",
  ) => {
    const newGroup = {
      title,
      description,
      color,
      items: [],
      createdAt: Date.now(),
    };

    try {
      await addDoc(collection(db, "groups"), newGroup);
    } catch (e) {
      console.error("Error adding group", e);
    }
  };

  const removeGroup = async (id: string) => {
    try {
      await deleteDoc(doc(db, "groups", id));
    } catch (e) {
      console.error("Error removing group", e);
    }
  };

  const addTask = async (groupId: string, text: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (group) {
      const newTask: ChecklistItem = {
        id: Date.now().toString(),
        text,
        completed: false,
        createdAt: Date.now(),
      };

      const groupRef = doc(db, "groups", groupId);
      const updatedItems = [...group.items, newTask];

      try {
        await updateDoc(groupRef, { items: updatedItems });
      } catch (e) {
        console.error("Error adding task", e);
      }
    }
  };

  const toggleTask = async (groupId: string, taskId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (group) {
      const updatedItems = group.items.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t,
      );

      const groupRef = doc(db, "groups", groupId);
      try {
        await updateDoc(groupRef, { items: updatedItems });
      } catch (e) {
        console.error("Error toggling task", e);
      }
    }
  };

  const removeTask = async (groupId: string, taskId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (group) {
      const updatedItems = group.items.filter((t) => t.id !== taskId);
      const groupRef = doc(db, "groups", groupId);
      try {
        await updateDoc(groupRef, { items: updatedItems });
      } catch (e) {
        console.error("Error removing task", e);
      }
    }
  };

  const toggleFavorite = async (groupId: string) => {
    const group = groups.value.find((g) => g.id === groupId);
    if (group) {
      const newStatus = !group.isFavorite;
      // Optimistic update
      group.isFavorite = newStatus;

      const groupRef = doc(db, "groups", groupId);
      try {
        await updateDoc(groupRef, { isFavorite: newStatus });
      } catch (e) {
        console.error("Error toggling favorite", e);
        // Revert on error
        group.isFavorite = !newStatus;
      }
    }
  };

  return {
    groups,
    loading,
    error,
    init,
    addGroup,
    removeGroup,
    addTask,
    toggleTask,
    removeTask,
    toggleFavorite,
  };
};
