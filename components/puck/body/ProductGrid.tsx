import { Metadata, PuckComponent } from "@puckeditor/core";
import { PlaceholderProduct, ProductGridList } from "./ProductGridList";

export interface ProductGridProps {
  /** Shown only when the store has no approved products (e.g. a new store). */
  products: PlaceholderProduct[];
}

interface ProductGridMetadata extends Metadata {
  business?: { id: string };
}

export const ProductGrid: PuckComponent<ProductGridProps> = ({
  products,
  puck,
}) => {
  const { business } = puck.metadata as ProductGridMetadata;

  return (
    <ProductGridList organizationId={business?.id} placeholders={products} />
  );
};
