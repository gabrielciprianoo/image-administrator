"use client";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useAppStore } from "@/stores/store";

export default function SearchBar() {
  const searchTerm = useAppStore((s) => s.searchTerm);
  const setSearchTerm = useAppStore((s) => s.setSearchTerm);
  const getImages = useAppStore((s) => s.getImages);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    getImages(searchTerm);
  };

  return (
    <section className="max-w-2xl mx-auto mb-10">
      <div className="flex items-center gap-3 bg-white/90 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-700 rounded-xl px-5 py-3 focus-within:border-gray-600 dark:focus-within:border-sky-200 transition backdrop-blur">
        <MagnifyingGlassIcon className="w-5 h-5 text-neutral-400 dark:text-neutral-500" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Buscar imágenes..."
          className="flex-1 bg-transparent outline-none text-neutral-800 dark:text-neutral-100 placeholder-neutral-500 dark:placeholder-neutral-500 text-base"
        />
        <button
          onClick={handleSearch}
          className="px-5 py-2 rounded-lg font-medium text-white bg-gray-600 hover:bg-gray-700 dark:bg-sky-50 dark:text-neutral-900 dark:hover:bg-sky-100 transition shadow-sm"
        >
          Buscar
        </button>
      </div>
    </section>
  );
}
