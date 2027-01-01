import { Gender, ProductStatus } from "@/schema/enums";
import type { GetApprovedProductOutputData } from "@/schema/product";
import type { AuthFormProps } from "./body/AuthForm";
import type { ProductDetailsProps } from "./body/ProductDetails";
import type { ContactInfoProps } from "./footer/ContactInfo";
import type { CopyrightProps } from "./footer/Copyright";
import type { FooterBrandProps } from "./footer/FooterBrand";
import type { SocialLinksProps } from "./footer/SocialLinks";

// Default props, used for newly added components and by the default page templates.
// Keep this file free of "use client": the server reads these values too

export const productDetailsDefaults: ProductDetailsProps = {
  submitLabel: "Add to cart",
  buttonColor: "gray",
  imagePosition: "left",
  showBrand: true,
  showStock: true,
};

export const authFormDefaults: AuthFormProps = {
  signin: {
    label: "Sign In",
    heading: "Welcome back",
    description: "Sign in to view your cart and orders.",
    submitLabel: "Sign In",
  },
  signup: {
    label: "Sign Up",
    heading: "Create your account",
    description: "Sign up to start shopping.",
    submitLabel: "Sign Up",
  },
  tabStyle: "pill",
  buttonColor: "gray",
  width: "lg",
  surface: "plain",
  showGoogle: true,
};

// Blank contact details and social URLs are hidden on the live store until filled in
export const footerBrandDefaults: FooterBrandProps = {
  tagline: "Quality products, delivered to you.",
  logoHeight: 32,
};

export const contactInfoDefaults: ContactInfoProps = {
  title: "Contact us",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
};

export const socialLinksDefaults: SocialLinksProps = {
  links: [
    { platform: "instagram", url: "" },
    { platform: "x", url: "" },
    { platform: "facebook", url: "" },
  ],
};

export const copyrightDefaults: CopyrightProps = {
  text: "All rights reserved.",
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const sampleVariations = [
  { color: "#1F2937", size: "S" },
  { color: "#B45309", size: "M" },
  { color: "#0F766E", size: "L" },
];

const sampleId = "placeholder-details";
const createdAt = "2026-01-01T00:00:00.000Z";

/** Sample product, shown in the editor. */
export const sampleProduct: GetApprovedProductOutputData = {
  id: sampleId,
  name: "Running Sneakers",
  brand: "Your brand",
  gender: Gender.unisex,
  description: "Breathable everyday trainers with a cushioned sole.",
  productStatus: ProductStatus.approved,
  discountPercentage: 10,
  createdAt,
  updatedAt: createdAt,
  categoryId: "placeholder-category",
  sizeTypeId: null,
  organizationId: "placeholder-organization",
  vendorId: null,
  images: [
    "photo-1491553895911-0055eca6402d",
    "photo-1542291026-7eec264c27ff",
    "photo-1600185365483-26d7a4cc7519",
  ].map((photoId) => ({
    id: photoId,
    url: unsplash(photoId),
    productId: sampleId,
  })),
  variations: sampleVariations.flatMap(({ color }) =>
    sampleVariations.map(({ size }) => {
      const id = `${sampleId}-${color}-${size}`;
      return {
        id,
        sku: id.toUpperCase(),
        color,
        price: 42000,
        createdAt,
        productId: sampleId,
        sizeId: size,
        size: { id: size, value: size, createdAt, sizeTypeId: "placeholder" },
        teamVariations: [
          { id, quantity: 10, variationId: id, teamId: "placeholder-store" },
        ],
      };
    }),
  ),
  category: { id: "placeholder-category", name: "Shoes" },
  sizeType: null,
  _count: { variations: sampleVariations.length ** 2 },
};
