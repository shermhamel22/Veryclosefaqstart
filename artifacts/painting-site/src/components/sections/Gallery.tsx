import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Gallery = () => {
  const items = Array.from({ length: 10 });
  return (
    <section id="gallery" className="bg-background py-20 lg:py-28">
      <div className="container-tight">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-overline">See Why Our Customers Love Us</span>
            <h2 className="heading-display mt-3 text-4xl text-secondary sm:text-5xl lg:text-6xl">
              SEE OUR WORK
            </h2>
          </div>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 font-display text-sm font-black tracking-wide text-[#111] hover:text-primary"
          >
            See All Photos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
          {items.map((_, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-xl bg-muted shadow-card transition-smooth hover:shadow-elegant"
              style={{
                backgroundImage: `linear-gradient(${135 + i * 20}deg, hsl(220 30% 15%) 0%, hsl(220 50% ${22 + (i % 3) * 4}%) 100%)`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-60 transition-smooth group-hover:opacity-100">
                <span className="font-display text-xs uppercase tracking-[0.3em] text-white/60">
                  Photo {i + 1}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-smooth group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
