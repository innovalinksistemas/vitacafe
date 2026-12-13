import type { ImageMetadata } from "astro";
import catarata from "../assets/catarata.jpg";

/** Íconos disponibles para los puntos destacados (ver Cafeterias.astro) */
export type HighlightIcon = "forest" | "terrace" | "camera" | "pin" | "togo";

export interface Cafeteria {
  name: string;
  /** Nombre corto para listas (footer) */
  shortName: string;
  /** Etiqueta corta sobre la foto */
  badge: string;
  /** Una frase que resume el ambiente del lugar */
  tagline: string;
  highlights: { icon: HighlightIcon; label: string }[];
  address: string;
  hours: string;
  mapUrl: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const cafeterias: Cafeteria[] = [
  {
    name: "Vita Café Catarata",
    shortName: "Catarata",
    badge: "Junto a la catarata",
    tagline: "Un rancho abierto en medio del bosque, a la entrada de la catarata Río Fortuna.",
    highlights: [
      { icon: "forest", label: "Rodeada de bosque" },
      { icon: "terrace", label: "Terraza al aire libre" },
      { icon: "camera", label: "Letras FORTUNA para fotos" },
    ],
    address: "Frente al parqueo de la catarata Río Fortuna, La Fortuna",
    hours: "8:00 AM – 4:30 PM (Lun – Dom)",
    mapUrl: "https://maps.app.goo.gl/44HbdS2UAW4t46BD7",
    image: catarata,
    imageAlt: "Cafetería Vita Café junto a la catarata Río Fortuna",
  },
  {
    name: "Vita Café Centro",
    shortName: "Centro",
    badge: "En el centro",
    tagline: "En pleno centro de La Fortuna, perfecto para tu café antes de salir de tour.",
    highlights: [
      { icon: "pin", label: "Ubicación céntrica" },
      { icon: "togo", label: "Para llevar rápido" },
    ],
    address: "50 metros norte del Banco Popular, La Fortuna",
    hours: "8:00 AM – 5:00 PM (Lun – Sáb)",
    mapUrl: "https://maps.app.goo.gl/iPmFReZt1Gop8Zq69",
    // TODO: reemplazar por una foto de la sucursal del centro
    image: catarata,
    imageAlt: "Cafetería Vita Café en el centro de La Fortuna",
  },
];
