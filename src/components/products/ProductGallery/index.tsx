"use client";

import { useState } from "react";
import Image from "next/image";
import "./ProductGallery.scss";

interface Props {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="product-gallery">
      <div className="main">
        <Image
          src={images[active]}
          alt={name}
          fill
          className="mainImage"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button
              key={i}
              className={`thumb ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
            >
              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                <Image
                  src={src}
                  alt={`${name} ${i + 1}`}
                  fill
                  className="thumbImage"
                  sizes="10vw"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
