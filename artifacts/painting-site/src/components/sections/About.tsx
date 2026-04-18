import { site } from "@/data/site";

const Placeholder = ({ className = "" }: { className?: string }) => (
  <div
    className={`relative overflow-hidden rounded-2xl shadow-card ${className}`}
    style={{
      backgroundImage:
        "linear-gradient(135deg, hsl(220 30% 12%) 0%, hsl(220 50% 20%) 50%, hsl(220 30% 12%) 100%)",
    }}
  >
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="font-display text-xs uppercase tracking-[0.3em] text-white/40">
        Photo
      </span>
    </div>
  </div>
);

export const About = () => {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1 animate-fade-in-up">
          <span className="text-overline">About Us</span>
          <h2 className="heading-display mt-3 text-4xl text-secondary sm:text-5xl lg:text-6xl">
            BUILT ON TRUST.
            <br />
            <span className="text-[#111]">PAINTED TO PERFECTION.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {site.name} was founded with a passion for delivering high-quality painting work.
            With decades of combined experience and a deep commitment to the community we serve,
            we make sure every project is finished beautifully — the first time.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:max-w-md">
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="font-display text-4xl font-black text-primary">30+</div>
              <div className="text-sm font-medium text-muted-foreground">Years Experience</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="font-display text-4xl font-black text-[#111]">5★</div>
              <div className="text-sm font-medium text-muted-foreground">Customer Rated</div>
            </div>
          </div>
        </div>

        <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
          <Placeholder className="aspect-[3/4] translate-y-6" />
          <Placeholder className="aspect-[3/4]" />
        </div>
      </div>
    </section>
  );
};
