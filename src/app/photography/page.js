import Gallery from "@/components/Gallery";

// To add more photos: drop the file into public/images/photography/
// and add a new line to the array below.
const photos = [
  { src: "/images/photography/000002960010.jpg", alt: "Photography" },
  { src: "/images/photography/000002960015.jpg", alt: "Photography" },
  { src: "/images/photography/000002960019.jpg", alt: "Photography" },
  { src: "/images/photography/000002960023.jpg", alt: "Photography" },
  { src: "/images/photography/000002960027.jpg", alt: "Photography" },
  { src: "/images/photography/000002960029.jpg", alt: "Photography" },
  { src: "/images/photography/Delta 100 (3 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (4 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (6 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (8 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (11 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (15 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (17 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (19 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (27 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (28 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Delta 100 (34 of 35).jpg", alt: "Delta 100" },
  { src: "/images/photography/Fuji 200 (1) (12 of 32).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (1) (21 of 32).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (1) (22 of 32).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (1) (30 of 32).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (1) (31 of 32).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (2) (5 of 36).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (2) (7 of 36).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (2) (10 of 36).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Fuji 200 (2) (22 of 36).jpg", alt: "Fuji 200" },
  { src: "/images/photography/Kodak 200 (4 of 12).jpg", alt: "Kodak 200" },
  { src: "/images/photography/Kodak 400 (4 of 25).jpg", alt: "Kodak 400" },
  { src: "/images/photography/Kodak 400 (11 of 25).jpg", alt: "Kodak 400" },
  { src: "/images/photography/Kodak 400 (21 of 25).jpg", alt: "Kodak 400" },
  { src: "/images/photography/Phoenix (11 of 13).jpg", alt: "Phoenix" },
  { src: "/images/photography/Phoenix (12 of 13).jpg", alt: "Phoenix" },
  { src: "/images/photography/Rollei (1) (8 of 36).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (1) (16 of 36).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (1) (21 of 36).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (1) (29 of 36).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (1) (34 of 36).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (2) (12 of 31).jpg", alt: "Rollei" },
  { src: "/images/photography/Rollei (2) (21 of 31).jpg", alt: "Rollei" },
  { src: "/images/photography/Ultrapan 24 (4 of 23).jpg", alt: "Ultrapan 24" },
  { src: "/images/photography/Ultrapan 24 (20 of 23).jpg", alt: "Ultrapan 24" },
  { src: "/images/photography/Ultrapan 400 (1 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/Ultrapan 400 (11 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/Ultrapan 400 (21 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/Ultrapan 400 (26 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/Ultrapan 400 (33 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/Ultrapan 400 (39 of 40).jpg", alt: "Ultrapan 400" },
  { src: "/images/photography/XP2 (1 of 23).jpg", alt: "XP2" },
  { src: "/images/photography/XP2 (3 of 23).jpg", alt: "XP2" },
  { src: "/images/photography/XP2 (8 of 23).jpg", alt: "XP2" },
  { src: "/images/photography/XP2 (15 of 23).jpg", alt: "XP2" },
  { src: "/images/photography/XP2 (20 of 23).jpg", alt: "XP2" },
];

export const metadata = {
  title: "Photography | Ben Merrell",
  description: "Photography by Ben Merrell",
};

export default function Photography() {
  return (
    <main className="pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-xs tracking-[0.35em] uppercase text-white/50 mb-16 text-center">
          Photography
        </h1>
        <Gallery images={photos} />
      </div>
    </main>
  );
}
