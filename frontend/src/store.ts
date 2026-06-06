import { create } from "zustand";

interface Post {
  id: number;
  store_name: string;
  created_at: string;
  content_markdown: string;
  status: string;
}

interface AppState {
  isLoading: boolean;
  error: string | null;
  currentPost: Post | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentPost: (post: Post | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isLoading: false,
  error: null,
  currentPost: null,
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  setCurrentPost: (post) => set({ currentPost: post }),
}));
