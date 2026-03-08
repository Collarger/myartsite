"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Gallery({ images }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setSelected(null);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  if (images.length === 0) {
    return (
      <div className="text-center py-32 text-white/30 text-xs tracking-[0.2em] uppercase">
        Photos coming soon.
      </div>
    );
  }

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
        {images.map((img, i) => (
          <div
            key={i}
            className="break-inside-avoid overflow-hidden cursor-pointer group"
            onClick={() => setSelected(img)}
          >
            <Image
              src={img.src}
              alt={img.alt || ""}
              width={800}
              height={600}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-8 text-white/50 hover:text-white text-5xl font-light leading-none"
            onClick={() => setSelected(null)}
          >
            &times;
          </button>
          <div
            className="relative w-full h-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt || ""}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </>
  );
}
