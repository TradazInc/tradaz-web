import { Config } from "@puckeditor/core";
import { Body, BodyProps } from "./components/puck/Body";
import { Footer, FooterProps } from "./components/puck/Footer";
import { Header, HeaderProps } from "./components/puck/Header";
import { Hero, HeroProps } from "./components/puck/Hero";
import { ProductGrid, ProductGridProps } from "./components/puck/ProductGrid";

export interface Components {
  Header: HeaderProps;
  Body: BodyProps;
  Footer: FooterProps;
  
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
}

const categories = {
  layout: { components: ["Header", "Body", "Footer"] },
  section: { components: ["Hero", "ProductGrid"] },
  blocks: { components: [] },
} satisfies Config<Components>["categories"];

export const puckConfig: Config<Components> = {
  categories,
  components: {
    Header: { render: Header },
    Body: { render: Body },
    Footer: { render: Footer },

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
