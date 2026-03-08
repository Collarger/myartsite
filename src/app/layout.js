import { Geist } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Background from "@/components/Background";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ben Merrell | Photography & Collage",
  description:
    "Ben Merrell is a photographer and collage-artist based in Calgary.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased text-white`}>
        <Background />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
