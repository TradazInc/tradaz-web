"use client";

import { toaster } from "@/components/ui/toaster";
import { useAddCartItem } from "@/hooks/cart";
import { useApprovedProduct } from "@/hooks/product";
import type { GetApprovedProductOutputData } from "@/schema/product";
import { errorToastOptions } from "@/utilities/errorToastOptions";
import { needsStoreSignin } from "@/utilities/needsStoreSignin";
import { stockOf } from "@/utilities/variation";
import {
  Badge,
  Box,
  Button,
  FormatNumber,
  Heading,
  HStack,
  IconButton,
  NumberInput,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import type { buttonColorOptions } from "./AuthForm";
import { ProductGallery } from "./ProductGallery";
import { VariationBadges } from "./VariationBadges";

export interface ProductDetailsProps {
  submitLabel: string;
  buttonColor: (typeof buttonColorOptions)[number]["value"];
  imagePosition: "left" | "right";
  showBrand: boolean;
  showStock: boolean;
}

interface Props extends ProductDetailsProps {
  initialProduct: GetApprovedProductOutputData;
  isEditing: boolean;
}

export const ProductDetails = ({
  initialProduct,
  submitLabel,
  buttonColor,
  imagePosition,
  showBrand,
  showStock,
  isEditing,
}: Props) => {
  const searchParams = useSearchParams();
  const [editorVariationId, setEditorVariationId] = useState<string | null>(
    null,
  );
  const [count, setCount] = useState(1);

  // Keeps price and stock fresh. The editor's product is a sample, so it's never fetched
  const { data } = useApprovedProduct(
    isEditing ? undefined : initialProduct.id,
    { organizationId: initialProduct.organizationId },
    { fallbackData: initialProduct },
  );
  const product = data ?? initialProduct;
  const { variations, discountPercentage } = product;

  const { push } = useRouter();
  const { trigger, isMutating } = useAddCartItem(
    product.organizationId,
    undefined,
  );

  // The store keeps the variation in the URL. The editor doesn't, as its URL is the dashboard's
  const variationId = isEditing
    ? editorVariationId
    : searchParams.get("variation");
  const selected =
    variations.find(({ id }) => id === variationId) ??
    variations.find((variation) => stockOf(variation) > 0) ??
    variations[0]; // undefined if the product has no variations

  const stock = selected ? stockOf(selected) : 0;
  const quantity = Math.max(1, Math.min(count, stock));

  const handleVariationChange = (id: string | null) => {
    if (!id) return;
    if (isEditing) return setEditorVariationId(id);

    const params = new URLSearchParams(searchParams);
    params.set("variation", id);
    window.history.replaceState(null, "", `?${params}`);
  };

  const handleAddToCart = async () => {
    if (isEditing || !selected) return;
    try {
      await trigger(
        { variationId: selected.id, quantity: quantity },
        { onError: () => {} }, // handled below, so skip the global error toast
      );
      toaster.create({
        title: "Added to cart",
        description: product.name,
        type: "success",
        action: { label: "View cart", onClick: () => push("/cart") },
      });
    } catch (e) {
      if (!needsStoreSignin(e)) return toaster.create(errorToastOptions(e));

      const { pathname, search } = window.location;
      push(`/signin?${new URLSearchParams({ next: pathname + search })}`);
    }
  };

  return (
    <Stack
      w="full"
      py={4}
      gap={{ base: 6, md: 10 }}
      align="flex-start"
      direction={{
        base: "column",
        md: imagePosition === "right" ? "row-reverse" : "row",
      }}
    >
      <Box w={{ base: "full", md: "50%" }}>
        <ProductGallery images={product.images} name={product.name} />
      </Box>

      <VStack w={{ base: "full", md: "50%" }} align="flex-start" gap={5}>
        <VStack align="flex-start" gap={1}>
          {showBrand && product.brand && (
            <Text color="fg.muted">{product.brand}</Text>
          )}
          <Heading
            as="h1"
            size={{ base: "2xl", md: "4xl" }}
            textTransform="capitalize"
          >
            {product.name}
          </Heading>
        </VStack>

        {selected && (
          <HStack gap={3} flexWrap="wrap">
            <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight">
              <FormatNumber
                value={selected.price * (1 - discountPercentage / 100)}
                style="currency"
                currency="NGN"
              />
            </Text>
            {discountPercentage > 0 && (
              <>
                <Text as="s" color="fg.muted">
                  <FormatNumber
                    value={selected.price}
                    style="currency"
                    currency="NGN"
                  />
                </Text>
                <Badge colorPalette="green">{discountPercentage}% off</Badge>
              </>
            )}
          </HStack>
        )}

        {selected && (
          <VariationBadges
            size="lg"
            variations={variations}
            value={selected.id}
            onChange={handleVariationChange}
          />
        )}

        {showStock && stock > 0 && (
          <Text textStyle="sm" color="fg.muted">
            {stock} in stock
          </Text>
        )}

        <HStack w="full" gap={3}>
          <NumberInput.Root
            value={String(quantity)}
            onValueChange={({ valueAsNumber }) => setCount(valueAsNumber)}
            min={1}
            max={Math.max(1, stock)}
            disabled={stock === 0}
            unstyled
          >
            <HStack gap={2}>
              <NumberInput.DecrementTrigger asChild>
                <IconButton variant="outline" size="sm" rounded="full">
                  <LuMinus />
                </IconButton>
              </NumberInput.DecrementTrigger>
              <NumberInput.ValueText textAlign="center" minW={8} />
              <NumberInput.IncrementTrigger asChild>
                <IconButton variant="outline" size="sm" rounded="full">
                  <LuPlus />
                </IconButton>
              </NumberInput.IncrementTrigger>
            </HStack>
          </NumberInput.Root>

          <Button
            flex={1}
            colorPalette={buttonColor}
            disabled={stock === 0}
            loading={isMutating}
            onClick={handleAddToCart}
          >
            {stock === 0 ? "Out of stock" : submitLabel}
          </Button>
        </HStack>

        <Text whiteSpace="pre-line">{product.description}</Text>
      </VStack>
    </Stack>
  );
};
