"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useCategoryAnimation(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
       gsap.from(ref.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
      });


      // hover animado con GSAP
      const buttons = gsap.utils.toArray<HTMLButtonElement>(".category-item");
      buttons.forEach((btn) => {
        const icon = btn.querySelector("svg");

        btn.addEventListener("mouseenter", () => {
          gsap.to(icon, {
            scale: 1.15,
            rotate: 8,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        btn.addEventListener("mouseleave", () => {
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    }, ref);

    return () => ctx.revert();
  }, [ref]);
}
