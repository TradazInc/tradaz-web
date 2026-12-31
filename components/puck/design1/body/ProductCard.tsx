import { toaster } from "@/components/ui/toaster";
import { useAddCartItem } from "@/hooks/cart";
import { GetAllApprovedProductOutputItemData } from "@/schema/product";
import { errorToastOptions } from "@/utilities/errorToastOptions";
import { needsStoreSignin } from "@/utilities/needsStoreSignin";
import {
  Button,
  Card,
  Center,
  FormatNumber,
  Image,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { VariationBadges } from "./VariationBadges";

export interface ProductCardProps {
  product: GetAllApprovedProductOutputItemData;
  organizationId?: string; // left out for placeholders and in the editor, where nothing is added
}

export const ProductCard = ({ product, organizationId }: ProductCardProps) => {
  const [variationId, setVariationId] = useState<string | null>(null);
  const selected = product.variations.find(({ id }) => id === variationId);

  const { push } = useRouter();
  const { trigger, isMutating } = useAddCartItem(organizationId, undefined);

  const handleAddToCart = async () => {
    if (!organizationId || !selected) return;
    try {
      await trigger({ variationId: selected.id, quantity: 1 });
      toaster.create({
        title: "Added to cart",
        description: product.name,
        type: "success",
      });
    } catch (e) {
      if (!needsStoreSignin(e)) return toaster.create(errorToastOptions(e));

      const { pathname, search } = window.location;
      push(`/signin?${new URLSearchParams({ next: pathname + search })}`);
    }
  };

  const image = product.images[0]?.url;
  const prices = product.variations.map(({ price }) => price);
  // Lowest price until a variation is selected
  const price =
    selected?.price ?? (prices.length ? Math.min(...prices) : undefined);

  return (
    <Card.Root overflow="hidden" rounded="2xl" border={"none"}>
      {image ? (
        <Image
          src={image}
          alt={product.name}
          aspectRatio={1}
          objectFit="cover"
          rounded="inherit"
        />
      ) : (
        <Center
          aspectRatio={1}
          bg="bg.muted"
          color="fg.muted"
          rounded="inherit"
        >
          No image
        </Center>
      )}
      <Card.Body gap="2">
        <Card.Title lineClamp={1} textTransform={"capitalize"}>
          {product.name}
        </Card.Title>
        {product.variations.length > 0 && (
          <VariationBadges
            variations={product.variations}
            value={variationId}
            onChange={setVariationId}
          />
        )}
        {price !== undefined && (
          <Text
            textStyle={{ base: "md", md: "xl" }}
            fontWeight="medium"
            letterSpacing="tight"
            mt="2"
          >
            <FormatNumber value={price} style="currency" currency="NGN" />
          </Text>
        )}
      </Card.Body>
      <Card.Footer>
        <Button
          variant="solid"
          w="full"
          disabled={!selected}
          loading={isMutating}
          onClick={handleAddToCart}
        >
          Add to cart
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};
