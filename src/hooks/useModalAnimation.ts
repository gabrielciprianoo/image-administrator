"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useModalAnimation(
  modalRef: React.RefObject<HTMLDivElement | null>,
  imageRef: React.RefObject<HTMLDivElement | null>,
  isOpen: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!modalRef.current) return;

    if (isOpen) {
      // animación de entrada
      const ctx = gsap.context(() => {
        gsap.fromTo(
          modalRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
        );

        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { opacity: 0, scale: 1.05 },
            { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
          );
        }
      }, modalRef);

      return () => ctx.revert();
    } else {
      // animación de salida
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.5,
        ease: "power2.out",
        onComplete: onClose, // recién ahí desmonta y limpia store
      });
    }
  }, [isOpen, modalRef, imageRef, onClose]);
}
