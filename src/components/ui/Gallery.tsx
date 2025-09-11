"use client";

import { MagnifyingGlassPlusIcon } from "@heroicons/react/24/outline";

export default function Gallery({
  images,
  loading,
  onSelect,
}: {
  images: any[];
  loading: boolean;
  onSelect: (img: any) => void;
}) {
  return (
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
              className="mb-4 break-inside-avoid group relative overflow-hidden 
                         rounded-lg shadow-sm hover:shadow-md 
                         border border-neutral-200 dark:border-neutral-800 transition"
            >
              <img
                src={img.urls.small}
                alt={img.alt_description || "Unsplash Image"}
                className="w-full h-auto object-cover rounded-lg"
              />
              <div
                onClick={() => onSelect(img)}
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent 
                           opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer"
              >
                <MagnifyingGlassPlusIcon className="w-8 h-8 text-white opacity-90" />
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
