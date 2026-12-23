import type { Data } from "@puckeditor/core";
import type { Components, Root } from "@/puck.config";

export const puckTemplate = {
  root: {
    props: {
      title: "Home",
      nav: [],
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
