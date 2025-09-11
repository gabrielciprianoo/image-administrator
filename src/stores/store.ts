
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createImageSlice, ImageSlice } from "./useImageStore";
import { createModalSlice, ModalSlice } from "./useModalStore";

type StoreState = ImageSlice  & ModalSlice;

export const useAppStore = create<StoreState>()(
  devtools((...a) => ({
    ...createImageSlice(...a),
    ...createModalSlice(...a),
  }), { name: "AppStore" }) 
);
