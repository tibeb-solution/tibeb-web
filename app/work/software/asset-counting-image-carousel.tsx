"use client";

import { useEffect, useState } from "react";

const images = [
  { src: "/projects/asset-counting.png", alt: "Asset Counting login screen" },
  { src: "/projects/asset-counting-dashboard.png", alt: "Asset Counting company operations dashboard" }
];

export default function AssetCountingImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="portfolio-image-carousel" aria-label="Asset Counting project screenshots">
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
