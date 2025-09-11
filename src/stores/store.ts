
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createImageSlice, ImageSlice } from "./useImageStore";
import { createFavoriteSlice, FavoriteSlice } from "./useFavoriteStore";
import { createModalSlice, ModalSlice } from "./useModalStore";

type StoreState = ImageSlice & FavoriteSlice & ModalSlice;

export const useAppStore = create<StoreState>()(
  devtools((...a) => ({
    ...createImageSlice(...a),
    ...createFavoriteSlice(...a),
    ...createModalSlice(...a),
  }), { name: "AppStore" }) 
);
