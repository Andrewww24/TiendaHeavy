import { Carousel } from "components/carousel";
import { ThreeItemGrid } from "components/grid/three-items";
import Footer from "components/layout/footer";
import Link from "next/link";

export const metadata = {
  description:
    "Colección exclusiva de perfumes de lujo: Armaf, Creed, Dior, Rasasi, Lataffa y Afnan.",
  openGraph: {
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <p
          className="mb-4 text-xs uppercase tracking-widest"
          style={{ color: "var(--green)", letterSpacing: "0.3em" }}
        >
          Experiencias exclusivas · 2026
        </p>
        <h1
          className="mb-6 text-5xl font-light leading-tight md:text-7xl lg:text-8xl"
          style={{ fontFamily: "serif" }}
        >
          Descubre Tu
          <br />
          <em className="glow-text not-italic">Fragancia</em>
        </h1>
        <p
          className="mb-10 max-w-lg text-base font-light leading-relaxed"
          style={{ color: "#7a7a7a" }}
        >
          Una delicada selección de perfumes de lujo para cada personalidad y
          ocasión especial.
        </p>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--green)] px-8 py-3 text-sm uppercase tracking-widest text-[var(--green)] transition-all duration-300 hover:bg-[var(--green)] hover:text-black"
          style={{ letterSpacing: "0.15em" }}
        >
          Ver Colección
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>

        {/* Marquee band */}
        <div
          className="absolute bottom-8 left-0 right-0 overflow-hidden py-3"
          style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
        >
          <div className="animate-marquee flex gap-8 text-xs uppercase tracking-widest whitespace-nowrap" style={{ color: "#7a7a7a" }}>
            {["Tom Ford", "Creed", "Armaf", "Chanel", "Rasasi", "Dior", "Montale", "Versace", "Afnan", "Lataffa", "Kilian", "Givenchy", "Tom Ford", "Creed", "Armaf", "Chanel", "Rasasi", "Dior", "Montale", "Versace", "Afnan", "Lataffa", "Kilian", "Givenchy"].map((brand, i) => (
              <span key={i} className="flex items-center gap-8">
                {brand}
                <span style={{ color: "var(--green)" }}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 py-16">
        <h2
          className="mb-2 text-center text-xs uppercase tracking-widest"
          style={{ color: "var(--green)", letterSpacing: "0.3em" }}
        >
          Destacados
        </h2>
        <h3 className="mb-10 text-center text-2xl font-light" style={{ fontFamily: "serif" }}>
          La Colección
        </h3>
        <ThreeItemGrid />
      </section>

      {/* Carousel */}
      <section className="py-8">
        <h2
          className="mb-6 text-center text-xs uppercase tracking-widest"
          style={{ color: "var(--green)", letterSpacing: "0.3em" }}
        >
          Novedades & Más Vendidos
        </h2>
        <Carousel />
      </section>

      <Footer />
    </>
  );
}

