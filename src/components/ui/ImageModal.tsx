"use client";
import {
  XMarkIcon,
  HeartIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useAppStore } from "@/stores/store";

export default function ImageModal() {
  const selectedImage = useAppStore((s) => s.selectedImage);
  const closeModal = useAppStore((s) => s.closeModal);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const handleDownload = (url: string) => window.open(url, "_blank");

 
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  if (!selectedImage) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
     
      <div
        className="absolute inset-0 bg-center bg-cover blur-3xl scale-110 brightness-50"
        style={{
          backgroundImage: `url(${selectedImage.urls.small})`,
        }}
      />

      <div className="relative flex flex-col bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md rounded-xl overflow-hidden max-w-[90vw] max-h-[90vh] w-full shadow-2xl z-10">
        <div className="flex justify-end p-3 border-b border-neutral-200 dark:border-neutral-800">
          <button
            onClick={closeModal}
            className="text-neutral-600 dark:text-neutral-400 hover:text-red-500 transition"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        
        <div className="flex-1 flex items-center justify-center overflow-hidden p-4">
          <img
            src={selectedImage.urls.regular}
            alt={selectedImage.alt_description || "Image"}
            className="max-h-[65vh] max-w-full object-contain rounded-lg shadow-lg"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 py-3 bg-neutral-50/80 dark:bg-neutral-950/70 border-t border-neutral-200 dark:border-neutral-800 backdrop-blur-md">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-100">
              {selectedImage.user.name}
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate max-w-[250px] italic">
              {selectedImage.alt_description || "Foto en Unsplash"}
            </span>
          </div>
          <div className="flex gap-3 justify-center sm:justify-end">
            <button
              onClick={() => toggleFavorite(selectedImage)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-gray-700 dark:hover:text-sky-50 bg-white/70 dark:bg-neutral-800/70 shadow-sm"
            >
              <HeartIcon className="w-5 h-5" /> Favorito
            </button>
            <button
              onClick={() => handleDownload(selectedImage.links.download)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-gray-700 dark:hover:text-sky-50 bg-white/70 dark:bg-neutral-800/70 shadow-sm"
            >
              <ArrowDownTrayIcon className="w-5 h-5" /> Descargar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
