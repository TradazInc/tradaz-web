import { Config, Slot } from "@puckeditor/core";
import type { StorefrontMetadata } from "./schema/puck";
import { placeholderHeroImages, placeholderProducts } from "./data/placeholder";
import { Hero, HeroProps } from "./components/puck/body/Hero";
import { Layout } from "./components/puck/Layout";
import { AccountButton } from "./components/puck/header/AccountButton";
import { CartButton } from "./components/puck/header/CartButton";
import { Logo, LogoProps } from "./components/puck/header/Logo";
import { Spacer } from "./components/puck/header/Spacer";
import { ThemeToggle } from "./components/puck/header/ThemeToggle";
import ProductSearch from "./components/shared/ProductSearch";
import {
  ProductGrid,
  ProductGridProps,
} from "./components/puck/body/ProductGrid";
import { CiSearch } from "react-icons/ci";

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

export const puckConfig: Config<Components, Root> = {
  categories,
  root: {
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
  },
  components: {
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
            startElement={<CiSearch />}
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
        const { business, initialProducts } =
          puck.metadata as StorefrontMetadata;
        return (
          <ProductGrid
            products={products}
            organizationId={business?.id}
            initialProducts={initialProducts}
          />
        );
      },
    },
  },
};
