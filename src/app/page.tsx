"use client";

import { useState, useEffect } from "react";
import {
  PhotoIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  BugAntIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import {
  CategoryList,
  Gallery,
  Header,
  ImageModal,
  ResultsInfo,
  SearchBar,
  ThemeToggle,
} from "@/components/ui";

export default function Page() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any | null>(null);

  const categories = [
    { name: "Naturaleza", icon: PhotoIcon },
    { name: "Tecnología", icon: ComputerDesktopIcon },
    { name: "Personas", icon: UserCircleIcon },
    { name: "Animales", icon: BugAntIcon },
    { name: "Arquitectura", icon: BuildingOfficeIcon },
    { name: "Viajes", icon: GlobeAltIcon },
  ];

  const fetchImages = async (term?: string) => {
    setLoading(true);
    try {
      const url = term
        ? `https://api.unsplash.com/search/photos?query=${term}&per_page=20&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_KEY}`
        : `https://api.unsplash.com/photos/random?count=20&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      setImages(term ? data.results : data);
    } catch (err) {
      console.error("Error cargando imágenes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleSearch = () => {
    if (!query) return;
    setSearchTerm(query);
    fetchImages(query);
  };

  const handleCategory = (name: string) => {
    setSearchTerm(name);
    setQuery("");
    fetchImages(name);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setQuery("");
    fetchImages();
  };

  const handleDownload = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <main className="relative min-h-screen text-neutral-800 dark:text-neutral-100 px-6 py-12 transition-colors duration-500 bg-white/5 dark:bg-black/30 backdrop-blur-sm">
      <ThemeToggle />

      <Header />

      <SearchBar
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
      />

      <CategoryList categories={categories} handleCategory={handleCategory} />

      {searchTerm && (
        <ResultsInfo searchTerm={searchTerm} clearSearch={clearSearch} />
      )}

      <Gallery
        images={images}
        loading={loading}
        onSelect={(img: any) => setSelectedImage(img)}
      />

      <ImageModal
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
        handleDownload={handleDownload}
      />
    </main>
  );
}
