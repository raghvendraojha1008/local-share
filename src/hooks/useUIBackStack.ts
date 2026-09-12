import { create } from "zustand";

interface UIBackStackState {
  imageViewerOpen: boolean;
  closeImageViewer: () => void;

  dialogStack: string[];       // each dialog gets an ID
  pushDialog: (id: string) => void;
  popDialog: (id: string) => void;

  sheetStack: string[];
  pushSheet: (id: string) => void;
  popSheet: (id: string) => void;
}

export const useUIBackStack = create<UIBackStackState>((set, get) => ({
  imageViewerOpen: false,
  closeImageViewer: () => set({ imageViewerOpen: false }),

  dialogStack: [],
  pushDialog: (id) =>
    set({ dialogStack: [...get().dialogStack, id] }),
  popDialog: (id) =>
    set({ dialogStack: get().dialogStack.filter(d => d !== id) }),

  sheetStack: [],
  pushSheet: (id) =>
    set({ sheetStack: [...get().sheetStack, id] }),
  popSheet: (id) =>
    set({ sheetStack: get().sheetStack.filter(s => s !== id) }),
}));
