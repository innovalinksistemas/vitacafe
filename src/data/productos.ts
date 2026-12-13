import type { ImageMetadata } from "astro";
import bolsa from "../assets/bolsa.png";

export interface Producto {
  name: string;
  price: string;
  description: string;
  image: ImageMetadata;
  /** Color del halo detrás de la bolsa */
  accent: string;
}

export const productos: Producto[] = [
  { name: "Arabica Coffee", price: "$9.75", description: "Tueste suave con notas frutales.", image: bolsa, accent: "#ead7b8" },
  { name: "Robusta Coffee", price: "$8.25", description: "Mayor cuerpo, sabor intenso.", image: bolsa, accent: "#dcc3a2" },
  { name: "Excelsa Coffee", price: "$8.75", description: "Aromático y exótico, perfil único.", image: bolsa, accent: "#ecd0a4" },
  { name: "Liberica Coffee", price: "$11.75", description: "Sabor fuerte, ideal para espresso.", image: bolsa, accent: "#d9bca6" },
];
