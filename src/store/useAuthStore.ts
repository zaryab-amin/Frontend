import { create } from "zustand";

type AuthState = {
  isVerified: boolean;
  setVerified: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isVerified: false,
  setVerified: (value) => set({ isVerified: value }),
}));
