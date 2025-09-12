"use client";
import { useAppStore } from "@/stores/store";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ResultsInfo() {
  const activeQuery = useAppStore((s) => s.activeQuery);
  const clearFilters = useAppStore((s) => s.clearFilters);
  const getImages = useAppStore((s) => s.getImages);

  if (!activeQuery) return null; 

  const clearSearch = () => {
    clearFilters();
    getImages();
  };

  return (
    <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between bg-white/90 dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-700 px-4 py-2 rounded-lg backdrop-blur">
      <span className="text-sm text-neutral-700 dark:text-neutral-300">
        Resultados para:{" "}
        <span className="font-medium text-gray-600 dark:text-sky-50">
          {activeQuery}
        </span>
      </span>
      <button
        onClick={clearSearch}
        className="flex items-center gap-1 text-neutral-400 hover:text-red-500 transition cursor-pointer"
      >
        <XMarkIcon className="w-4 h-4" />
        Limpiar
      </button>
    </div>
  );
}
