"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RansomName from "@/components/RansomName";

const links = [
  { href: "/", label: "Home" },
  { href: "/photography", label: "Photography" },
  { href: "/collage", label: "Collage" },
  { href: "/me", label: "Me" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-[0.15em] uppercase transition-colors ${
                pathname === link.href
                  ? "text-white font-semibold"
                  : "text-white/50 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
