import { StateCreator } from "zustand";
import type { Image } from "@/schemas/";

export interface ModalSlice {
  selectedImage: Image | null;
  openModal: (image: Image) => void;
  closeModal: () => void;
}

export const createModalSlice: StateCreator<ModalSlice> = (set) => ({
  selectedImage: null,
  openModal: (image) => set({ selectedImage: image }),
  closeModal: () => set({ selectedImage: null }),
});
