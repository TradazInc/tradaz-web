import type { StorefrontMetadata } from "@/schema/puck";
import { PuckComponent } from "@puckeditor/core";
import type { buttonColorOptions } from "./AuthForm";
import { EmptyProduct } from "./EmptyProduct";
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
  const settings = {
    submitLabel,
    buttonColor,
    imagePosition,
    showBrand,
    showStock,
  };
  const { product } = puck.metadata as StorefrontMetadata;

  if (!product) return <EmptyProduct {...settings} />; // no product in the editor

  return <ProductView initialProduct={product} {...settings} />;
};
