import { create } from "zustand";

const useAppStore = create((set) => ({
  theme: "light",
  isLightTheme: true,
  toggleTheme: () =>
    set((state: { theme: string; isLightTheme: boolean }) => ({
      isLightTheme: !state.isLightTheme,
      theme: state.isLightTheme ? "dark" : "light",
    })),
}));

export default useAppStore;
