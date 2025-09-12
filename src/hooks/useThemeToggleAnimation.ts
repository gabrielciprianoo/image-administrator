"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useThemeToggleAnimation(
  ref: React.RefObject<HTMLButtonElement | null>,
  theme: string | undefined
) {
  useEffect(() => {
    if (!ref.current || !theme) return;

    const ctx = gsap.context(() => {
      if (ref.current) {
        gsap.fromTo(
          ref.current.querySelector("svg"),
          { rotate: -90, opacity: 0 },
          { rotate: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [theme, ref]);
}
