"use client";
import {
  XMarkIcon,
  HeartIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

export default function ImageModal({
  selectedImage,
  onClose,
  handleDownload,
}: any) {
  if (!selectedImage) return null;

  return (
    <div
      className="fixed top-0 left-0 w-screen h-screen bg-black/80 
                    flex items-center justify-center z-50 p-6"
    >
      <div
        className="relative bg-white dark:bg-neutral-900 rounded-xl 
                      overflow-hidden max-w-[90vw] max-h-[90vh] w-full flex flex-col shadow-xl"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-neutral-500 dark:text-neutral-400 
                     hover:text-red-500 transition z-10"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        <div className="flex-1 flex items-center justify-center overflow-hidden p-4">
          <img
            src={selectedImage.urls.regular}
            alt={selectedImage.alt_description || "Image"}
            className="max-h-[80vh] max-w-full object-contain rounded-lg"
          />
        </div>

        <div
          className="flex items-center justify-between px-4 py-3 
                        bg-neutral-50/80 dark:bg-neutral-950/70 
                        border-t border-neutral-200 dark:border-neutral-800 backdrop-blur"
        >
          <div className="flex flex-col">
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-100">
              {selectedImage.user.name}
            </span>
            <span
              className="text-xs text-neutral-500 dark:text-neutral-400 
                             truncate max-w-xs italic"
            >
              {selectedImage.alt_description || "Foto en Unsplash"}
            </span>
          </div>
          <div className="flex gap-3">
            <button
              className="flex items-center gap-1 text-neutral-600 
                               dark:text-neutral-300 hover:text-gray-600 
                               dark:hover:text-sky-50 transition"
            >
              <HeartIcon className="w-5 h-5" /> Favorito
            </button>
            <button
              onClick={() => handleDownload(selectedImage.links.download)}
              className="flex items-center gap-1 text-neutral-600 
                         dark:text-neutral-300 hover:text-gray-600 
                         dark:hover:text-sky-50 transition"
            >
              <ArrowDownTrayIcon className="w-5 h-5" /> Descargar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
