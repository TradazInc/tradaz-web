import type { Data } from "@puckeditor/core";
import type { Components, Root } from "@/puck.config";

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const puckTemplate = {
  root: {
    props: {
      title: "Home",
      header: [
        { type: "Logo", props: { id: "Logo-template", height: 32 } },
        { type: "Spacer", props: { id: "Spacer-template" } },
        { type: "ThemeToggle", props: { id: "ThemeToggle-template" } },
        { type: "CartButton", props: { id: "CartButton-template" } },
        { type: "AccountButton", props: { id: "AccountButton-template" } },
      ],
      body: [
        {
          type: "Hero",
          props: {
            id: "Hero-template",
            // Placeholders until the store has approved products
            images: [
              { image: unsplash("photo-1441986300917-64674bd600d8") },
              { image: unsplash("photo-1472851294608-062f824d29cc") },
              { image: unsplash("photo-1523275335684-37898b6baf30") },
              { image: unsplash("photo-1505740420928-5e560c06d30e") },
              { image: unsplash("photo-1542291026-7eec264c27ff") },
            ],
          },
        },
        {
          type: "ProductGrid",
          props: {
            id: "ProductGrid-template",
            // Placeholders until the store has approved products
            products: [
              {
                name: "Knit Fringe Poncho",
                description:
                  "Lightweight cream knit with a relaxed fit and fringed hem.",
                price: 18500,
                image: unsplash("photo-1434389677669-e08b4cac3105"),
              },
              {
                name: "Running Sneakers",
                description:
                  "Breathable everyday trainers with a cushioned sole.",
                price: 42000,
                image: unsplash("photo-1491553895911-0055eca6402d"),
              },
              {
                name: "Smart Watch",
                description:
                  "Fitness tracking, notifications and all-day battery.",
                price: 65000,
                image: unsplash("photo-1546868871-7041f2a55e12"),
              },
              {
                name: "City Backpack",
                description:
                  "Water-resistant daypack with a padded laptop sleeve.",
                price: 24000,
                image: unsplash("photo-1553062407-98eeb64c6a62"),
              },
              {
                name: "Suede Brogues",
                description:
                  "Teal suede lace-ups with classic brogue detailing.",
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
                description:
                  "Comfortable wired headphones with rich, balanced sound.",
                price: 21000,
                image: unsplash("photo-1583394838336-acd977736f90"),
              },
              {
                name: "Lifestyle Sneakers",
                description: "Retro-inspired trainers in white and coral.",
                price: 45000,
                image: unsplash("photo-1600185365483-26d7a4cc7519"),
              },
            ],
          },
        },
      ],
      footer: [],
    },
  },
  content: [],
  zones: {},
} satisfies Data<Components, Root>;
