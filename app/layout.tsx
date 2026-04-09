import { CartProvider } from "components/cart/cart-context";
import { Navbar } from "components/layout/navbar";
import { WelcomeToast } from "components/welcome-toast";
import { GeistSans } from "geist/font/sans";
import { getCart } from "lib/shopify";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";
import { baseUrl } from "lib/utils";

const { SITE_NAME } = process.env;

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME ?? "ChifriScents",
    template: `%s | ${SITE_NAME ?? "ChifriScents"}`,
  },
  description:
    "Colección exclusiva de perfumes de lujo: Armaf, Creed, Dior, Rasasi, Lataffa y Afnan. Encontrá tu fragancia ideal.",
  keywords: ["perfumes", "fragancias", "lujo", "Armaf", "Creed", "Dior", "Rasasi", "Afnan", "Club de Nuit"],
  robots: {
    follow: true,
    index: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cart = getCart();

  return (
    <html lang="es" className={GeistSans.variable}>
      <body className="min-h-screen overflow-x-hidden" style={{ background: "var(--bg)", color: "#f0f0f0" }}>
        {/* Ambient orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <CartProvider cartPromise={cart}>
          <Navbar />
          <main className="relative z-10">
            {children}
            <Toaster
              closeButton
              toastOptions={{
                style: {
                  background: "#0b0f0b",
                  border: "1px solid rgba(0,230,118,0.25)",
                  color: "#f0f0f0",
                },
              }}
            />
            <WelcomeToast />
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
