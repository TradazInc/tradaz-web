import { placeholderHeroImages, placeholderProducts } from "@/data/placeholder";
import type { Page } from "@/schema/enums";
import type { LayoutData } from "@/schema/puck";
import { createPage, type PageTemplate } from "@/utilities/storePage";
import type { Components } from "./config";

// Default header and footer, shared by every page
export const layoutTemplate = {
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
  footer: [],
} satisfies LayoutData;

// Default title and body of each page. Empty bodies are pages without blocks yet
export const pageTemplates: Record<Page, PageTemplate<Components>> = {
  products: createPage("Home", [
    {
      type: "Hero",
      props: { id: "Hero-template", images: placeholderHeroImages },
    },
    {
      type: "ProductGrid",
      props: { id: "ProductGrid-template", products: placeholderProducts },
    },
  ]),
  product: createPage("Product", []),
  cart: createPage("Cart", []),
  checkout: createPage("Checkout", []),
  orders: createPage("Orders", []),
  order: createPage("Order", []),
  coupons: createPage("Coupons", []),
  signin: createPage("Sign in", []),
};
