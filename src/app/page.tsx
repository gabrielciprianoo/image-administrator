"use client";
import { useState, useEffect } from "react";
import {
  MagnifyingGlassIcon,
  PhotoIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  BugAntIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  SparklesIcon,
  XMarkIcon,
  HeartIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassPlusIcon,
} from "@heroicons/react/24/outline";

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
    <main className="relative min-h-screen bg-neutral-950 text-neutral-100 px-6 py-12 overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <header className="relative max-w-4xl mx-auto text-center mb-14">
        <SparklesIcon className="absolute -top-10 -left-10 w-16 h-16 text-emerald-500/20 animate-pulse" />
        <SparklesIcon className="absolute -top-12 -right-12 w-20 h-20 text-emerald-600/10 animate-pulse" />
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
          Galería de Imágenes
        </h1>
        <p className="text-neutral-400 text-lg">
          Inspírate con miles de fotos impresionantes
        </p>
      </header>

      <section className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-700 rounded-2xl px-5 py-3 focus-within:border-emerald-500 transition">
          <MagnifyingGlassIcon className="w-6 h-6 text-neutral-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Buscar imágenes..."
            className="flex-1 bg-transparent outline-none text-neutral-100 placeholder-neutral-500 text-base"
          />
          <button
            onClick={handleSearch}
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 rounded-xl font-medium transition cursor-pointer"
          >
            Buscar
          </button>
        </div>
      </section>

      <section className="max-w-3xl mx-auto mb-8 flex flex-wrap gap-3 justify-center">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => handleCategory(name)}
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-emerald-500 hover:text-emerald-400 transition cursor-pointer"
          >
            <Icon className="w-4 h-4" />
            {name}
          </button>
        ))}
      </section>

      {searchTerm && (
        <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-xl">
          <span className="text-sm text-neutral-300">
            Resultados para:{" "}
            <span className="text-emerald-400">{searchTerm}</span>
          </span>
          <button
            onClick={clearSearch}
            className="flex items-center gap-1 text-neutral-400 hover:text-red-400 transition cursor-pointer"
          >
            <XMarkIcon className="w-4 h-4" />
            Limpiar
          </button>
        </div>
      )}

      <section className="max-w-6xl mx-auto px-2 sm:px-0">
        <div className="columns-2 sm:columns-3 md:columns-4 gap-4 [column-fill:_balance]">
          {loading &&
            Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse h-56 bg-neutral-800 rounded-xl mb-4"
              />
            ))}

          {!loading &&
            images.map((img, i) => (
              <div
                key={img.id || i}
                className="mb-4 break-inside-avoid group relative overflow-hidden rounded-xl shadow-md hover:shadow-lg border border-neutral-800 transition cursor-pointer"
              >
                <img
                  src={img.urls.small}
                  alt={img.alt_description || "Unsplash Image"}
                  className="w-full h-auto object-cover rounded-xl"
                />
                <div
                  onClick={() => setSelectedImage(img)}
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                >
                  <MagnifyingGlassPlusIcon className="w-10 h-10 text-white opacity-90" />
                </div>
              </div>
            ))}
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
          <div className="relative bg-neutral-900 rounded-2xl overflow-hidden max-w-4xl w-full max-h-[85vh] flex flex-col shadow-lg">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 text-white hover:text-red-400 transition cursor-pointer z-10"
            >
              <XMarkIcon className="w-7 h-7" />
            </button>

            <div className="flex-1 flex items-center justify-center overflow-hidden p-4">
              <img
                src={selectedImage.urls.regular}
                alt={selectedImage.alt_description || "Image"}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3 bg-neutral-950 border-t border-neutral-800">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white">
                  {selectedImage.user.name}
                </span>
                <span className="text-xs text-neutral-400 truncate max-w-xs">
                  {selectedImage.alt_description || "Foto en Unsplash"}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => console.log("Favoritos pronto")}
                  className="flex items-center gap-1 text-neutral-300 hover:text-emerald-400 transition cursor-pointer"
                >
                  <HeartIcon className="w-5 h-5" />
                  Favorito
                </button>
                <button
                  onClick={() => handleDownload(selectedImage.links.download)}
                  className="flex items-center gap-1 text-neutral-300 hover:text-emerald-400 transition cursor-pointer"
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
