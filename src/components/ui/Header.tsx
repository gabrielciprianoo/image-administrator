"use client";
import { useRef } from "react";
import { useHeaderAnimation } from "@/hooks/useHeaderAnimation";

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useHeaderAnimation(headerRef, titleRef, subtitleRef, lineRef);

  return (
    <header
      ref={headerRef}
      className="max-w-4xl mx-auto text-center my-16 px-6 overflow-hidden"
    >
      <h1
        ref={titleRef}
        className="text-5xl sm:text-6xl font-extrabold tracking-tight 
                   bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-950 
                   bg-clip-text text-transparent dark:from-sky-50 dark:via-sky-100 
                   dark:to-neutral-100 drop-shadow-sm py-2"
      >
        Galería de Imágenes
      </h1>

      <p
        ref={subtitleRef}
        className="mt-4 text-neutral-600 dark:text-neutral-400 text-lg sm:text-xl italic"
      >
        Inspírate con fotos memorables
      </p>

      <div className="mt-4 flex justify-center">
        <span
          ref={lineRef}
          className="inline-block h-1 w-24 rounded-full 
                     bg-gradient-to-r from-gray-500 to-gray-600 
                     dark:from-sky-50 dark:to-sky-200"
        ></span>
      </div>
    </header>
  );
}
