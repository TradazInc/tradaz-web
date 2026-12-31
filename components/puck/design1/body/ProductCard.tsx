import { GetAllApprovedProductOutputItemData } from "@/schema/product";
import {
  Button,
  Card,
  Center,
  FormatNumber,
  Image,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { VariationBadges } from "./VariationBadges";

export interface ProductCardProps {
  product: GetAllApprovedProductOutputItemData;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [variationId, setVariationId] = useState<string | null>(null);
  const selected = product.variations.find(({ id }) => id === variationId);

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
        <Button variant="solid" w="full" disabled={!selected}>
          Add to cart
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};
