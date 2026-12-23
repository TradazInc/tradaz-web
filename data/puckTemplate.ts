import type { Data } from "@puckeditor/core";
import type { Components, Root } from "@/puck.config";

export const puckTemplate = {
  root: {
    props: {
      title: "Home",
      header: [
        { type: "Logo", props: { id: "Logo-template", height: 32 } },
        { type: "ThemeToggle", props: { id: "ThemeToggle-template" } },
        { type: "CartButton", props: { id: "CartButton-template" } },
        { type: "AccountButton", props: { id: "AccountButton-template" } },
      ],
      body: [
        { type: "Hero", props: { id: "Hero-template", images: [] } },
        {
          type: "ProductGrid",
          props: { id: "ProductGrid-template", products: [] },
        },
      ],
      footer: [],
    },
  },
  content: [],
  zones: {},
} satisfies Data<Components, Root>;
