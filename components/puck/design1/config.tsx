import { StorefrontProductGridSkeleton } from "@/components/shared/ProductGridSkeleton";
import Search from "@/components/shared/Search";
import { Page } from "@/schema/enums";
import type { Root, StorefrontMetadata } from "@/schema/puck";
import { createConfig } from "@/utilities/storePage";
import { Box } from "@chakra-ui/react";
import { Config } from "@puckeditor/core";
import { Suspense } from "react";
import {
  AuthForm,
  AuthFormProps,
  buttonColorOptions,
  surfaceOptions,
  tabStyleOptions,
  widthOptions,
} from "./body/AuthForm";
import { authFormDefaults, productDetailsDefaults } from "./body/defaults";
import { Hero, HeroProps } from "./body/Hero";
import {
  ProductDetails,
  ProductDetailsProps,
  sampleProduct,
} from "./body/ProductDetails";
import { ProductGrid } from "./body/ProductGrid";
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
import { CategoryFilter, CategoryFilterProps } from "./header/CategoryFilter";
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
  CategoryFilter: CategoryFilterProps;

  Hero: HeroProps;
  ProductGrid: object;
  ProductDetails: ProductDetailsProps;
  AuthForm: AuthFormProps;

  FooterBrand: FooterBrandProps;
  ContactInfo: ContactInfoProps;
  SocialLinks: SocialLinksProps;
  Copyright: CopyrightProps;
}

/* CATEGORIES CONFIG */
const categories = {
  layout: { components: ["Spacer"] },
  header: {
    components: [
      "Logo",
      "ProductSearch",
      "CategoryFilter",
      "ThemeToggle",
      "CartButton",
      "AccountButton",
    ],
  },
  body: { components: ["Hero", "ProductGrid", "ProductDetails", "AuthForm"] },
  footer: {
    components: ["FooterBrand", "ContactInfo", "SocialLinks", "Copyright"],
  },
} satisfies Config<Components, Root>["categories"];

type BodyComponent = (typeof categories.body.components)[number];

/* ROOT CONFIG */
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

/* COMPONENT CONFIG */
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
      // On small screens: fills the second row, leaving space for the category filter
      <Box
        order={{ base: 1, lg: 0 }}
        flex={{ base: "1 1 calc(100% - 9rem)", lg: "none" }}
        minW={0}
        css={{ "& > *": { maxW: "full" } }}
      >
        <Search
          placeholder={placeholder}
          searchField="productSearch" // the URL param the product grid filters by
        />
      </Box>
    ),
  },
  CategoryFilter: {
    label: "Category filter",
    fields: { placeholder: { type: "text" } },
    defaultProps: { placeholder: "All categories" },
    permissions: { delete: true, duplicate: false, insert: true },
    render: ({ placeholder, puck }) => {
      const { business } = puck.metadata as StorefrontMetadata;
      return (
        <CategoryFilter
          placeholder={placeholder}
          organizationId={business?.id}
          isEditing={puck.isEditing}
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
    defaultProps: { images: [] },
    render: Hero,
  },
  ProductGrid: {
    render: ({ puck }) => {
      const { business, initialProducts } = puck.metadata as StorefrontMetadata;
      return (
        <Suspense fallback={<StorefrontProductGridSkeleton />}>
          <ProductGrid
            organizationId={business?.id}
            initialProducts={initialProducts}
            isEditing={puck.isEditing}
          />
        </Suspense>
      );
    },
  },
  ProductDetails: {
    label: "Product details",
    fields: {
      submitLabel: { type: "text", label: "Button text" },
      buttonColor: {
        type: "select",
        label: "Button color",
        options: buttonColorOptions,
      },
      imagePosition: {
        type: "radio",
        label: "Image position",
        options: [
          { value: "left", label: "Left" },
          { value: "right", label: "Right" },
        ],
      },
      showBrand: {
        type: "radio",
        label: "Brand",
        options: [
          { value: true, label: "Show" },
          { value: false, label: "Hide" },
        ],
      },
      showStock: {
        type: "radio",
        label: "Stock left",
        options: [
          { value: true, label: "Show" },
          { value: false, label: "Hide" },
        ],
      },
    },
    defaultProps: productDetailsDefaults,
    permissions: { delete: false, duplicate: false, insert: false },
    // `puck` is left out of the props: it has functions, which can't be sent to a client component
    render: ({ puck, ...props }) => {
      const { product } = puck.metadata as StorefrontMetadata;
      return (
        <ProductDetails
          {...props}
          initialProduct={product ?? sampleProduct} // no product in the editor
          isEditing={puck.isEditing}
        />
      );
    },
  },
  AuthForm: {
    label: "Sign in form",
    fields: {
      signin: {
        type: "object",
        label: "Sign in tab",
        objectFields: {
          label: { type: "text", label: "Tab label" },
          heading: { type: "text", label: "Heading" },
          description: { type: "textarea", label: "Description" },
          submitLabel: { type: "text", label: "Button text" },
        },
      },
      signup: {
        type: "object",
        label: "Sign up tab",
        objectFields: {
          label: { type: "text", label: "Tab label" },
          heading: { type: "text", label: "Heading" },
          description: { type: "textarea", label: "Description" },
          submitLabel: { type: "text", label: "Button text" },
        },
      },
      tabStyle: {
        type: "select",
        label: "Tab style",
        options: tabStyleOptions,
      },
      buttonColor: {
        type: "select",
        label: "Button color",
        options: buttonColorOptions,
      },
      width: { type: "radio", label: "Width", options: widthOptions },
      surface: { type: "radio", label: "Background", options: surfaceOptions },
      showGoogle: {
        type: "radio",
        label: "Google button",
        options: [
          { value: true, label: "Show" },
          { value: false, label: "Hide" },
        ],
      },
    },
    defaultProps: authFormDefaults,
    permissions: { delete: false, duplicate: false, insert: false },
    render: AuthForm,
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

/* BASE CONFIG */
const baseConfig: Config<Components, Root> = { categories, root, components };

const createPageConfig = (body: BodyComponent[]) =>
  createConfig(baseConfig, body);

// Body components each page accepts. Add a page's own components here as they're built
export const puckConfigs: Record<Page, Config> = {
  products: createPageConfig(["Hero", "ProductGrid"]),
  product: createPageConfig(["ProductDetails"]),
  cart: createPageConfig([]),
  checkout: createPageConfig([]),
  orders: createPageConfig([]),
  order: createPageConfig([]),
  coupons: createPageConfig([]),
  signin: createPageConfig(["AuthForm"]),
};
