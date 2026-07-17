import { create } from "zustand";

interface ToastStore {
  visible: boolean;
  productName: string;
  showToast: (productName: string) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  visible: false,
  productName: "",
  showToast: (productName) => set({ visible: true, productName }),
  hideToast: () => set({ visible: false }),
}));
