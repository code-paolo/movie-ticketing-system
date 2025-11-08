import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme =
  | "midnight"
  | "cinema"
  | "teal"
  | "sunset"
  | "ocean"
  | "forest"
  | "rose";

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "midnight",
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute("data-theme", theme);
      },
    }),
    {
      name: "booktix-theme",
      onRehydrateStorage: () => (state) => {
        if (state) {
          document.documentElement.setAttribute("data-theme", state.theme);
        }
      },
    }
  )
);
