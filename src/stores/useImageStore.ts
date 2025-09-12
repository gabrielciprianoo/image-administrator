import { StateCreator } from "zustand";
import { fetchImages, fetchMoreImages } from "@/services/imageService";
import type { Image } from "@/schemas/";

export interface ImageSlice {
  images: Image[];
  loading: boolean;
  page: number;
  searchTerm: string;
  selectedCategory: string;
  activeQuery: string;
  setSearchTerm: (term: string) => void;
  setCategory: (category: string) => void;
  clearFilters: () => void;
  getImages: (term?: string) => Promise<void>;
  loadMore: () => Promise<void>;
}

export const createImageSlice: StateCreator<ImageSlice> = (set, get) => ({
  images: [],
  loading: false,
  page: 1,
  searchTerm: "",
  selectedCategory: "",
  activeQuery: "",

  setSearchTerm: (term) => {
    const { selectedCategory } = get();
    if(selectedCategory){
      set({ activeQuery: ""})
    }
    
    set({ searchTerm: term})
  },

  setCategory: (category) => {
    const { selectedCategory } = get();
    if (selectedCategory === category) {
      set({ selectedCategory: "", activeQuery: "" });
      return;
    }
    set({ selectedCategory: category, searchTerm: "", activeQuery: category });
  },

  clearFilters: () =>
    set({ searchTerm: "", selectedCategory: "", activeQuery: "" }),

  getImages: async (term) => {
    set({ loading: true, page: 1 });
    try {
      let query = term;
      if (term) {
        set({ selectedCategory: "", activeQuery: term }); 
      } else {
        query = get().searchTerm || get().selectedCategory;
        set({ activeQuery: query || "" });
      }

      const data = await fetchImages(query);
      set({ images: data });
    } finally {
      set({ loading: false });
    }
  },

  loadMore: async () => {
  set({ loading: true });
  try {
    const { searchTerm, selectedCategory, page, images, activeQuery } = get();
    const query = activeQuery || searchTerm || selectedCategory;
    const data = await fetchMoreImages(query, page + 1);

    
    const existingIds = new Set(images.map((img) => img.id));
    const filtered = data.filter((img: Image) => !existingIds.has(img.id));

    set({ images: [...images, ...filtered], page: page + 1 });
  } finally {
    set({ loading: false });
  }
},

});
