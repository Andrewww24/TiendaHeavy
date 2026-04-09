import CartModal from "components/cart/modal";
import { getMenu } from "lib/shopify";
import { Menu } from "lib/shopify/types";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

const staticMenu: Menu[] = [
  { title: "Colección", path: "/search" },
  { title: "Armaf", path: "/search/armaf" },
  { title: "Rasasi", path: "/search/rasasi" },
  { title: "Afnan", path: "/search/afnan" },
  { title: "Creed", path: "/search/creed" },
];

export async function Navbar() {
  const shopifyMenu = await getMenu("next-js-frontend-header-menu");
  const menu = shopifyMenu.length ? shopifyMenu : staticMenu;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(7,7,7,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0,230,118,0.1)",
      }}
    >
      {/* Mobile menu */}
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={menu} />
        </Suspense>
      </div>

      <div className="flex w-full items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          prefetch={true}
          className="flex-none text-lg font-light tracking-widest uppercase"
          style={{ color: "#f0f0f0", letterSpacing: "0.2em" }}
        >
          Chifri<span style={{ color: "var(--green)" }}>·</span>Scents
        </Link>

        {/* Desktop nav links */}
        {menu.length > 0 && (
          <ul className="hidden gap-6 text-xs md:flex md:items-center" style={{ letterSpacing: "0.15em" }}>
            {menu.map((item: Menu) => (
              <li key={item.title}>
                <Link
                  href={item.path}
                  prefetch={true}
                  className="uppercase text-neutral-500 transition-colors duration-200 hover:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Search + Cart */}
        <div className="ml-auto flex items-center gap-4">
          <div className="hidden md:block">
            <Suspense fallback={<SearchSkeleton />}>
              <Search />
            </Suspense>
          </div>
          <CartModal />
        </div>
      </div>
    </nav>
  );
}
