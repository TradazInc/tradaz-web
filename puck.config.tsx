import { Config, Slot } from "@puckeditor/core";
import { LuSearch } from "react-icons/lu";
import { Hero, HeroProps } from "./components/puck/body/Hero";
import {
  ProductGrid,
  ProductGridProps,
} from "./components/puck/body/ProductGrid";
import { AccountButton } from "./components/puck/header/AccountButton";
import { CartButton } from "./components/puck/header/CartButton";
import { Logo, LogoProps } from "./components/puck/header/Logo";
import { Spacer } from "./components/puck/header/Spacer";
import { ThemeToggle } from "./components/puck/header/ThemeToggle";
import { Layout } from "./components/puck/Layout";
import ProductSearch from "./components/shared/ProductSearch";
import { placeholderHeroImages, placeholderProducts } from "./data/placeholder";
import { Page } from "./schema/enums";
import type { StorefrontMetadata } from "./schema/puck";
import { createConfig } from "./utilities/storePage";

export interface Root {
  title?: string;
  header: Slot;
  body: Slot;
  footer: Slot;
}

export interface Components {
  Spacer: object;

  Logo: LogoProps;
  ThemeToggle: object;
  CartButton: object;
  AccountButton: object;
  ProductSearch: { placeholder: string };

  Hero: HeroProps;
  ProductGrid: ProductGridProps;
}

const categories = {
  layout: { components: ["Spacer"] },
  header: {
    components: [
      "Logo",
      "ProductSearch",
      "ThemeToggle",
      "CartButton",
      "AccountButton",
    ],
    visible: false,
  },
  body: { components: ["Hero", "ProductGrid"] },
  footer: { components: [] },
} satisfies Config<Components, Root>["categories"];

export type BodyComponent = (typeof categories.body.components)[number];

const root: Config<Components, Root>["root"] = {
  fields: {
    title: { type: "text" },
    header: {
      type: "slot",
      allow: categories.header.components,
      disallow: [
        ...categories.body.components,
        ...categories.footer.components,
      ],
    },
    body: {
      type: "slot",
      allow: categories.body.components,
      disallow: [
        ...categories.header.components,
        ...categories.footer.components,
      ],
    },
    footer: {
      type: "slot",
      allow: categories.footer.components,
      disallow: [
        ...categories.header.components,
        ...categories.body.components,
      ],
    },
  },
  defaultProps: { title: "", header: [], body: [], footer: [] },
  render: Layout,
};

const components: Config<Components, Root>["components"] = {
  // Layout components
  Spacer: {
    label: "Spacer",
    inline: true, // no Puck wrapper, so flex: 1 fills the header row
    permissions: { delete: true, duplicate: true, insert: true },
    render: Spacer,
  },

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
  ProductSearch: {
    label: "Product search",
    fields: { placeholder: { type: "text" } },
    defaultProps: { placeholder: "Explore products" },
    permissions: { delete: false, duplicate: false, insert: false },
    render: ({ puck, placeholder }) => {
      const { business } = puck.metadata as StorefrontMetadata;
      return (
        <ProductSearch
          businessId={business?.id}
          storeId={undefined} // all stores of the business
          placeholder={placeholder}
          searchField="productSearch" // the URL param the product grid filters by
          inline={puck.isEditing}
          startElement={<LuSearch />}
        />
      );
    },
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
    render: Hero,
  },
  ProductGrid: {
    defaultProps: { products: placeholderProducts },
    render: ({ products, puck }) => {
      const { business, initialProducts } = puck.metadata as StorefrontMetadata;
      return (
        <ProductGrid
          products={products}
          organizationId={business?.id}
          initialProducts={initialProducts}
        />
      );
    },
  },
};

// Everything available to a page. createConfig narrows the body for each one
const baseConfig: Config<Components, Root> = { categories, root, components };

// Body components each page accepts. Add a page's own components here as they're built
export const puckConfigs: Record<Page, Config> = {
  products: createConfig(baseConfig, ["Hero", "ProductGrid"]),
  product: createConfig(baseConfig, []),
  cart: createConfig(baseConfig, []),
  checkout: createConfig(baseConfig, []),
  orders: createConfig(baseConfig, []),
  order: createConfig(baseConfig, []),
  coupons: createConfig(baseConfig, []),
  signin: createConfig(baseConfig, []),
};
