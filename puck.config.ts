import { Config } from "@puckeditor/core";
import { Hero, HeroProps } from "./components/puck/Hero";
import { ProductCard } from "./components/puck/ProductCard";
import { Grid, GridProps } from "./components/puck/Grid";

export interface Components {
  Hero: HeroProps;
  ProductCard: {};
  Grid: GridProps;
}

const categories = {
  layout: { components: ["Grid"] },
  navigation: { components: [] },
  media: { components: ["Hero"] },
  catalog: { components: ["ProductCard"] },
  promotions: { components: [] },
  typography: { components: [] },
} satisfies Config<Components>["categories"];

export const puckConfig: Config<Components> = {
  categories,
  components: {
    Grid: {
      fields: {
        Content: { type: "slot", allow: categories.catalog.components },
      },
      render: Grid,
    },
    Hero: {
      fields: { title: { type: "text" } },
      render: Hero,
    },
    ProductCard: { render: ProductCard },
  },
};
