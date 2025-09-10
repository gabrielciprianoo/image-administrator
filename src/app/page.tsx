"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  MagnifyingGlassIcon,
  PhotoIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  BugAntIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  XMarkIcon,
  HeartIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassPlusIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";

export default function Page() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any | null>(null);

  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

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

  // 👇 Ya no rompemos las reglas de hooks
  if (!mounted) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-neutral-50 text-neutral-900 px-6 py-12">
        <p className="text-neutral-500">Cargando...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 px-6 py-12 transition-colors duration-500">
      {/* Botón toggle */}
      <button
        onClick={() =>
          setTheme(resolvedTheme === "light" ? "dark" : "light")
        }
        className="absolute top-6 right-6 p-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-yellow-600 dark:hover:border-yellow-500 transition"
      >
        {resolvedTheme === "dark" ? (
          <SunIcon className="w-5 h-5 text-yellow-500" />
        ) : (
          <MoonIcon className="w-5 h-5 text-neutral-600" />
        )}
      </button>

      {/* Header */}
      <header className="relative max-w-3xl mx-auto text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-light tracking-wide mb-4 text-neutral-900 dark:text-neutral-100">
          Galería de Imágenes
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 text-lg italic">
          Inspírate con fotos memorables
        </p>
      </header>

      {/* Buscador */}
      <section className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center gap-3 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-xl px-5 py-3 focus-within:border-yellow-600 transition">
          <MagnifyingGlassIcon className="w-5 h-5 text-neutral-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Buscar imágenes..."
            className="flex-1 bg-transparent outline-none text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 text-base"
          />
          <button
            onClick={handleSearch}
            className="border border-neutral-400 dark:border-neutral-600 text-neutral-800 dark:text-neutral-200 px-5 py-2 rounded-lg font-medium hover:border-yellow-600 hover:text-yellow-600 transition"
          >
            Buscar
          </button>
        </div>
      </section>

      {/* Categorías */}
      <section className="max-w-3xl mx-auto mb-8 flex flex-wrap gap-3 justify-center">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => handleCategory(name)}
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:border-yellow-600 hover:text-yellow-600 transition"
          >
            <Icon className="w-4 h-4" />
            {name}
          </button>
        ))}
      </section>

      {/* Resultados */}
      {searchTerm && (
        <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 px-4 py-2 rounded-lg">
          <span className="text-sm text-neutral-600 dark:text-neutral-300">
            Resultados para:{" "}
            <span className="text-yellow-600">{searchTerm}</span>
          </span>
          <button
            onClick={clearSearch}
            className="flex items-center gap-1 text-neutral-400 hover:text-red-500 transition"
          >
            <XMarkIcon className="w-4 h-4" />
            Limpiar
          </button>
        </div>
      )}

      {/* Galería */}
      <section className="max-w-6xl mx-auto px-2 sm:px-0">
        <div className="columns-2 sm:columns-3 md:columns-4 gap-4 [column-fill:_balance]">
          {loading &&
            Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse h-56 bg-neutral-200 dark:bg-neutral-800 rounded-lg mb-4"
              />
            ))}

          {!loading &&
            images.map((img, i) => (
              <div
                key={img.id || i}
                className="mb-4 break-inside-avoid group relative overflow-hidden rounded-lg shadow-sm hover:shadow-md border border-neutral-200 dark:border-neutral-800 transition"
              >
                <img
                  src={img.urls.small}
                  alt={img.alt_description || "Unsplash Image"}
                  className="w-full h-auto object-cover rounded-lg"
                />
                <div
                  onClick={() => setSelectedImage(img)}
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                >
                  <MagnifyingGlassPlusIcon className="w-8 h-8 text-white opacity-90" />
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
          <div className="relative bg-white dark:bg-neutral-900 rounded-xl overflow-hidden max-w-4xl w-full max-h-[85vh] flex flex-col shadow-lg">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 text-neutral-600 dark:text-neutral-300 hover:text-red-500 transition z-10"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>

            <div className="flex-1 flex items-center justify-center overflow-hidden p-4">
              <img
                src={selectedImage.urls.regular}
                alt={selectedImage.alt_description || "Image"}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-neutral-900 dark:text-white">
                  {selectedImage.user.name}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate max-w-xs italic">
                  {selectedImage.alt_description || "Foto en Unsplash"}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => console.log("Favoritos pronto")}
                  className="flex items-center gap-1 text-neutral-600 dark:text-neutral-300 hover:text-yellow-600 transition"
                >
                  <HeartIcon className="w-5 h-5" />
                  Favorito
                </button>
                <button
                  onClick={() => handleDownload(selectedImage.links.download)}
                  className="flex items-center gap-1 text-neutral-600 dark:text-neutral-300 hover:text-yellow-600 transition"
                >
                  <ArrowDownTrayIcon className="w-5 h-5" />
                  Descargar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
