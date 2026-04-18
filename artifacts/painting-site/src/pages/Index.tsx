import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { Areas } from "@/components/sections/Areas";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";
import { ChatBubble } from "@/components/ChatBubble";
import { SEO } from "@/components/SEO";
import { site, faqs } from "@/data/site";
import { localBusinessJsonLd, faqJsonLd } from "@/lib/seo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Elite Painting Solutions | Professional Interior & Exterior Painters — Free Quotes"
        description="Elite Painting Solutions delivers flawless interior, exterior, cabinet, and commercial painting. Fully licensed & insured. 30+ years experience. Get your free estimate today."
        canonicalPath="/"
        jsonLd={[localBusinessJsonLd(), faqJsonLd(faqs)]}
      />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Process />
        <Gallery />
        <Reviews />
        <FAQ />
        <Areas />
        <CTA />
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
};

export default Index;
