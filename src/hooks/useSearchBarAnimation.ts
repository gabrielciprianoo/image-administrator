"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useSearchBarAnimation(
  sectionRef: React.RefObject<HTMLDivElement | null >,
  inputRef: React.RefObject<HTMLInputElement | null >,
  buttonRef: React.RefObject<HTMLButtonElement | null >
) {
  useEffect(() => {
    if (!sectionRef.current || !inputRef.current || !buttonRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(inputRef.current, {
        x: -20,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
      });


    });

    return () => ctx.revert();
  }, [sectionRef, inputRef, buttonRef]);
}
