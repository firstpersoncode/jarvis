import { create } from "zustand";

export const useGlobalStore = create((set, get) => ({
  theme: "dark",

  initialTheme: () => {
    const currTheme = localStorage.getItem("theme") || "dark";
    set({ theme: currTheme });
  },

  toggleTheme: () => {
    const currTheme = get().theme === "dark" ? "light" : "dark";
    set({ theme: currTheme });
    localStorage.setItem("theme", currTheme);
  },
}));

export default useGlobalStore;
