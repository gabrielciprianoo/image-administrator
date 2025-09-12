"use client";
import { useState, useEffect, useRef } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";
import { useThemeToggleAnimation } from "@/hooks/useThemeToggleAnimation";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);

  useThemeToggleAnimation(buttonRef, resolvedTheme);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        aria-hidden="true"
        className="absolute top-6 right-6 p-2 rounded-full border border-transparent bg-transparent cursor-pointer"
      />
    );
  }

  return (
    <button
      ref={buttonRef}
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="absolute top-6 right-6 p-2 rounded-full border border-neutral-200 dark:border-neutral-700 
                 bg-white/80 dark:bg-neutral-900/70 hover:border-gray-600 dark:hover:border-sky-200 
                 shadow-sm backdrop-blur transition-colors duration-500 ease-in-out cursor-pointer"
    >
      {resolvedTheme === "dark" ? (
        <SunIcon className="w-5 h-5 text-sky-50" />
      ) : (
        <MoonIcon className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
}
