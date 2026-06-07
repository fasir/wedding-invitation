"use client";

import React, { useEffect, useState } from "react";

interface SlideshowProps {
  images: string[];
  interval?: number;
}

export default function Slideshow({ images, interval = 4000 }: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images, interval]);

  return (
    <div className="arch-photo">
      {images.map((src, index) => (
        <div
          key={src}
          className={`slide ${index === currentIndex ? "slide-active" : ""}`}
          style={{ backgroundImage: `url('${src}')` }}
        />
      ))}
    </div>
  );
}
