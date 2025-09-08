"use client";
import { useState } from "react";
import {
  MagnifyingGlassIcon,
  PhotoIcon,
  ComputerDesktopIcon,
  UserCircleIcon,
  BugAntIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  SparklesIcon,
  MagnifyingGlassPlusIcon,
} from "@heroicons/react/24/outline";

export default function Page() {
  const [query, setQuery] = useState("");

  const categories = [
    { name: "Naturaleza", icon: PhotoIcon },
    { name: "Tecnología", icon: ComputerDesktopIcon },
    { name: "Personas", icon: UserCircleIcon },
    { name: "Animales", icon: BugAntIcon },
    { name: "Arquitectura", icon: BuildingOfficeIcon },
    { name: "Viajes", icon: GlobeAltIcon },
  ];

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
            placeholder="Buscar imágenes..."
            className="flex-1 bg-transparent outline-none text-neutral-100 placeholder-neutral-500 text-base"
          />
          <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 rounded-xl font-medium transition">
            Buscar
          </button>
        </div>
      </section>

      <section className="max-w-3xl mx-auto mb-12 flex flex-wrap gap-3 justify-center">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-emerald-500 hover:text-emerald-400 transition"
          >
            <Icon className="w-4 h-4" />
            {name}
          </button>
        ))}
      </section>

      <section className="relative max-w-6xl mx-auto grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-xl bg-neutral-900 shadow-md hover:shadow-lg border border-neutral-800 transition"
          >
            <img
              src={`https://source.unsplash.com/random/400x400?sig=${i}`}
              alt="Placeholder"
              className="w-full h-56 object-cover transform transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Imagen #{i + 1}</h3>
                <MagnifyingGlassPlusIcon className="w-6 h-6 text-white opacity-80" />
              </div>
              <p className="text-xs text-neutral-300 mt-1">
                Descripción breve de la imagen
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
