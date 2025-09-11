"use client";

import { useEffect } from "react";
import {
  CategoryList,
  Gallery,
  Header,
  ImageModal,
  ResultsInfo,
  SearchBar,
  ThemeToggle,
} from "@/components/ui";
import { useAppStore } from "@/stores/store";

export default function Page() {
  const searchTerm = useAppStore((s) => s.searchTerm);
  const getImages = useAppStore((s) => s.getImages);

  useEffect(() => {
    getImages(); 
  }, [getImages]);

  return (
    <main className="relative min-h-screen text-neutral-800 dark:text-neutral-100 px-6 py-12 transition-colors duration-500 bg-white/5 dark:bg-black/30 backdrop-blur-sm">
      <ThemeToggle />
      <Header />
      <SearchBar />
      <CategoryList />
      {searchTerm && <ResultsInfo />}
      <Gallery />
      
    </main>
  );
}
