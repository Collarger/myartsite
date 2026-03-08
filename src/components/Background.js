"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";

const backgroundMap = {
  "/": { src: "/images/background/bg1.JPG", rotate: false },
  "/photography": { src: "/images/background/bg2.JPG", rotate: false },
  "/collage": { src: "/images/background/bg3.JPG", rotate: false },
  "/me": { src: "/images/background/bg4.JPG", rotate: false },
};

export default function Background() {
  const pathname = usePathname();
  const { src, rotate } = backgroundMap[pathname] ?? { src: "/images/background/bg1.JPG", rotate: false };

  return (
    <div className="fixed inset-0 -z-10">
      <Image
        src={src}
        alt=""
        fill
        style={{ objectFit: "cover", transform: rotate ? "rotate(180deg)" : "none" }}
        priority
      />
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-black/55" />
    </div>
  );
}
