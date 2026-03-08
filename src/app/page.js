import InstagramFeed from "@/components/InstagramFeed";
import RansomName from "@/components/RansomName";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="mb-8">
          <RansomName />
        </div>
        <p className="text-xs tracking-[0.3em] uppercase text-white/50">
          Calgary, Canada
        </p>
        <p className="text-xs tracking-[0.3em] uppercase text-white/50 mt-2">
          Artist
        </p>
      </section>

      {/* Latest Work — Instagram Feed */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs tracking-[0.35em] uppercase text-white/50 mb-12 text-center">
            Latest Work
          </h2>
          <InstagramFeed />
          <div className="mt-10 text-center">
            <a
              href="https://www.instagram.com/ben_warnerr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.3em] uppercase border border-white/40 px-10 py-3 text-white hover:bg-white hover:text-black transition-colors"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
