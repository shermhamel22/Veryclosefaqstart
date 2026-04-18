import { trustBadges } from "@/data/site";

export const TrustBar = () => {
  const items = [...trustBadges, ...trustBadges];
  return (
    <section className="border-y border-border bg-[#111] py-5 overflow-hidden">
      <div className="flex animate-marquee gap-12 whitespace-nowrap">
        {items.map((b, i) => (
          <div
            key={i}
            className="flex items-center gap-12 font-display text-lg font-black tracking-wide text-white"
          >
            <span>{b}</span>
            <span className="text-primary">★</span>
          </div>
        ))}
      </div>
    </section>
  );
};
