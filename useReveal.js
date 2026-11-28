import { useEffect } from "react";

// Aparición gradual de las secciones al hacer scroll
export default function useReveal() {
  useEffect(() => {
    const elementos = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
