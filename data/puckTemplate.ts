import type { Data } from "@puckeditor/core";
import type { Components, Root } from "@/puck.config";
import { placeholderHeroImages, placeholderProducts } from "./placeholder";

export const puckTemplate = {
  root: {
    props: {
      title: "Home",
      header: [
        { type: "Logo", props: { id: "Logo-template", height: 32 } },
        {
          type: "ProductSearch",
          props: {
            id: "ProductSearch-template",
            placeholder: "Explore products",
          },
        },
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
            images: placeholderHeroImages,
          },
        },
        {
          type: "ProductGrid",
          props: {
            id: "ProductGrid-template",
            products: placeholderProducts,
          },
        },
      ],
      footer: [],
    },
  },
  content: [],
  zones: {},
} satisfies Data<Components, Root>;
