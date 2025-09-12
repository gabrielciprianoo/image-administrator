"use client";
import { XMarkIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useAppStore } from "@/stores/store";
import { useModalAnimation } from "@/hooks/useModalAnimation";

export default function ImageModal() {
  const selectedImage = useAppStore((s) => s.selectedImage);
  const closeModal = useAppStore((s) => s.closeModal);
  const handleDownload = (url: string) => window.open(url, "_blank");

  const modalRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (selectedImage) {
      setIsVisible(true);
      setIsClosing(false);
    }
  }, [selectedImage]);

  useModalAnimation(modalRef, imageRef, !!selectedImage && !isClosing, () => {
    setIsClosing(false);
    setIsVisible(false);
    closeModal();
  });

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

  if (!isVisible || !selectedImage) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" />

      <div
        className="relative flex flex-col 
                bg-white/80 dark:bg-black/30 
                backdrop-blur-xl 
                rounded-xl overflow-hidden 
                max-w-3xl w-full max-h-[90vh] 
                shadow-2xl z-10"
      >
        <div className="flex justify-end p-3 border-b border-neutral-200 dark:border-neutral-800">
          <button
            onClick={() => setIsClosing(true)} // 👈 ya no se desmonta inmediato
            className="text-neutral-600 dark:text-neutral-400 hover:text-red-500 transition cursor-pointer"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div
          ref={imageRef}
          className="flex-1 flex items-center justify-center overflow-hidden p-4"
        >
          <div className="relative w-full h-[65vh]">
            <Image
              src={selectedImage.urls.regular}
              alt={selectedImage.alt_description || "Image"}
              fill
              className="object-contain rounded-lg shadow-lg"
              placeholder="blur"
              blurDataURL={selectedImage.urls.small}
              priority
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-neutral-800 dark:text-neutral-100">
              {selectedImage.user.name}
            </span>
            <span className="text-xs text-neutral-600 dark:text-neutral-400 truncate max-w-[250px] italic">
              {selectedImage.alt_description || "Foto en Unsplash"}
            </span>
          </div>
          <div className="flex gap-3 justify-center sm:justify-end">
            <button
              onClick={() => handleDownload(selectedImage.links.download)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:text-gray-700 dark:hover:text-sky-50 bg-white/20 dark:bg-black/30 backdrop-blur-md shadow-sm cursor-pointer"
            >
              <ArrowDownTrayIcon className="w-5 h-5" /> Descargar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
