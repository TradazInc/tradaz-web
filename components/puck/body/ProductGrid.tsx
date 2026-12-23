import { Button, Card, Image, Text } from "@chakra-ui/react";
import { SimpleGrid } from "@chakra-ui/react";

export interface ProductGridProps {
  products: { name: string; price: number }[];
}

const items = Array.from({ length: 15 });

export const ProductGrid = ({ products }: ProductGridProps) => {
  const array = products.length ? products : items;

  return (
    <SimpleGrid columns={{ base: 2, md: 3, "2xl": 4 }} gap={5}>
      {array.map(() => (
        <ProductCard />
      ))}
    </SimpleGrid>
  );
};

export const ProductCard = () => {
  return (
    <Card.Root maxW="sm" overflow="hidden">
      <Image
        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
        alt="Green double couch with wooden legs"
      />
      <Card.Body gap="2">
        <Card.Title>Living room Sofa</Card.Title>
        <Card.Description>
          This sofa is perfect for modern tropical spaces, baroque inspired
          spaces.
        </Card.Description>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          $450
        </Text>
      </Card.Body>
      <Card.Footer gap="2">
        <Button variant="solid">Buy now</Button>
        <Button variant="ghost">Add to cart</Button>
      </Card.Footer>
    </Card.Root>
  );
};
