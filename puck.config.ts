import { Config, Slot } from "@puckeditor/core";
import { Hero, HeroProps } from "./components/puck/body/Hero";
import { Layout } from "./components/puck/Layout";
import { AccountButton } from "./components/puck/header/AccountButton";
import { CartButton } from "./components/puck/header/CartButton";
import { Logo, LogoProps } from "./components/puck/header/Logo";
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
  ThemeToggle: object;
  CartButton: object;
  AccountButton: object;

  Hero: HeroProps;
  ProductGrid: ProductGridProps;
}

const categories = {
  header: {
    components: ["Logo", "ThemeToggle", "CartButton", "AccountButton"],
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
        allow: ["Logo", "ThemeToggle", "CartButton", "AccountButton"],
        disallow: [],
      },
      body: {
        type: "slot",
        allow: [],
        disallow: ["Logo", "ThemeToggle", "CartButton", "AccountButton"],
      },
      footer: {
        type: "slot",
        allow: [],
        disallow: ["Logo", "ThemeToggle", "CartButton", "AccountButton"],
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
