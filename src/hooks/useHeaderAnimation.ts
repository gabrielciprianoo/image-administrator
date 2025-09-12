"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useHeaderAnimation(
  headerRef: React.RefObject<HTMLDivElement | null>,
  titleRef: React.RefObject<HTMLHeadingElement | null>,
  subtitleRef: React.RefObject<HTMLParagraphElement | null>,
  lineRef: React.RefObject<HTMLSpanElement | null>
) {
  useEffect(() => {
    if (!headerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      
      if (titleRef.current) {
        tl.from(titleRef.current, {
          y: -60,
          opacity: 0,
          scale: 0.9,
          filter: "blur(8px)",
          duration: 1,
        });
      }

      
      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            y: 30,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.8,
          },
          "-=0.4" 
        );
      }

     
      if (lineRef.current) {
        tl.from(
          lineRef.current,
          {
            scaleX: 0,
            opacity: 0,
            transformOrigin: "center",
            duration: 0.7,
            ease: "elastic.out(1, 0.6)",
          },
          "-=0.3"
        );
      }
    }, headerRef);

    return () => ctx.revert();
  }, [headerRef, titleRef, subtitleRef, lineRef]);
}
