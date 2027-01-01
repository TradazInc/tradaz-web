import { Gender, ProductStatus } from "@/schema/enums";
import type { GetApprovedProductOutputData } from "@/schema/product";

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const sampleVariations = [
  { color: "#1F2937", size: "S" },
  { color: "#B45309", size: "M" },
  { color: "#0F766E", size: "L" },
];

const detailsId = "placeholder-details";
const createdAt = "2026-01-01T00:00:00.000Z";

/** Sample product, shown in ProductDetails in the editor. */
export const sampleProduct: GetApprovedProductOutputData = {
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
  variations: sampleVariations.flatMap(({ color }) =>
    sampleVariations.map(({ size }) => {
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
  _count: { variations: sampleVariations.length ** 2 },
};
