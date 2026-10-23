"use client";

import { useEffect, useState } from "react";

const images = [
  { src: "/projects/mak-pizzeria-menu.png", alt: "Mak Pizzeria digital menu" },
  { src: "/projects/mak-pizzeria-menu-screen.png", alt: "Mak Pizzeria menu screen" },
  { src: "/projects/mak-pizzeria-checkout.png", alt: "Mak Pizzeria checkout screen" }
];

export default function MakImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="portfolio-image-carousel" aria-label="Mak Pizzeria project screenshots">
      {images.map((image, index) => (
        <img
          key={image.src}
          className={index === activeIndex ? "is-active" : ""}
          src={image.src}
          alt={image.alt}
        />
      ))}
    </div>
  );
}
