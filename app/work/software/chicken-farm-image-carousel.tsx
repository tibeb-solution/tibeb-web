"use client";

import { useEffect, useState } from "react";

const images = [
  { src: "/projects/chicken-farm-management.png", alt: "Chicken Farm Management System login screen" },
  { src: "/projects/chicken-farm-dashboard.png", alt: "Chicken Farm Management System dashboard" }
];

export default function ChickenFarmImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="portfolio-image-carousel" aria-label="Chicken Farm Management System screenshots">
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
