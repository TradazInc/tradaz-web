import Search from "@/components/shared/Search";
import { placeholderHeroImages, placeholderProducts } from "@/components/puck/placeholder";
import { StorefrontProductGridSkeleton } from "@/components/shared/ProductGridSkeleton";
import { Page } from "@/schema/enums";
import type { Root, StorefrontMetadata } from "@/schema/puck";
import { createConfig } from "@/utilities/storePage";
import { Config } from "@puckeditor/core";
import { Suspense } from "react";
import { Hero, HeroProps } from "./body/Hero";
import { ProductGrid, ProductGridProps } from "./body/ProductGrid";
import { ContactInfo, ContactInfoProps } from "./footer/ContactInfo";
import { Copyright, CopyrightProps } from "./footer/Copyright";
import {
  contactInfoDefaults,
  copyrightDefaults,
  footerBrandDefaults,
  socialLinksDefaults,
} from "./footer/defaults";
import { FooterBrand, FooterBrandProps } from "./footer/FooterBrand";
import {
  SocialLinks,
  SocialLinksProps,
  socialPlatformOptions,
} from "./footer/SocialLinks";
import { AccountButton } from "./header/AccountButton";
import { CartButton } from "./header/CartButton";
import { Logo, LogoProps } from "./header/Logo";
import { Spacer } from "./header/Spacer";
import { ThemeToggle } from "./header/ThemeToggle";
import { Layout } from "./Layout";

export interface Components {
  Spacer: object;

  Logo: LogoProps;
  ThemeToggle: object;
  CartButton: object;
  AccountButton: object;
  ProductSearch: { placeholder: string };

  Hero: HeroProps;
  ProductGrid: ProductGridProps;

  FooterBrand: FooterBrandProps;
  ContactInfo: ContactInfoProps;
  SocialLinks: SocialLinksProps;
  Copyright: CopyrightProps;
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
  footer: {
    components: [
      "FooterBrand",
      "ContactInfo",
      "SocialLinks",
      "Copyright",
    ],
  },
} satisfies Config<Components, Root>["categories"];

type BodyComponent = (typeof categories.body.components)[number];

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
    render: ({ placeholder }) => (
      <Search
        placeholder={placeholder}
        searchField="productSearch" // the URL param the product grid filters by
      />
    ),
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
        <Suspense fallback={<StorefrontProductGridSkeleton />}>
          <ProductGrid
            products={products}
            organizationId={business?.id}
            initialProducts={initialProducts}
          />
        </Suspense>
      );
    },
  },

  // Footer Components. Inline (no Puck wrapper), so they're laid out by the footer row
  FooterBrand: {
    label: "Store info",
    inline: true,
    fields: {
      tagline: { type: "textarea", label: "Tagline" },
      logoHeight: {
        type: "number",
        label: "Logo height (px)",
        min: 16,
        max: 96,
      },
    },
    defaultProps: footerBrandDefaults,
    render: FooterBrand,
  },
  ContactInfo: {
    label: "Contact details",
    inline: true,
    fields: {
      title: { type: "text", label: "Title" },
      phone: { type: "text", label: "Phone" },
      whatsapp: {
        type: "text",
        label: "WhatsApp (with country code, e.g. +234…)",
      },
      email: { type: "text", label: "Email" },
      address: { type: "textarea", label: "Address" },
      hours: { type: "textarea", label: "Opening hours" },
    },
    defaultProps: contactInfoDefaults,
    render: ContactInfo,
  },
  SocialLinks: {
    label: "Social links",
    inline: true,
    fields: {
      links: {
        type: "array",
        label: "Links",
        arrayFields: {
          platform: {
            type: "select",
            label: "Platform",
            options: socialPlatformOptions,
          },
          url: { type: "text", label: "URL" },
        },
        defaultItemProps: { platform: "instagram", url: "" },
        getItemSummary: ({ platform }) =>
          socialPlatformOptions.find(({ value }) => value === platform)
            ?.label ?? "Social link",
      },
    },
    defaultProps: socialLinksDefaults,
    render: SocialLinks,
  },
  Copyright: {
    label: "Copyright",
    inline: true,
    fields: { text: { type: "text", label: "Text" } },
    defaultProps: copyrightDefaults,
    render: Copyright,
  },
};

const baseConfig: Config<Components, Root> = { categories, root, components };

const createPageConfig = (body: BodyComponent[]) =>
  createConfig(baseConfig, body);

// Body components each page accepts. Add a page's own components here as they're built
export const puckConfigs: Record<Page, Config> = {
  products: createPageConfig(["Hero", "ProductGrid"]),
  product: createPageConfig([]),
  cart: createPageConfig([]),
  checkout: createPageConfig([]),
  orders: createPageConfig([]),
  order: createPageConfig([]),
  coupons: createPageConfig([]),
  signin: createPageConfig([]),
};
