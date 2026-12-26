import { GetAllApprovedProductOutputItemData } from "@/schema/product";
import {
  Button,
  Card,
  Center,
  FormatNumber,
  Image,
  Text,
} from "@chakra-ui/react";

export interface ProductCardProps {
  product: GetAllApprovedProductOutputItemData;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images[0]?.url;
  const prices = product.variations.map(({ price }) => price);
  const price = prices.length ? Math.min(...prices) : undefined; // "from" price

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
        {product.description && (
          <Card.Description lineClamp={2}>
            {product.description}
          </Card.Description>
        )}
        {price !== undefined && (
          <Text textStyle="xl" fontWeight="medium" letterSpacing="tight" mt="2">
            <FormatNumber value={price} style="currency" currency="NGN" />
          </Text>
        )}
      </Card.Body>
      <Card.Footer gap="2">
        <Button variant="solid">Buy now</Button>
        <Button variant="ghost">Add to cart</Button>
      </Card.Footer>
    </Card.Root>
  );
};
