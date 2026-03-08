import Image from "next/image";

// Each letter: which image file to use, rotation angle, and height in pixels
const letters = [
  // B - E - N
  { src: "/images/Letters/B.png",  rotate: -8,  height: 110 },
  { src: "/images/Letters/E.png",  rotate:  5,  height:  80 },
  { src: "/images/Letters/N.png",  rotate: -4,  height:  95 },
  // gap between words — rendered as a spacer div
  { space: true },
  // M - E - R - R - E - L - L
  { src: "/images/Letters/M.png",  rotate:  9,  height: 120 },
  { src: "/images/Letters/E2.png", rotate: -6,  height:  85 },
  { src: "/images/Letters/R.png",  rotate:  4,  height:  75 },
  { src: "/images/Letters/R2.png", rotate: -11, height: 100 },
  { src: "/images/Letters/E3.png", rotate:  7,  height:  90 },
  { src: "/images/Letters/L.png",  rotate: -3,  height:  70 },
  { src: "/images/Letters/L2.png", rotate:  10, height:  85 },
];

export default function RansomName({ scale = 1, justify = "center" }) {
  return (
    <div className={`flex flex-wrap items-end gap-1 justify-${justify}`}>
      {letters.map((letter, i) => {
        if (letter.space) {
          return <div key={i} className="w-6 md:w-10" />;
        }
        return (
          <div
            key={i}
            style={{
              transform: `rotate(${letter.rotate}deg)`,
              height: letter.height * scale,
              width: letter.height * scale * 0.75,
              position: "relative",
              display: "inline-block",
            }}
          >
            <Image
              src={letter.src}
              alt=""
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
        );
      })}
    </div>
  );
}
