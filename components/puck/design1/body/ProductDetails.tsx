import { placeholderProductDetails } from "@/components/puck/placeholder";
import type { StorefrontMetadata } from "@/schema/puck";
import { PuckComponent } from "@puckeditor/core";
import type { buttonColorOptions } from "./AuthForm";
import { ProductView } from "./ProductView";

export const imagePositionOptions = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const;

export interface ProductDetailsProps {
  submitLabel: string;
  buttonColor: (typeof buttonColorOptions)[number]["value"];
  imagePosition: (typeof imagePositionOptions)[number]["value"];
  showBrand: boolean;
  showStock: boolean;
}

// Passes plain props only: `puck` has functions, which can't be sent to a client component
export const ProductDetails: PuckComponent<ProductDetailsProps> = ({
  submitLabel,
  buttonColor,
  imagePosition,
  showBrand,
  showStock,
  puck,
}) => {
  const { product } = puck.metadata as StorefrontMetadata;

  return (
    <ProductView
      initialProduct={product ?? placeholderProductDetails} // no product in the editor
      submitLabel={submitLabel}
      buttonColor={buttonColor}
      imagePosition={imagePosition}
      showBrand={showBrand}
      showStock={showStock}
      isEditing={puck.isEditing}
    />
  );
};
