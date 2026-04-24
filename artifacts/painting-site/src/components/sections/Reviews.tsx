import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews } from "@/data/site";
import { Link } from "react-router-dom";

export const Reviews = () => {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(reviews.length / perPage);
  const start = page * perPage;
  const view = reviews.slice(start, start + perPage);

  return (
    <section id="reviews" className="bg-surface-warm py-20 lg:py-28">
      <div className="container-tight">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-overline">Discover What Our Customers Have to Say</span>
          <h2 className="heading-display mt-3 text-3xl text-secondary sm:text-4xl md:text-5xl lg:text-6xl">
            REVIEWS
          </h2>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-[#111] px-6 py-3 font-display text-sm font-black tracking-wide text-white shadow-card transition-smooth hover:bg-primary"
          >
            Contact Us Now
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {view.map((r, i) => (
            <article
              key={`${page}-${i}`}
              className="flex flex-col rounded-2xl bg-card p-7 shadow-card animate-fade-in"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
            >
              <div className="mb-3 flex gap-0.5 text-primary">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} className="h-5 w-5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="flex-1 leading-relaxed text-muted-foreground">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111] font-display font-black text-white">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-black text-secondary">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Verified Customer</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => (p === 0 ? pages - 1 : p - 1))}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-smooth hover:bg-[#111] hover:text-white"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-smooth ${
                i === page ? "w-8 bg-primary" : "w-2.5 bg-border hover:bg-muted-foreground"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
          <button
            onClick={() => setPage((p) => (p + 1) % pages)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-smooth hover:bg-[#111] hover:text-white"
            aria-label="Next reviews"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-12 text-center">
          <span className="text-overline">Review Us on Google</span>
          <div className="mt-3">
            <a
              href="#review"
              className="inline-flex items-center justify-center rounded-md border-2 border-[#111] bg-transparent px-6 py-3 font-display text-sm font-black tracking-wide text-[#111] transition-smooth hover:bg-[#111] hover:text-white"
            >
              Leave Us a Review
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
