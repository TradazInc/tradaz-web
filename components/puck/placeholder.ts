import { Gender, ProductStatus } from "@/schema/enums";
import type {
  GetAllApprovedProductOutputItemData,
  GetApprovedProductOutputData,
} from "@/schema/product";

export const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

/** Placeholder slides, shown in a Hero until the merchant adds their own images. */
export const placeholderHeroImages = [
  { image: unsplash("photo-1523275335684-37898b6baf30") }, // watch
  { image: unsplash("photo-1505740420928-5e560c06d30e") }, // headphones
  { image: unsplash("photo-1542291026-7eec264c27ff") }, // sneaker
  { image: unsplash("photo-1441986300917-64674bd600d8") }, // clothing store
  { image: unsplash("photo-1472851294608-062f824d29cc") }, // shop interior
] satisfies { image: string }[];

const placeholderVariations = [
  { color: "#1F2937", size: "S" },
  { color: "#B45309", size: "M" },
  { color: "#0F766E", size: "L" },
];

/** Builds a placeholder in the shape the approved-products route returns. */
const placeholderProduct = ({
  key,
  name,
  description,
  price,
  photoId,
}: {
  key: string;
  name: string;
  description: string;
  price: number;
  photoId: string;
}): GetAllApprovedProductOutputItemData => {
  const id = `placeholder-${key}`;
  return {
    id,
    name,
    description,
    brand: null,
    categoryId: "placeholder-category",
    createdAt: "2026-01-01T00:00:00.000Z",
    productStatus: ProductStatus.approved,
    images: [{ id: `${id}-image`, url: unsplash(photoId), productId: id }],
    variations: placeholderVariations.map(({ color, size }) => ({
      id: `${id}-variation-${size}`,
      sku: `${id}-${size}`.toUpperCase(),
      color,
      price,
      size: { value: size },
      teamVariations: [{ quantity: 10 }],
    })),
    vendor: null,
    _count: { variations: placeholderVariations.length },
  };
};

/** Placeholder products, shown in a ProductGrid until the store has approved products. */
export const placeholderProducts = [
  placeholderProduct({
    key: "poncho",
    name: "Knit Fringe Poncho",
    description: "Lightweight cream knit with a relaxed fit and fringed hem.",
    price: 18500,
    photoId: "photo-1434389677669-e08b4cac3105",
  }),
  placeholderProduct({
    key: "running-sneakers",
    name: "Running Sneakers",
    description: "Breathable everyday trainers with a cushioned sole.",
    price: 42000,
    photoId: "photo-1491553895911-0055eca6402d",
  }),
  placeholderProduct({
    key: "smart-watch",
    name: "Smart Watch",
    description: "Fitness tracking, notifications and all-day battery.",
    price: 65000,
    photoId: "photo-1546868871-7041f2a55e12",
  }),
  placeholderProduct({
    key: "backpack",
    name: "City Backpack",
    description: "Water-resistant daypack with a padded laptop sleeve.",
    price: 24000,
    photoId: "photo-1553062407-98eeb64c6a62",
  }),
  placeholderProduct({
    key: "brogues",
    name: "Suede Brogues",
    description: "Teal suede lace-ups with classic brogue detailing.",
    price: 38000,
    photoId: "photo-1560343090-f0409e92791a",
  }),
  placeholderProduct({
    key: "sunglasses",
    name: "Classic Sunglasses",
    description: "Polarised lenses in a timeless black frame.",
    price: 12500,
    photoId: "photo-1572635196237-14b3f281503f",
  }),
  placeholderProduct({
    key: "headphones",
    name: "Over-Ear Headphones",
    description: "Comfortable wired headphones with rich, balanced sound.",
    price: 21000,
    photoId: "photo-1583394838336-acd977736f90",
  }),
  placeholderProduct({
    key: "lifestyle-sneakers",
    name: "Lifestyle Sneakers",
    description: "Retro-inspired trainers in white and coral.",
    price: 45000,
    photoId: "photo-1600185365483-26d7a4cc7519",
  }),
] satisfies GetAllApprovedProductOutputItemData[];

const detailsId = "placeholder-details";
const createdAt = "2026-01-01T00:00:00.000Z";

/** Placeholder product, shown in ProductDetails in the editor. */
export const placeholderProductDetails: GetApprovedProductOutputData = {
  id: detailsId,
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
    productId: detailsId,
  })),
  variations: placeholderVariations.flatMap(({ color }) =>
    placeholderVariations.map(({ size }) => {
      const id = `${detailsId}-${color}-${size}`;
      return {
        id,
        sku: id.toUpperCase(),
        color,
        price: 42000,
        createdAt,
        productId: detailsId,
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
  _count: { variations: placeholderVariations.length ** 2 },
};
