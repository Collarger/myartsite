import Gallery from "@/components/Gallery";

// To add more collages: drop the file into public/images/collage/
// and add a new line to the array below.
const collages = [
  { src: "/images/collage/Cars01.jpg", alt: "Cars" },
  { src: "/images/collage/Cathedral01.jpeg", alt: "Cathedral" },
  { src: "/images/collage/Cathedral02.jpeg", alt: "Cathedral" },
  { src: "/images/collage/Concrete01.jpeg", alt: "Concrete" },
  { src: "/images/collage/Concrete02.jpeg", alt: "Concrete" },
  { src: "/images/collage/Concrete03.jpeg", alt: "Concrete" },
  { src: "/images/collage/Fantasy01.jpeg", alt: "Fantasy" },
  { src: "/images/collage/Fantasy03.jpeg", alt: "Fantasy" },
  { src: "/images/collage/Spelunkers01.jpeg", alt: "Spelunkers" },
];

export const metadata = {
  title: "Collage | Ben Merrell",
  description: "Collage art by Ben Merrell",
};

export default function Collage() {
  return (
    <main className="pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-xs tracking-[0.35em] uppercase text-white/50 mb-16 text-center">
          Collage
        </h1>
        <Gallery images={collages} />
      </div>
    </main>
  );
}
