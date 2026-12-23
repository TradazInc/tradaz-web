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
          props: { id: "ProductGrid-template", products: [] },
        },
      ],
      footer: [],
    },
  },
  content: [],
  zones: {},
} satisfies Data<Components, Root>;
