import type { HeroProps } from "@/components/puck/body/Hero";
import type { ProductGridProps } from "@/components/puck/body/ProductGrid";

export const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

/** Placeholder slides, shown in a Hero until the merchant adds their own images. */
export const placeholderHeroImages = [
  { image: unsplash("photo-1441986300917-64674bd600d8") }, // clothing store
  { image: unsplash("photo-1472851294608-062f824d29cc") }, // shop interior
  { image: unsplash("photo-1523275335684-37898b6baf30") }, // watch
  { image: unsplash("photo-1505740420928-5e560c06d30e") }, // headphones
  { image: unsplash("photo-1542291026-7eec264c27ff") }, // sneaker
] satisfies HeroProps["images"];

/** Placeholder products, shown in a ProductGrid until the store has approved products. */
export const placeholderProducts = [
  {
    name: "Knit Fringe Poncho",
    description: "Lightweight cream knit with a relaxed fit and fringed hem.",
    price: 18500,
    image: unsplash("photo-1434389677669-e08b4cac3105"),
  },
  {
    name: "Running Sneakers",
    description: "Breathable everyday trainers with a cushioned sole.",
    price: 42000,
    image: unsplash("photo-1491553895911-0055eca6402d"),
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking, notifications and all-day battery.",
    price: 65000,
    image: unsplash("photo-1546868871-7041f2a55e12"),
  },
  {
    name: "City Backpack",
    description: "Water-resistant daypack with a padded laptop sleeve.",
    price: 24000,
    image: unsplash("photo-1553062407-98eeb64c6a62"),
  },
  {
    name: "Suede Brogues",
    description: "Teal suede lace-ups with classic brogue detailing.",
    price: 38000,
    image: unsplash("photo-1560343090-f0409e92791a"),
  },
  {
    name: "Classic Sunglasses",
    description: "Polarised lenses in a timeless black frame.",
    price: 12500,
    image: unsplash("photo-1572635196237-14b3f281503f"),
  },
  {
    name: "Over-Ear Headphones",
    description: "Comfortable wired headphones with rich, balanced sound.",
    price: 21000,
    image: unsplash("photo-1583394838336-acd977736f90"),
  },
  {
    name: "Lifestyle Sneakers",
    description: "Retro-inspired trainers in white and coral.",
    price: 45000,
    image: unsplash("photo-1600185365483-26d7a4cc7519"),
  },
] satisfies ProductGridProps["products"];
