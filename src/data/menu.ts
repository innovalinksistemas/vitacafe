export interface MenuItem {
  name: string;
  note?: string;
  single?: number;
  double?: number;
}

export interface MenuCategory {
  /** Pestaña en la que se muestra; categorías con la misma pestaña se agrupan. */
  tab: string;
  title: string;
  subtitle?: string;
  /** Si es true se muestra una sola columna de precio (usa `single`). */
  singlePrice?: boolean;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    tab: "Calientes",
    title: "Calientes",
    subtitle: "Hot",
    items: [
      { name: "Cappuccino", single: 1700, double: 2700 },
      { name: "Latte", single: 2000, double: 3000 },
      { name: "Latte Flavor", note: "Caramelo, Vainilla, Hazelnut", single: 2500, double: 3500 },
      { name: "Moka", single: 2500, double: 3500 },
      { name: "Flat White", double: 2300 },
      { name: "Espresso", single: 1500, double: 2000 },
      { name: "Espresso Macchiato", single: 1600 },
      { name: "Cortado", double: 2200 },
      { name: "Americano", single: 1500, double: 2000 },
      { name: "Drip Coffee / Café del Día", single: 1500, double: 2000 },
      { name: "Chocolate", single: 2000, double: 3000 },
      { name: "Chai Latte", single: 2200, double: 3500 },
      { name: "Matcha Latte", single: 2200, double: 3500 },
      { name: "Agua Dulce", single: 1500, double: 2000 },
      { name: "Té / Infusiones", single: 2000 },
    ],
  },
  {
    tab: "Frías",
    title: "Frías",
    subtitle: "Cold",
    items: [
      { name: "Iced Latte", single: 2000, double: 3000 },
      { name: "Iced Latte Flavor", note: "Caramelo, Vainilla, Hazelnut, Moka", single: 2500, double: 3500 },
      { name: "Cold Brew", single: 2000, double: 3000 },
      { name: "Iced Americano", single: 2000, double: 3000 },
      { name: "Espresso Tonic", single: 3000, double: 5000 },
      { name: "Chai Latte (frío)", single: 2200, double: 3500 },
      { name: "Matcha Latte (frío)", single: 2500, double: 3500 },
      { name: "Limonada", single: 2000, double: 3000 },
      { name: "Iced Té / Té Frío", single: 2000, double: 3000 },
    ],
  },
  {
    tab: "Filtrados y extras",
    title: "Pour Over",
    subtitle: "Métodos de filtrado",
    items: [{ name: "V60 / Kalita Wave", double: 3000 }],
  },
  {
    tab: "Filtrados y extras",
    title: "Adicionales",
    subtitle: "Extras",
    singlePrice: true,
    items: [
      { name: "Bebida vegetal", note: "Avena, Almendra, Soya", single: 300 },
      { name: "Extra Espresso Shot", single: 500 },
      { name: "Extra Pump Syrup", single: 250 },
    ],
  },
];
