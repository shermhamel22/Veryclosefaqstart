import { useState } from "react";
import { X } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { SEO } from "@/components/SEO";
import { site } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);
  const items = Array.from({ length: 24 });

  return (
    <PageLayout>
      <SEO
        title="Project Gallery | Elite Painting Solutions — See Our Work"
        description="Browse photos of our recent interior, exterior, cabinet refinishing, and commercial painting projects. See the craftsmanship and attention to detail that makes Elite Painting Solutions stand out."
        canonicalPath="/gallery"
        jsonLd={breadcrumbJsonLd([{ name: "Gallery", path: "/gallery" }])}
      />

      <PageHero
        eyebrow="Project Gallery"
        title="See Our Work"
        subtitle="A selection of recent painting projects — interior, exterior, cabinets, and commercial. Real homes, real finishes, real results."
        breadcrumbs={[{ label: "Gallery" }]}
        variant="gallery"
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="container-tight">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-card transition-smooth hover:shadow-elegant"
                style={{
                  backgroundImage: `linear-gradient(${135 + i * 17}deg, hsl(220 30% 12%) 0%, hsl(220 60% ${18 + (i % 4) * 4}%) 100%)`,
                }}
                aria-label={`View photo ${i + 1}`}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-60 transition-smooth group-hover:opacity-100">
                  <span className="font-display text-xs tracking-[0.3em] text-white/60">
                    Photo {i + 1}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-smooth group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-secondary shadow-card hover:bg-primary hover:text-white"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative aspect-square w-full max-w-3xl overflow-hidden rounded-2xl shadow-elegant"
            style={{
              backgroundImage: `linear-gradient(${135 + active * 17}deg, hsl(220 30% 12%) 0%, hsl(220 60% ${18 + (active % 4) * 4}%) 100%)`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-base tracking-[0.3em] text-white/60">
                Photo {active + 1}
              </span>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default Gallery;
