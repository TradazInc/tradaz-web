import { Config, Slot } from "@puckeditor/core";
import { placeholderHeroImages, placeholderProducts } from "./data/placeholder";
import { Hero, HeroProps } from "./components/puck/body/Hero";
import { Layout } from "./components/puck/Layout";
import { AccountButton } from "./components/puck/header/AccountButton";
import { CartButton } from "./components/puck/header/CartButton";
import { Logo, LogoProps } from "./components/puck/header/Logo";
import { Spacer } from "./components/puck/header/Spacer";
import { ThemeToggle } from "./components/puck/header/ThemeToggle";
import {
  ProductGrid,
  ProductGridProps,
} from "./components/puck/body/ProductGrid";

export interface Root {
  title?: string;
  header: Slot;
  body: Slot;
  footer: Slot;
}

export interface Components {
  Logo: LogoProps;
  Spacer: object;
  ThemeToggle: object;
  CartButton: object;
  AccountButton: object;

  Hero: HeroProps;
  ProductGrid: ProductGridProps;
}

const categories = {
  header: {
    components: [
      "Logo",
      "Spacer",
      "ThemeToggle",
      "CartButton",
      "AccountButton",
    ],
    visible: false,
  },
  body: { components: ["Hero", "ProductGrid"] },
  footer: { components: [] },
} satisfies Config<Components, Root>["categories"];

export const puckConfig: Config<Components, Root> = {
  categories,
  root: {
    fields: {
      title: { type: "text" },
      header: {
        type: "slot",
        allow: ["Logo", "Spacer", "ThemeToggle", "CartButton", "AccountButton"],
        disallow: [],
      },
      body: {
        type: "slot",
        allow: [],
        disallow: [
          "Logo",
          "Spacer",
          "ThemeToggle",
          "CartButton",
          "AccountButton",
        ],
      },
      footer: {
        type: "slot",
        allow: [],
        disallow: [
          "Logo",
          "Spacer",
          "ThemeToggle",
          "CartButton",
          "AccountButton",
        ],
      },
    },
    defaultProps: { title: "", header: [], body: [], footer: [] },
    render: Layout,
  },
  components: {
    // Header Components
    Logo: {
      label: "Logo",
      fields: {
        height: { type: "number", label: "Height (px)", min: 16, max: 96 },
      },
      defaultProps: { height: 32 },
      permissions: { delete: false, duplicate: false, insert: false },
      render: Logo,
    },
    Spacer: {
      label: "Spacer",
      inline: true, // no Puck wrapper, so flex: 1 fills the header row
      permissions: { delete: false, duplicate: false, insert: false },
      render: Spacer,
    },
    ThemeToggle: {
      label: "Dark mode toggle",
      permissions: { delete: false, duplicate: false, insert: false },
      render: ThemeToggle,
    },
    CartButton: {
      label: "Cart button",
      permissions: { delete: false, duplicate: false, insert: false },
      render: CartButton,
    },
    AccountButton: {
      label: "Account button",
      permissions: { delete: false, duplicate: false, insert: false },
      render: AccountButton,
    },

    // Body Components
    Hero: {
      fields: {
        images: {
          type: "array",
          arrayFields: { image: { type: "text", label: "Image URL" } },
          defaultItemProps: { image: "" },
        },
      },
      defaultProps: { images: placeholderHeroImages },
      // Pages saved before the placeholders existed have an empty list; refill it
      resolveData: ({ props }) =>
        props.images?.length
          ? { props }
          : { props: { ...props, images: placeholderHeroImages } },
      render: Hero,
    },
    ProductGrid: {
      fields: {
        products: {
          type: "array",
          label: "Placeholder products (shown until the store has products)",
          arrayFields: {
            name: { type: "text" },
            description: { type: "textarea" },
            price: { type: "number", min: 0 },
            image: { type: "text", label: "Image URL" },
          },
          defaultItemProps: { name: "", description: "", price: 0, image: "" },
          getItemSummary: (item) => item.name || "Product",
        },
      },
      defaultProps: { products: placeholderProducts },
      // Pages saved before the placeholders existed have an empty list; refill it
      resolveData: ({ props }) =>
        props.products?.length
          ? { props }
          : { props: { ...props, products: placeholderProducts } },
      render: ProductGrid,
    },
  },
};
