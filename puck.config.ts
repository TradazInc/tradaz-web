import { Config, Slot } from "@puckeditor/core";
import { Hero, HeroProps } from "./components/puck/Hero";
import { Layout } from "./components/puck/Layout";
import { ProductGrid, ProductGridProps } from "./components/puck/ProductGrid";

export interface Components {
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
}

export interface Root {
  title?: string;
  nav: Slot;
  body: Slot;
  footer: Slot;
}

const categories = {
  section: { components: ["Hero", "ProductGrid"] },
  blocks: { components: [] },
} satisfies Config<Components, Root>["categories"];

export const puckConfig: Config<Components, Root> = {
  categories,
  root: {
    fields: {
      title: { type: "text" },
      nav: { type: "slot", allow: [] },
      body: { type: "slot", disallow: [] },
      footer: { type: "slot", disallow: [] },
    },
    defaultProps: { title: "", nav: [], body: [], footer: [] },
    render: Layout,
  },
  components: {
    Hero: {
      fields: {
        images: {
          type: "array",
          arrayFields: { image: { type: "text" } },
        },
      },
      render: Hero,
    },
    ProductGrid: {
      fields: {
        products: {
          type: "array",
          arrayFields: { name: { type: "text" }, price: { type: "number" } },
        },
      },
      render: ProductGrid,
    },
  },
};
