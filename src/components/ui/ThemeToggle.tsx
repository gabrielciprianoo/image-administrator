"use client";
import { useState, useEffect } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);


  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        aria-hidden="true"
        className="absolute top-6 right-6 p-2 rounded-full border border-transparent bg-transparent"
      />
    );
  }

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="absolute top-6 right-6 p-2 rounded-full border border-neutral-200 dark:border-neutral-700 
                 bg-white/80 dark:bg-neutral-900/70 hover:border-gray-600 dark:hover:border-sky-200 
                 transition shadow-sm backdrop-blur"
    >
      {resolvedTheme === "dark" ? (
        <SunIcon className="w-5 h-5 text-sky-50" />
      ) : (
        <MoonIcon className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
}
