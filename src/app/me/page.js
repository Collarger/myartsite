import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Me | Ben Merrell",
  description: "About Ben Merrell — photographer and collage artist based in Calgary.",
};

export default function Me() {
  return (
    <main className="pt-24 pb-20 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Bio */}
        <section className="mb-24">
          <h1 className="text-xs tracking-[0.35em] uppercase text-white/50 mb-12">
            About
          </h1>
          <p className="text-xl leading-relaxed text-white/80">
            Ben Merrell is a photographer and collage-artist based in Calgary.
            Using techniques like infrared film photography, Ben reveals an alien
            landscape invisible to the naked eye but always lying just below the
            surface of our perception.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-xs tracking-[0.35em] uppercase text-white/50 mb-12">
            Get in Touch
          </h2>
          <ContactForm />
        </section>

      </div>
    </main>
  );
}
