"use client";
import { useRef } from "react";
import { useAppStore } from "@/stores/store";
import { useCategoryAnimation } from "@/hooks/useCategoryAnimation";

import {
  PhotoIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  BugAntIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";
import { LifebuoyIcon, TrophyIcon } from "@heroicons/react/16/solid";

const categories = [
  { name: "Naturaleza", icon: PhotoIcon },
  { name: "Tecnología", icon: ComputerDesktopIcon },
  { name: "Personas", icon: UserCircleIcon },
  { name: "Animales", icon: BugAntIcon },
  { name: "Arquitectura", icon: BuildingOfficeIcon },
  { name: "Viajes", icon: GlobeAltIcon },
  { name: "Comida", icon: LifebuoyIcon },
  { name: "Deportes", icon: TrophyIcon },
];

export default function CategoryList() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useCategoryAnimation(sectionRef);

  const selectedCategory = useAppStore((s) => s.selectedCategory);
  const setCategory = useAppStore((s) => s.setCategory);
  const getImages = useAppStore((s) => s.getImages);

  const handleCategory = (name: string) => {
    setCategory(name);
    getImages();
  };

  return (
    <section
      ref={sectionRef}
      className="max-w-3xl mx-auto mb-8 flex flex-wrap gap-3 justify-center"
    >
      {categories.map(({ name, icon: Icon }) => {
        const isActive = name === selectedCategory;
        return (
          <button
            key={name}
            onClick={() => handleCategory(name)}
            className={`category-item cursor-pointer flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg border transition backdrop-blur
              ${
                isActive
                  ? "bg-gray-600 text-white dark:bg-sky-200 dark:text-neutral-900"
                  : "border-neutral-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/70 text-neutral-700 dark:text-neutral-300 hover:border-gray-600 hover:text-gray-600 dark:hover:border-sky-200 dark:hover:text-sky-50"
              }`}
          >
            <Icon className="w-4 h-4" />
            {name}
          </button>
        );
      })}
    </section>
  );
}
