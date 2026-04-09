import type { Product } from "lib/shopify/types";

const makeVariant = (price: string) => ({
  id: `gid://local/variant/${Math.random().toString(36).slice(2)}`,
  title: "100ml EDP",
  availableForSale: true,
  selectedOptions: [{ name: "Tamaño", value: "100ml EDP" }],
  price: { amount: price, currencyCode: "USD" },
});

const makeImage = (url: string, alt: string) => ({
  url,
  altText: alt,
  width: 500,
  height: 500,
});

const p = (
  id: string,
  title: string,
  brand: string,
  gender: string,
  imagePath: string,
  price: string,
  description: string,
  tags: string[],
  badge?: string
): Product => {
  const handle = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  const imageUrl = `/perfumes/${imagePath.replace("Perfumes/", "")}`;
  const img = makeImage(imageUrl, title);
  const allTags = [brand, gender, ...tags, ...(badge ? [badge] : [])];

  return {
    id: `gid://local/product/${id}`,
    handle,
    availableForSale: true,
    title,
    description,
    descriptionHtml: `<p>${description}</p>`,
    options: [{ id: "opt-size", name: "Tamaño", values: ["100ml EDP"] }],
    priceRange: {
      maxVariantPrice: { amount: price, currencyCode: "USD" },
      minVariantPrice: { amount: price, currencyCode: "USD" },
    },
    variants: [makeVariant(price)],
    featuredImage: img,
    images: [img],
    seo: { title, description },
    tags: allTags,
    updatedAt: new Date().toISOString(),
  };
};

export const localProducts: Product[] = [
  // ── ARMAF ──────────────────────────────────────────────────────────────────
  p("1", "Club de Nuit Intense Man", "Armaf", "hombre", "Armaf/club the nuit intense man.png", "29.99", "Fragancia icónica inspirada en Aventus. Notas de piña, bergamota y abedul ruso con base de almizcle y ámbar.", ["cítrico", "amaderado", "noche"], "mas-vendido"),
  p("2", "Island Bliss", "Armaf", "unisex", "Armaf/Armaf island bliss.png", "24.99", "Fragancia tropical con notas de mango, coco y brisa marina. Perfecta para el verano.", ["tropical", "fresco", "día"]),
  p("3", "Odyssey Mandarin Sky", "Armaf", "unisex", "Armaf/Armaf odyssey mandarin sky.png", "24.99", "Fresca y energética con mandarina, bergamota y lima. Base de cedro y vetiver.", ["cítrico", "fresco", "día"]),
  p("4", "Club de Nuit Femme", "Armaf", "mujer", "Armaf/CLUB-DE-NUIT mujer.png", "27.99", "Elegante fragancia femenina con naranja, bergamota, rosa y base de vainilla.", ["floral", "dulce", "noche"]),
  p("5", "Club de Nuit Urban Elixir", "Armaf", "unisex", "Armaf/Club-de-Nuit-Urban-Elixir.png", "32.99", "Oriental y seductor. Bergamota oscura, rosa, jazmín y base de oud y ámbar.", ["oriental", "amaderado", "noche"]),
  p("6", "Mandarin Sky Elixir", "Armaf", "hombre", "Armaf/mandarinn sky elixir.png", "26.99", "Versión intensificada del clásico. Mandarina, lavanda y base de cedro y vetiver.", ["cítrico", "fresco", "día"]),
  p("7", "Odyssey Homme", "Armaf", "hombre", "Armaf/oddysey homme .png", "24.99", "Fresco y versátil. Bergamota, cilantro, lavanda y base de cedro y musgo de roble.", ["fresco", "amaderado", "día"]),
  p("8", "Odyssey Artisto", "Armaf", "hombre", "Armaf/odyssey-artisto.png", "26.99", "Sofisticado y oscuro. Pimienta negra, bergamota, cedro y base de vetiver y patchouli.", ["amaderado", "especiado", "noche"]),
  p("9", "Odyssey Bahamas", "Armaf", "unisex", "Armaf/ODYSSEY-BA-HA-MAS-UNSIEX-100ML-EDP-ARMAF.jpg", "25.99", "Evasión tropical con piña, coco y lima. Base de almizcle y sándalo.", ["tropical", "fresco", "verano"]),
  p("10", "Odyssey Spectra Blue", "Armaf", "unisex", "Armaf/ODYSSEY-SPECTRA-UNISEX-100ML-EDP-ARMAF Blue edition.png", "25.99", "Acuático y moderno. Bergamota, menta acuática y base de ambroxan y cedro.", ["acuático", "fresco", "día"]),
  p("11", "Odyssey Spectra", "Armaf", "unisex", "Armaf/ODYSSEY-SPECTRA-UNISEX-100ML-EDP-ARMAF.png", "25.99", "Elegante y versátil. Bergamota, cardamomo y base de cedro y benjuí.", ["amaderado", "especiado", "noche"]),
  p("12", "Odyssey White", "Armaf", "unisex", "Armaf/ODYSSEY-WHITE.jpg", "24.99", "Limpio y puro. Bergamota, violeta, rosa y base de almizcle blanco y sándalo.", ["fresco", "floral", "día"]),
  p("13", "Odyssey Candee", "Armaf", "mujer", "Armaf/Odyssey-Candee-para-Mujer.png", "25.99", "Tropical y dulce. Maracuyá, coco, fresia y base de vainilla y madera blanca.", ["tropical", "dulce", "fresco"], "nuevo"),
  p("14", "Odyssey Aqua", "Armaf", "hombre", "Armaf/odyssey aqua.png", "24.99", "Acuático y refrescante. Bergamota, lima, lavanda y base de ambroxan.", ["acuático", "fresco", "verano"]),
  p("15", "Odyssey Aoud", "Armaf", "hombre", "Armaf/odyssey aoud.png", "29.99", "Intenso y oriental. Azafrán, oud, rosa y base de sándalo y ámbar.", ["oriental", "especiado", "noche"]),
  p("16", "Club de Nuit Intense Mujer", "Armaf", "mujer", "Armaf/Armaf Club de nuit intense mujer .png", "27.99", "La versión femenina del icónico Club de Nuit. Naranja, bergamota y base de vainilla.", ["floral", "cítrico", "noche"]),
  p("17", "Club de Nuit Iconic", "Armaf", "hombre", "Armaf/club the nuit iconic.png", "29.99", "La evolución del clásico. Bergamota, iris y base de vetiver y patchouli.", ["amaderado", "especiado", "noche"]),
  p("18", "Club de Nuit Urban Man", "Armaf", "hombre", "Armaf/Club the nuit urban man.jpg", "27.99", "Masculino y urbano. Bergamota, cardamomo, rosa y base de cedro y oud.", ["amaderado", "especiado", "noche"]),
  p("19", "Dubai Kunafa Chocolat", "Armaf", "unisex", "Armaf/armaf dubai kunafa chocolat.webp", "26.99", "Gourmand irresistible. Chocolate, café, caramelo y base de sándalo y ámbar dulce.", ["dulce", "gourmand", "noche"]),
  p("20", "Odyssey Toffee Coffee", "Armaf", "unisex", "Armaf/odyssey-toffee-coffee-armaf-100-ml-edp.png", "26.99", "Delicioso y adictivo. Toffee, caramelo, café y base de vainilla y sándalo.", ["dulce", "gourmand", "noche"]),
  p("21", "Eter Desert Night", "Armaf", "unisex", "Armaf/armaf eter desert night.png", "27.99", "Misterioso y sensual. Azafrán, oud, rosa y base de ámbar y patchouli.", ["oriental", "especiado", "noche"]),
  p("22", "Eter Desert Rose", "Armaf", "mujer", "Armaf/armaf eter desert rose.png", "26.99", "Rosa en todo su esplendor. Bergamota, rosa de Damasco y base de almizcle y sándalo.", ["floral", "romántico", "día"]),
  p("23", "Eter Desert Oasis", "Armaf", "unisex", "Armaf/armaf eter desert oasis.png", "25.99", "Fresco y mineral. Brisa marina, loto y base de almizcle blanco y sándalo.", ["acuático", "fresco", "verano"]),
  p("24", "Delights Bom Bom", "Armaf", "mujer", "Armaf/armaf delights bom bom.jpg", "24.99", "Juguetón y tropical. Frutas tropicales, maracuyá y base de vainilla y madera.", ["tropical", "dulce", "verano"]),
  p("25", "Club Sillage", "Armaf", "hombre", "Armaf/ARMAF CLUB SILLAGE HOMBRE 105 ML EDP.png", "27.99", "Clásico y elegante. Bergamota, lavanda, vetiver y base de ámbar.", ["amaderado", "fresco", "día"]),

  // ── RASASI ─────────────────────────────────────────────────────────────────
  p("26", "Hawas Cobra", "Rasasi", "hombre", "Rasasi/hawas cobra.png", "27.99", "Oscuro y poderoso. Pimienta negra, cuero y base de oud y ámbar.", ["oriental", "especiado", "noche"]),
  p("27", "Hawas Pink", "Rasasi", "mujer", "Rasasi/hawas pink.png", "24.99", "Fresco y femenino. Bergamota, frutos rojos, rosa y base de vainilla.", ["floral", "fresco", "día"]),
  p("28", "Hawas Atlantis", "Rasasi", "hombre", "Rasasi/Hawas-Atlantis.webp", "25.99", "Acuático y vibrante. Menta, agua de mar, lavanda y base de ambroxan.", ["acuático", "fresco", "verano"]),
  p("29", "Hawas Black", "Rasasi", "hombre", "Rasasi/Hawas-Black.png", "27.99", "Intenso y oscuro. Pimienta negra, cuero, oud y base de ámbar negro.", ["oriental", "especiado", "noche"]),
  p("30", "Hawas Diva", "Rasasi", "mujer", "Rasasi/Hawas-Diva.png", "25.99", "Sofisticado y floral. Bergamota, iris, geranio y base de sándalo.", ["floral", "amaderado", "noche"]),
  p("31", "Hawas Elixir", "Rasasi", "hombre", "Rasasi/hawas-elixir.png", "28.99", "Especia y lujo. Azafrán, oud, rosa y base de ámbar y vainilla.", ["oriental", "especiado", "noche"]),
  p("32", "Hawas Fire", "Rasasi", "hombre", "Rasasi/hawas-fire.png", "26.99", "Ardiente e intenso. Cardamomo, pimienta rosa y base de oud ahumado.", ["especiado", "oriental", "noche"]),
  p("33", "Hawas London", "Rasasi", "hombre", "Rasasi/HAWAS-LONDON.png", "26.99", "Sofisticado urbano. Bergamota, lavanda, vetiver y base de cuero.", ["amaderado", "fresco", "día"], "nuevo"),
  p("34", "Hawas Tropical", "Rasasi", "unisex", "Rasasi/hawas-tropical.jpg", "24.99", "Paraíso tropical. Maracuyá, mango, coco y base de vainilla y madera.", ["tropical", "fresco", "verano"]),
  p("35", "Hawas For Him", "Rasasi", "hombre", "Rasasi/hawas for him.jpeg", "25.99", "Fresco y clásico. Bergamota, lavanda, cedro y base de vetiver.", ["fresco", "amaderado", "día"], "mas-vendido"),
  p("36", "Hawas For Her", "Rasasi", "mujer", "Rasasi/hawas for her.jpg", "24.99", "Floral y sensual. Bergamota, rosa, violeta y base de vainilla y sándalo.", ["floral", "romántico", "día"]),
  p("37", "Hawas Ice", "Rasasi", "hombre", "Rasasi/hawas ice.webp", "24.99", "Glacial e intenso. Menta glacial, eucalipto y base de cedro y ámbar frío.", ["acuático", "fresco", "verano"]),
  p("38", "Hawas Viper", "Rasasi", "hombre", "Rasasi/hawas viper.png", "27.99", "Oscuro y misterioso. Pimienta negra, cuero, oud y base de ámbar oscuro.", ["oriental", "especiado", "noche"]),
  p("39", "Malibu", "Rasasi", "unisex", "Rasasi/malibu.jpg", "24.99", "Playa y libertad. Brisa marina, coco y base de almizcle blanco y ámbar.", ["acuático", "tropical", "verano"]),

  // ── AFNAN ──────────────────────────────────────────────────────────────────
  p("40", "9pm", "Afnan", "hombre", "Afnan/afnan 9pm.png", "22.99", "Elegante y seductor. Bergamota, manzana, rosa y base de almizcle y vainilla.", ["floral", "dulce", "noche"], "mas-vendido"),
  p("41", "9pm Night Out", "Afnan", "hombre", "Afnan/AFNAN 9PM NIGHT OUT HOMBRE 100 ML EDP.jpg.jpg", "24.99", "Intenso para la noche. Bergamota, oud, cedro y base de ámbar y vetiver.", ["oriental", "especiado", "noche"], "nuevo"),
  p("42", "9pm Femme", "Afnan", "mujer", "Afnan/9 pm mujer.jpg", "22.99", "Feminidad elegante. Naranja sanguina, rosa, iris y base de cedro y vainilla.", ["floral", "cítrico", "noche"]),
  p("43", "9pm Elixir", "Afnan", "unisex", "Afnan/afnan 9pm elixir.png", "25.99", "La versión más rica. Azafrán, rosa, ámbar y base de vainilla oscura.", ["oriental", "especiado", "noche"], "nuevo"),
  p("44", "9am", "Afnan", "hombre", "Afnan/Afnan 9am.png", "21.99", "Fresco y matutino. Naranja, bergamota, jazmín y base de cedro y almizcle.", ["cítrico", "fresco", "día"]),
  p("45", "9am Dive", "Afnan", "hombre", "Afnan/Afnan 9am Dive.png", "22.99", "Acuático y dinámico. Brisa marina, bergamota, lavanda y base de cedro.", ["acuático", "fresco", "verano"]),
  p("46", "Supremacy in Oud", "Afnan", "unisex", "Afnan/Afnan Supremacy in oud.webp", "26.99", "Riqueza árabe. Azafrán, rosa, oud y base de ámbar y almizcle.", ["oriental", "especiado", "noche"]),
  p("47", "Supremacy Purple", "Afnan", "hombre", "Afnan/afnan-supremacy-purple.png", "23.99", "Elegante y versátil. Menta, iris, violeta y base de almizcle blanco.", ["fresco", "floral", "día"]),
  p("48", "Supremacy Silver", "Afnan", "hombre", "Afnan/supremacy silver afnan.jpg", "23.99", "Clásico y sofisticado. Bergamota, jazmín, cedro y base de vetiver.", ["fresco", "amaderado", "día"]),
  p("49", "Supremacy in Heaven", "Afnan", "hombre", "Afnan/SUPREMACY-IN-HEAVEN-HOMBRE-100ML-EDP-AFNAN.png", "23.99", "Ligero y celestial. Bergamota, lavanda, sándalo y base de almizcle blanco.", ["fresco", "floral", "día"]),
  p("50", "Supremacy Pink", "Afnan", "mujer", "Afnan/SUPREMACY-PINK-MUJER-100ML-EDP-AFNAN.png", "23.99", "Fresco y femenino. Frutos rojos, rosa, fresia y base de vainilla.", ["floral", "fresco", "día"]),
  p("51", "Zimaya Tiramisu Coco", "Afnan", "unisex", "Afnan/afnan zimaya tiramisu coco.png", "24.99", "Gourmand adictivo. Coco, café, caramelo y base de vainilla y sándalo.", ["dulce", "gourmand", "noche"]),

  // ── CREED ──────────────────────────────────────────────────────────────────
  p("52", "Aventus", "Creed", "hombre", "Creed/Creed Aventus Hombre 100 ml EDP — ₡210 000.png", "299.99", "El rey de los perfumes modernos. Piña ahumada, abedul, patchouli y vetiver.", ["amaderado", "especiado", "día"], "mas-vendido"),
  p("53", "Absolu Aventus", "Creed", "hombre", "Creed/Creed Absolu Aventus Hombre 100 ml EDP — ₡298 000.png", "399.99", "La versión definitiva de Aventus. Piña, oud y base de ámbar profundo.", ["oriental", "amaderado", "noche"], "nuevo"),
  p("54", "Aventus Cologne", "Creed", "hombre", "Creed/Creed Aventus Cologne Hombre 100 ml EDP — ₡165 000.webp", "219.99", "Aventus refrescante. Bergamota, lavanda, litchi y base de vetiver.", ["cítrico", "fresco", "día"]),
  p("55", "Viking Cologne", "Creed", "hombre", "Creed/Creed Viking Cologne Hombre 100 ml EDP — ₡163 500.png", "215.99", "Fresco y varonil. Notas cítricas, lavanda y base de almizcle y ámbar.", ["fresco", "amaderado", "día"]),
  p("56", "Green Irish Tweed", "Creed", "hombre", "Creed/Creed Green Irish Tweed 100 ml EDP — ₡166 000.png", "220.99", "Un clásico eterno. Verbena, iris, sándalo y base de vetiver.", ["fresco", "amaderado", "día"]),
  p("57", "Himalaya", "Creed", "hombre", "Creed/Creed Himalaya 100 ml EDP — ₡144 000.png", "189.99", "Montañas y frescura. Bergamota, jazmín, cedro y base de sándalo.", ["fresco", "amaderado", "día"]),
  p("58", "Neroli Sauvage", "Creed", "unisex", "Creed/Creed Neroli Sauvage Unisex 100 ml EDP — ₡145 000.png", "192.99", "Mediterráneo y luminoso. Neroli, jazmín, rosa y base de sándalo.", ["floral", "cítrico", "día"]),

  // ── DIOR ───────────────────────────────────────────────────────────────────
  p("59", "Sauvage Elixir", "Dior", "hombre", "Dior/sauvage elixir.png", "189.99", "El Sauvage más intenso. Canela, cardamomo, sándalo y base de ámbar y vetiver.", ["especiado", "amaderado", "noche"], "mas-vendido"),

  // ── LATAFFA ────────────────────────────────────────────────────────────────
  p("60", "Asad Elixir", "Lataffa", "hombre", "Lataffa/lataffa asad elixir.png", "28.99", "Poderoso y oriental. Azafrán, oud, rosa y base de ámbar y almizcle.", ["oriental", "especiado", "noche"]),
  p("61", "Give Me Gourmand Vanilla Freak", "Lataffa", "unisex", "Lataffa/Lataffa give me gourmand vanilla freak.png", "22.99", "Vainilla pura y adictiva. Notas de vainilla, caramelo y almizcle cremoso.", ["dulce", "gourmand", "noche"]),
];

// Featured products for homepage (3 items)
export const featuredProducts: Product[] = [
  localProducts.find((p) => p.title === "Club de Nuit Intense Man")!,
  localProducts.find((p) => p.title === "Aventus")!,
  localProducts.find((p) => p.title === "Sauvage Elixir")!,
];

// Carousel products (new + best sellers)
export const carouselProducts: Product[] = localProducts.filter((p) =>
  p.tags.some((t) => t === "mas-vendido" || t === "nuevo")
);

// Get products by brand
export function getProductsByBrand(brand: string): Product[] {
  return localProducts.filter((p) =>
    p.tags.some((t) => t.toLowerCase() === brand.toLowerCase())
  );
}

// Get product by handle
export function getLocalProduct(handle: string): Product | undefined {
  return localProducts.find((p) => p.handle === handle);
}

export default localProducts;
