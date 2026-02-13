export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  description?: string;
  isFavorite?: boolean;
  color: string; // e.g., 'bg-red-500' or hex
  items: ChecklistItem[];
  createdAt: number;
}
