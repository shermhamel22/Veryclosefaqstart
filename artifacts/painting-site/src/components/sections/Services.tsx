import { ArrowRight } from "lucide-react";
import { services } from "@/data/site";
import { Link } from "react-router-dom";
import interiorImg from "@assets/stock_images/interior_painting.jpg";
import exteriorImg from "@assets/stock_images/exterior_painting.jpg";
import cabinetImg from "@assets/stock_images/cabinet_refinishing.jpg";
import commercialImg from "@assets/stock_images/commercial_painting.jpg";
import pressureImg from "@assets/stock_images/pressure_washing.jpg";

const serviceImages: Record<string, string> = {
  "interior-painting": interiorImg,
  "exterior-painting": exteriorImg,
  "cabinet-refinishing": cabinetImg,
  "commercial-painting": commercialImg,
  "pressure-washing": pressureImg,
};

export const Services = () => {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-overline">What We Are Best At</span>
          <h2 className="heading-display mt-3 text-3xl text-secondary sm:text-4xl md:text-5xl lg:text-6xl">
            OUR SERVICES
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
                <img
                  src={serviceImages[s.slug]}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <div className="pt-5">
                <h3 className="heading-display text-xl uppercase tracking-wide text-secondary">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <Link
                  to={s.href}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-black tracking-wide text-primary transition-smooth hover:gap-2.5"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
