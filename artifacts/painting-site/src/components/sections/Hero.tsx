import { QuoteForm } from "../QuoteForm";
import { site } from "@/data/site";

export const Hero = () => {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-secondary pt-20">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1920&q=80&auto=format&fit=crop"
          alt="Professional painter at work — Elite Painting Solutions"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <div className="container-tight grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-24">
        <div className="flex flex-col justify-center text-white animate-fade-in-up">
          <span className="text-overline mb-4 text-yellow-400">{site.tagline}</span>
          <h1 className="heading-display text-4xl text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block">ELITE</span>
            <span className="block text-primary">PAINTING</span>
            <span className="block">SOLUTIONS</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {site.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3.5 font-display font-black tracking-wide text-primary-foreground shadow-glow transition-smooth hover:scale-105"
            >
              GET A FREE QUOTE
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center rounded-md border-2 border-white px-7 py-3.5 font-display font-black tracking-wide text-white transition-smooth hover:bg-white hover:text-secondary"
            >
              Call {site.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 sm:gap-4">
            {["Licensed & Insured", "Free Estimates", "5-Star Rated"].map((b) => (
              <div key={b} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:px-4 sm:text-sm">
                <span className="text-yellow-400">✓</span> {b}
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-in [animation-delay:200ms] [animation-fill-mode:both]">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
};
