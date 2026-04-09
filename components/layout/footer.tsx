import Link from "next/link";
import { getMenu } from "lib/shopify";
import { Menu } from "lib/shopify/types";

const footerStaticLinks: Menu[] = [
  { title: "Colección", path: "/search" },
  { title: "Armaf", path: "/search/armaf" },
  { title: "Rasasi", path: "/search/rasasi" },
  { title: "Afnan", path: "/search/afnan" },
  { title: "Creed", path: "/search/creed" },
  { title: "Dior", path: "/search/dior" },
];

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const shopifyMenu = await getMenu("next-js-frontend-footer-menu");
  const links = shopifyMenu.length ? shopifyMenu : footerStaticLinks;

  return (
    <footer
      className="relative z-10 mt-16 text-sm"
      style={{ borderTop: "1px solid var(--border)", color: "#7a7a7a" }}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:gap-16">
        {/* Brand */}
        <div className="flex-none">
          <Link
            href="/"
            className="text-lg font-light uppercase tracking-widest"
            style={{ color: "#f0f0f0", letterSpacing: "0.2em" }}
          >
            Chifri<span style={{ color: "var(--green)" }}>·</span>Scents
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed">
            Fragancias para momentos únicos. Una delicada selección de perfumes de lujo.
          </p>
          {/* WhatsApp */}
          <a
            href="https://wa.me/50687086834?text=Hola!%20Me%20gustaría%20consultar%20sobre%20un%20perfume."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs uppercase tracking-wider transition-colors duration-200"
            style={{ border: "1px solid var(--border)", color: "var(--green)" }}
          >
            💬 Consultar por WhatsApp
          </a>
        </div>

        {/* Links */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-widest" style={{ color: "var(--green)" }}>
            Colección
          </p>
          <ul className="flex flex-col gap-3">
            {links.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.path}
                  className="text-xs uppercase tracking-wider transition-colors duration-200 hover:text-white"
                  style={{ letterSpacing: "0.1em" }}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="py-4 text-center text-xs"
        style={{ borderTop: "1px solid var(--border)", color: "#3a3a3a" }}
      >
        © {currentYear} ChifriScents · Todos los derechos reservados
      </div>
    </footer>
  );
}
