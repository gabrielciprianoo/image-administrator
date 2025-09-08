"use client";
import { useState } from "react";

export default function Page() {
  const [query, setQuery] = useState("");

  const categories = [
    "Naturaleza",
    "Tecnología",
    "Personas",
    "Animales",
    "Arquitectura",
    "Viajes",
  ];

  return (
    <main className="min-h-screen bg-neutral-900 text-neutral-100 px-6 py-12">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Galería de Imágenes
        </h1>
        <p className="text-neutral-400 text-lg">
          Busca entre miles de fotos impresionantes
        </p>
      </header>

      {/* Search bar */}
      <section className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center gap-3 bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar imágenes..."
            className="flex-1 bg-transparent outline-none text-neutral-100 placeholder-neutral-500"
          />
          <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg font-medium transition">
            Buscar
          </button>
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="max-w-3xl mx-auto mb-10 flex flex-wrap gap-3 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            className="px-4 py-2 text-sm rounded-full border border-neutral-700 
                       bg-neutral-800 hover:border-emerald-500 hover:text-emerald-400 
                       transition"
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-lg bg-neutral-800 
                       shadow-sm hover:shadow-md transition"
          >
            <img
              src={`https://source.unsplash.com/random/400x400?sig=${i}`}
              alt="Placeholder"
              className="w-full h-48 object-cover transform transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </section>
    </main>
  );
}
