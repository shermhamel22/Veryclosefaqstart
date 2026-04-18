import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Can you provide references from past clients?",
    a: "Absolutely. You can read reviews from our satisfied customers throughout our site, and we're happy to provide direct references for similar projects on request.",
  },
  {
    q: "What sets you apart from other painting contractors?",
    a: "Meticulous prep, premium paints, and clear communication from start to finish. We treat every home like it's our own and never cut corners on the steps you don't see.",
  },
  {
    q: "What types of services do you offer?",
    a: "Full residential and commercial painting — interior, exterior, cabinet refinishing, pressure washing, and specialty finishes. If it needs paint, we can handle it.",
  },
  {
    q: "Is there a fee for a consultation or estimate?",
    a: "No — Elite Painting Solutions offers complimentary in-home estimates to all prospective clients. Just give us a call or request a quote online.",
  },
  {
    q: "What kind of paint do you use?",
    a: "We use premium-grade paints from trusted brands like Sherwin-Williams and Benjamin Moore, including low-VOC and zero-VOC options for healthier indoor air.",
  },
  {
    q: "Do you offer a warranty on your work?",
    a: "Yes. We stand behind our craftsmanship with a workmanship warranty, plus the manufacturer's paint warranty on all materials.",
  },
];

const PRIMARY = "hsl(358 78% 48%)";
const SECONDARY = "hsl(220 60% 22%)";
const MUTED = "hsl(220 20% 96%)";
const MUTED_FG = "hsl(220 15% 40%)";
const BORDER = "hsl(220 15% 88%)";

const FAQItem = ({
  q,
  a,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div
    style={{
      border: `1px solid ${BORDER}`,
      borderRadius: "4px",
      overflow: "hidden",
    }}
  >
    <button
      onClick={onToggle}
      style={{
        display: "flex",
        width: "100%",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        padding: "20px 24px",
        textAlign: "left",
        cursor: "pointer",
        border: "none",
        backgroundColor: isOpen ? PRIMARY : MUTED,
        color: isOpen ? "#ffffff" : SECONDARY,
        transition: "background-color 0.2s ease, color 0.2s ease",
        fontFamily: "'Montserrat', ui-sans-serif, system-ui, sans-serif",
        fontSize: "14px",
        fontWeight: 900,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
      aria-expanded={isOpen}
    >
      <span>{q}</span>
      <span
        style={{
          flexShrink: 0,
          color: isOpen ? "#ffffff" : PRIMARY,
          transition: "transform 0.3s ease",
        }}
      >
        {isOpen ? (
          <ChevronUp style={{ width: 20, height: 20 }} />
        ) : (
          <ChevronDown style={{ width: 20, height: 20 }} />
        )}
      </span>
    </button>
    <div
      style={{
        display: "grid",
        gridTemplateRows: isOpen ? "1fr" : "0fr",
        transition: "grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            padding: "20px 24px",
            fontSize: "15px",
            lineHeight: "1.7",
            color: MUTED_FG,
            backgroundColor: "#ffffff",
            borderTop: `1px solid ${BORDER}`,
            fontFamily: "'Montserrat', ui-sans-serif, system-ui, sans-serif",
          }}
        >
          {a}
        </div>
      </div>
    </div>
  </div>
);

export function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px",
        fontFamily: "'Montserrat', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap"
      />
      <div style={{ width: "100%", maxWidth: "760px" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 900,
            color: SECONDARY,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            marginBottom: "48px",
            lineHeight: 1.1,
          }}
        >
          Frequently Asked Questions
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((f, i) => (
            <FAQItem
              key={i}
              q={f.q}
              a={f.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
