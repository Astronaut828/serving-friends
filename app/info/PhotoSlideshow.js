"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PhotoSlideshow({ photos }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = photos.length;

  const current = photos[currentIndex];

  useEffect(() => {
    if (isPaused || total <= 1) {
      return undefined;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  return (
    <div
      className="sf-slideshow"
      aria-label="2025 drop photo slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <figure className="sf-photo-card">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 760px) 100vw, 440px"
          className="sf-photo sf-photo-cover"
          priority={currentIndex === 0}
        />
      </figure>
    </div>
  );
}
