"use client";
import { DependencyList, useEffect } from "react";
import gsap from "gsap";

export function useImageAnimation(
  selector = ".react-photo-album--image",
  deps: DependencyList = []
) {
  useEffect(() => {
    const elements = gsap.utils.toArray<HTMLImageElement>(selector);

    if (!elements.length) return; 

   
    gsap.set(elements, {
      opacity: 0,
      y: 40,
      scale: 0.95,
      filter: "blur(8px)",
    });

    // Observer para cuando entren en viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector, ...deps]);
}
